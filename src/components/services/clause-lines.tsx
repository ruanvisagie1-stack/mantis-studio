"use client";

import { useRef, useState } from "react";
import { approach, fmt, prefersReducedMotion, useCardPointer, useSettleLoop } from "@/components/services/field-interaction";

// Client Audits field graphic for the "Also Available" cards: ISO 9001's
// auditable clauses 4 to 10 as measured lines, a fainter line between
// each pair.
//
// Interactive pass (2026-10-09; the old hover replayed a scan that slid
// over the clauses without touching them, and raced across then crawled):
// the pointer is the auditor. A green scan line follows it across the
// card, the clause lines it reaches brighten and thicken while the rest
// recede, and a click or tap marks the nearest clause as audited (a green
// tick over its number; tap again to clear). The scan fades out when the
// pointer leaves; audited marks stay until the page is left.

const VIEW_W = 300;
const VIEW_H = 200;
const MID_Y = 96;

// Top / bottom offsets from MID_Y are fixed (not random) so the server and
// client render the same.
const CLAUSES = [
  { n: 4, up: 52, down: 30 },
  { n: 5, up: 30, down: 44 },
  { n: 6, up: 68, down: 20 },
  { n: 7, up: 40, down: 58 },
  { n: 8, up: 62, down: 36 },
  { n: 9, up: 24, down: 26 },
  { n: 10, up: 56, down: 48 },
];
const MINOR = [
  { up: 18, down: 34 },
  { up: 44, down: 12 },
  { up: 26, down: 40 },
  { up: 50, down: 22 },
  { up: 14, down: 30 },
  { up: 36, down: 18 },
];
const CLAUSE_X0 = 30;
const CLAUSE_STEP = 40;
const LABEL_Y = 186;
const SCAN_TOP = 12;
const SCAN_BOTTOM = LABEL_Y - 12;
const REACH = 18; // how close the scan must be for a line to light up
const FOLLOW = 0.2;
const FADE = 0.15; // scan fade in / out per frame

// Every line with its resting look and its look under the scan.
const LINES = [
  ...MINOR.map((l, i) => ({ ...l, x: CLAUSE_X0 + i * CLAUSE_STEP + CLAUSE_STEP / 2, rest: 0.35, dim: 0.2, lit: 0.8, w: 1, litW: 1.4 })),
  ...CLAUSES.map((l, i) => ({ ...l, x: CLAUSE_X0 + i * CLAUSE_STEP, rest: 0.9, dim: 0.45, lit: 1, w: 1.2, litW: 2.2 })),
];

export function ClauseLines() {
  const svgRef = useRef<SVGSVGElement>(null);
  const scanRef = useRef<SVGLineElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const state = useRef({ x: VIEW_W / 2, target: VIEW_W / 2, shown: 0, show: 0 });
  const [audited, setAudited] = useState<ReadonlySet<number>>(() => new Set());

  const draw = () => {
    const s = state.current;
    const scan = scanRef.current;
    scan?.setAttribute("transform", `translate(${fmt(s.x)} 0)`);
    scan?.setAttribute("stroke-opacity", fmt(s.shown));
    LINES.forEach((l, i) => {
      const near = Math.max(0, 1 - Math.abs(l.x - s.x) / REACH);
      const active = l.dim + (l.lit - l.dim) * near;
      const opacity = l.rest + (active - l.rest) * s.shown;
      const width = l.w + (l.litW - l.w) * near * s.shown;
      lineRefs.current[i]?.setAttribute("stroke-opacity", fmt(opacity));
      lineRefs.current[i]?.setAttribute("stroke-width", fmt(width));
    });
  };

  const wake = useSettleLoop(() => {
    const s = state.current;
    const snap = prefersReducedMotion();
    s.x = approach(s.x, s.target, snap ? 1 : FOLLOW);
    s.shown = snap ? s.show : Math.min(1, Math.max(0, s.shown + Math.sign(s.show - s.shown) * FADE));
    draw();
    return Math.abs(s.x - s.target) > 0.05 || s.shown !== s.show;
  });

  useCardPointer(svgRef, (p) => {
    const s = state.current;
    if (p.type === "leave") {
      s.show = 0;
    } else {
      // Reason: the scan appears where the pointer enters rather than
      // sliding in from wherever it last left.
      if (s.shown === 0) s.x = p.x;
      s.target = p.x;
      s.show = 1;
    }
    if (p.type === "down") {
      const nearest = Math.min(CLAUSES.length - 1, Math.max(0, Math.round((p.x - CLAUSE_X0) / CLAUSE_STEP)));
      setAudited((prev) => {
        const next = new Set(prev);
        if (next.has(nearest)) next.delete(nearest);
        else next.add(nearest);
        return next;
      });
    }
    wake();
  });

  return (
    <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} fill="none" className="block h-auto w-full" aria-hidden>
      {LINES.map((l, i) => (
        <line
          key={i}
          ref={(el) => {
            lineRefs.current[i] = el;
          }}
          x1={l.x}
          y1={MID_Y - l.up}
          x2={l.x}
          y2={MID_Y + l.down}
          stroke="currentColor"
          strokeOpacity={l.rest}
          strokeWidth={l.w}
        />
      ))}
      {CLAUSES.map((clause, i) => {
        const x = CLAUSE_X0 + i * CLAUSE_STEP;
        const done = audited.has(i);
        return (
          <g key={clause.n}>
            {done && (
              <path
                d={`M${x - 3},${LABEL_Y - 16} l2.2,2.4 l4,-5`}
                strokeWidth={1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-brand"
              />
            )}
            <text
              x={x}
              y={LABEL_Y}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity={done ? 1 : 0.5}
              className={`font-mono ${done ? "fill-brand" : ""}`}
              style={{ fontSize: 9 }}
            >
              {clause.n}
            </text>
          </g>
        );
      })}
      {/* The auditor's scan, following the pointer. */}
      <line
        ref={scanRef}
        x1={0}
        y1={SCAN_TOP}
        x2={0}
        y2={SCAN_BOTTOM}
        strokeWidth={1.4}
        strokeOpacity={0}
        transform={`translate(${VIEW_W / 2} 0)`}
        className="stroke-brand"
      />
    </svg>
  );
}
