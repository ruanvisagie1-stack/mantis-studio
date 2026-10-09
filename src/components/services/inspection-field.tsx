"use client";

import { useRef } from "react";
import { approach, fmt, prefersReducedMotion, round, useCardPointer, useSettleLoop } from "@/components/services/field-interaction";

// QA/QC field graphic for the "Also Available" cards (field-card.tsx): a
// field of ticks all aimed at one green inspection point.
//
// Interactive pass (2026-10-09; the old hover only slid the ticks ~10px,
// which read as nothing happening): the inspection point follows the
// pointer anywhere over the card, and every tick turns to aim at it, so
// the visitor steers the inspection. Ticks fade with distance and clear
// out around the point. Clicking or tapping fires an inspection pulse: a
// ring sweeps out from the point and each tick it passes brightens. When
// the pointer leaves, the point eases back to the centre.
//
// Rendering: ticks are updated straight on the DOM inside one rAF loop
// that only runs while something is moving (field-interaction.ts), not
// through React state, so tracking costs no re-renders. The first render (server too) is the
// resting field, identical to the old static graphic.

const VIEW_W = 300;
const VIEW_H = 200;
const HOME_X = 150;
const HOME_Y = 96;
const STEP_X = 30;
const STEP_Y = 32;
const TICK_LEN = 9;
const CLEAR_RADIUS = 26; // no ticks this close to the point
const FADE_SPAN = 170; // distance over which ticks fade to their floor
const MIN_OPACITY = 0.14;
const EDGE = 10; // keep the point this far inside the view
const FOLLOW = 0.16; // share of the remaining distance covered per frame
const STAR_TICKS = 8;
const PULSE_SPEED = 260; // view units per second
const PULSE_BAND = 22; // how wide the brightening band of a pulse is
const PULSE_MAX = 360; // a pulse is done once it has cleared the view

type Point = { x: number; y: number };

const GRID: Point[] = [];
for (let x = 15; x < VIEW_W; x += STEP_X) {
  for (let y = 16; y < VIEW_H; y += STEP_Y) GRID.push({ x, y });
}

// A tick at grid point `g` aimed at `p`, plus its opacity.
function aim(g: Point, p: Point) {
  const dx = p.x - g.x;
  const dy = p.y - g.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = (dx / dist) * (TICK_LEN / 2);
  const uy = (dy / dist) * (TICK_LEN / 2);
  // Reason: ticks inside the clear radius fade out rather than pop, so the
  // field parts smoothly around the moving point.
  const clear = Math.min(1, Math.max(0, (dist - CLEAR_RADIUS + 8) / 8));
  const opacity = Math.max(MIN_OPACITY, 0.95 - dist / FADE_SPAN) * clear;
  return { x1: g.x - ux, y1: g.y - uy, x2: g.x + ux, y2: g.y + uy, opacity, dist };
}

const REST = GRID.map((g) => {
  const t = aim(g, { x: HOME_X, y: HOME_Y });
  return { x1: round(t.x1), y1: round(t.y1), x2: round(t.x2), y2: round(t.y2), opacity: round(t.opacity) };
});

export function InspectionField() {
  const svgRef = useRef<SVGSVGElement>(null);
  const ticksRef = useRef<(SVGLineElement | null)[]>([]);
  const markRef = useRef<SVGGElement>(null);
  const pulseRef = useRef<SVGCircleElement>(null);

  const motion = useRef({
    point: { x: HOME_X, y: HOME_Y } as Point,
    target: { x: HOME_X, y: HOME_Y } as Point,
    pulse: null as { at: Point; r: number } | null,
  });

  const draw = () => {
    const { point, pulse } = motion.current;
    GRID.forEach((g, i) => {
      const line = ticksRef.current[i];
      if (!line) return;
      const t = aim(g, point);
      let boost = 0;
      if (pulse) {
        const fromPulse = Math.abs(Math.hypot(g.x - pulse.at.x, g.y - pulse.at.y) - pulse.r);
        boost = Math.max(0, 1 - fromPulse / PULSE_BAND);
      }
      line.setAttribute("x1", fmt(t.x1));
      line.setAttribute("y1", fmt(t.y1));
      line.setAttribute("x2", fmt(t.x2));
      line.setAttribute("y2", fmt(t.y2));
      line.setAttribute("stroke-opacity", fmt(Math.min(1, t.opacity + boost * 0.8)));
    });
    markRef.current?.setAttribute("transform", `translate(${fmt(point.x - HOME_X)} ${fmt(point.y - HOME_Y)})`);
    const ring = pulseRef.current;
    if (ring) {
      ring.setAttribute("cx", fmt(pulse?.at.x ?? point.x));
      ring.setAttribute("cy", fmt(pulse?.at.y ?? point.y));
      ring.setAttribute("r", fmt(pulse?.r ?? 0));
      ring.setAttribute("stroke-opacity", fmt(pulse ? Math.max(0, 0.6 * (1 - pulse.r / PULSE_MAX)) : 0));
    }
  };

  const wake = useSettleLoop((dt) => {
    const m = motion.current;
    const k = prefersReducedMotion() ? 1 : FOLLOW;
    m.point.x = approach(m.point.x, m.target.x, k);
    m.point.y = approach(m.point.y, m.target.y, k);
    if (m.pulse) {
      m.pulse.r += PULSE_SPEED * dt;
      if (m.pulse.r > PULSE_MAX) m.pulse = null;
    }
    draw();
    return Math.hypot(m.target.x - m.point.x, m.target.y - m.point.y) > 0.05 || m.pulse !== null;
  });

  useCardPointer(svgRef, (p) => {
    const m = motion.current;
    const clamped = {
      x: Math.min(VIEW_W - EDGE, Math.max(EDGE, p.x)),
      y: Math.min(VIEW_H - EDGE, Math.max(EDGE, p.y)),
    };
    m.target = p.type === "leave" ? { x: HOME_X, y: HOME_Y } : clamped;
    // Reduced motion: aim only, no travelling pulse.
    if (p.type === "down" && !prefersReducedMotion()) m.pulse = { at: clamped, r: 0 };
    wake();
  });

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      fill="none"
      className="block h-auto w-full"
      aria-hidden
    >
      {REST.map((t, i) => (
        <line
          key={i}
          ref={(el) => {
            ticksRef.current[i] = el;
          }}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="currentColor"
          strokeOpacity={t.opacity}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      ))}
      <circle ref={pulseRef} cx={HOME_X} cy={HOME_Y} r={0} stroke="currentColor" strokeOpacity={0} />
      {/* The inspection point: a small star of ticks around a green mark. */}
      <g ref={markRef}>
        {Array.from({ length: STAR_TICKS }, (_, i) => {
          const angle = (i / STAR_TICKS) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={round(HOME_X + Math.cos(angle) * 7)}
              y1={round(HOME_Y + Math.sin(angle) * 7)}
              x2={round(HOME_X + Math.cos(angle) * 15)}
              y2={round(HOME_Y + Math.sin(angle) * 15)}
              stroke="currentColor"
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={HOME_X} cy={HOME_Y} r={2.5} className="fill-brand" />
      </g>
    </svg>
  );
}
