"use client";

import { useRef } from "react";
import { approach, fmt, prefersReducedMotion, useCardPointer, useSettleLoop } from "@/components/services/field-interaction";

// Project Management field graphic for the "Also Available" cards: the
// four delivery phases as circles on one line.
//
// Interactive pass (2026-10-09; the old hover turned an evenly ticked
// ring, which looks the same at every angle, so nothing seemed to
// happen): the pointer runs the schedule. Moving across the card slides
// the green progress mark along the line; the line is solid ("done")
// behind it and dashed ("planned") ahead; the tick ring snaps to the
// nearest phase and resizes to it; phases already reached brighten. On
// touch a tap does the same. Leaving the card returns to the resting
// state: in Build, as the static graphic was.

const VIEW_W = 300;
const VIEW_H = 200;
const MID_Y = 96;

// Phase circles, left to right, sized by how much of the project each
// takes and touching like links in a chain. Redesign (2026-10-09): Align
// and Support used to bleed off the card edges, which clipped Support's
// ring and label once the pointer could reach it; now all four sit fully
// inside (8 to 292 of 300).
// Labels went up from 6 to 8 view units (2026-10-09; ~6.5px on phones
// was below reading size), so Align grew to keep its name inside the
// tick ring and Build shrank a little to keep the chain inside the card.
const PHASES = [
  { label: "Align", x: 36, r: 28 },
  { label: "Design", x: 98, r: 34 },
  { label: "Build", x: 178, r: 46 },
  { label: "Support", x: 258, r: 34 },
];
const LABEL_SIZE = 8;
const HOME = 2; // Build
const MARK_MIN = PHASES[0].x - PHASES[0].r;
const MARK_MAX = PHASES[3].x + PHASES[3].r;
const RING_INSET = 8; // ring radius sits this far inside its phase circle
const TICK_LEN = 5; // radial length of a ring tick
const TICK_SPACING = 5.6; // arc distance between ring ticks, any radius
const FOLLOW = 0.18;
// Phase emphasis: the current phase, phases already reached, phases ahead.
const LOOK = {
  current: { circle: 0.85, label: 1 },
  reached: { circle: 0.55, label: 0.7 },
  ahead: { circle: 0.25, label: 0.35 },
};

const nearestPhase = (x: number) =>
  PHASES.reduce((best, p, i) => (Math.abs(p.x - x) < Math.abs(PHASES[best].x - x) ? i : best), 0);

const lookFor = (i: number, current: number, progress: number) =>
  i === current ? LOOK.current : progress >= PHASES[i].x - PHASES[i].r ? LOOK.reached : LOOK.ahead;

// The tick ring is one dashed circle with a wide stroke: each dash is a
// short radial tick. The dash pattern is fitted to the circumference so
// ticks keep the same spacing at every radius and close evenly.
function ringDash(radius: number): string {
  const circumference = 2 * Math.PI * radius;
  const step = circumference / Math.max(8, Math.round(circumference / TICK_SPACING));
  return `${fmt(step * 0.26)} ${fmt(step * 0.74)}`;
}

// Resting state (and the server render): in Build.
const REST = { progress: PHASES[HOME].x, ringX: PHASES[HOME].x, ringR: PHASES[HOME].r - RING_INSET };

export function PhaseLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const doneRef = useRef<SVGLineElement>(null);
  const aheadRef = useRef<SVGLineElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const markRef = useRef<SVGCircleElement>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const labelRefs = useRef<(SVGTextElement | null)[]>([]);
  const state = useRef({ ...REST, target: REST.progress });

  const draw = () => {
    const s = state.current;
    const current = nearestPhase(s.progress);
    doneRef.current?.setAttribute("x2", fmt(s.progress));
    aheadRef.current?.setAttribute("x1", fmt(s.progress));
    markRef.current?.setAttribute("cx", fmt(s.progress));
    const ring = ringRef.current;
    if (ring) {
      ring.setAttribute("cx", fmt(s.ringX));
      ring.setAttribute("r", fmt(s.ringR));
      ring.setAttribute("stroke-dasharray", ringDash(s.ringR));
    }
    PHASES.forEach((_, i) => {
      const look = lookFor(i, current, s.progress);
      circleRefs.current[i]?.setAttribute("stroke-opacity", String(look.circle));
      labelRefs.current[i]?.setAttribute("fill-opacity", String(look.label));
    });
  };

  const wake = useSettleLoop(() => {
    const s = state.current;
    const k = prefersReducedMotion() ? 1 : FOLLOW;
    const phase = PHASES[nearestPhase(s.target)];
    s.progress = approach(s.progress, s.target, k);
    s.ringX = approach(s.ringX, phase.x, k);
    s.ringR = approach(s.ringR, phase.r - RING_INSET, k);
    draw();
    return Math.abs(s.progress - s.target) + Math.abs(s.ringX - phase.x) + Math.abs(s.ringR - (phase.r - RING_INSET)) > 0.05;
  });

  useCardPointer(svgRef, (p) => {
    state.current.target = p.type === "leave" ? PHASES[HOME].x : Math.min(MARK_MAX, Math.max(MARK_MIN, p.x));
    wake();
  });

  const rest = REST;
  return (
    <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} fill="none" className="block h-auto w-full" aria-hidden>
      <line ref={doneRef} x1={0} y1={MID_Y} x2={rest.progress} y2={MID_Y} stroke="currentColor" strokeOpacity={0.7} />
      <line
        ref={aheadRef}
        x1={rest.progress}
        y1={MID_Y}
        x2={VIEW_W}
        y2={MID_Y}
        stroke="currentColor"
        strokeOpacity={0.45}
        strokeDasharray="3 3"
      />
      {PHASES.map((phase, i) => {
        const look = lookFor(i, HOME, rest.progress);
        return (
          <g key={phase.label}>
            <circle
              ref={(el) => {
                circleRefs.current[i] = el;
              }}
              cx={phase.x}
              cy={MID_Y}
              r={phase.r}
              stroke="currentColor"
              strokeOpacity={look.circle}
              className="transition-[stroke-opacity] duration-300 motion-reduce:transition-none"
            />
            <text
              ref={(el) => {
                labelRefs.current[i] = el;
              }}
              x={phase.x}
              y={MID_Y - 6}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity={look.label}
              className="font-mono uppercase transition-[fill-opacity] duration-300 motion-reduce:transition-none"
              style={{ fontSize: LABEL_SIZE, letterSpacing: "0.08em" }}
            >
              {phase.label}
            </text>
          </g>
        );
      })}
      {/* Tick ring around the current phase (see ringDash). */}
      <circle
        ref={ringRef}
        cx={rest.ringX}
        cy={MID_Y}
        r={rest.ringR}
        stroke="currentColor"
        strokeWidth={TICK_LEN}
        strokeDasharray={ringDash(rest.ringR)}
      />
      <circle ref={markRef} cx={rest.progress} cy={MID_Y} r={2.5} className="fill-brand" />
    </svg>
  );
}
