import type { CSSProperties } from "react";

// Thin-line field graphics for the "Also Available" cards
// (field-card.tsx), one per service, each drawn from what the service
// actually is rather than decoration:
//   PhaseLine       Project Management: the four delivery phases as
//                   circles on one line, dashed until Build, solid after.
//   InspectionField QA/QC: a field of ticks all pointing at one
//                   inspection point.
//   ClauseLines     Client Audits: ISO 9001's auditable clauses 4 to 10
//                   as measured lines, with a scan that sweeps them.
// All strokes use currentColor (the card's off-white) at set opacities;
// brand green is kept to one small mark per graphic. Hover motion lives in
// globals.css ("Also Available field graphics") and is keyed to the card's
// `group` class, so it only runs while the card is hovered.

const VIEW_W = 300;
const VIEW_H = 200;
const MID_Y = 96;

const svgProps = {
  viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
  fill: "none",
  className: "block h-auto w-full",
  "aria-hidden": true,
} as const;

// Phase circles, left to right. Align and Support bleed off the card edge.
const PHASES = [
  { label: "Align", x: 18, r: 28 },
  { label: "Design", x: 92, r: 44 },
  { label: "Build", x: 196, r: 64 },
  { label: "Support", x: 296, r: 30 },
];
const BUILD = PHASES[2];
const RING_TICKS = 40;
const RING_R = 54;
const LABEL_INSET = 8;

export function PhaseLine() {
  const dashEnd = BUILD.x - BUILD.r;

  return (
    <svg {...svgProps}>
      <line x1={0} y1={MID_Y} x2={dashEnd} y2={MID_Y} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="3 3" />
      <line x1={dashEnd} y1={MID_Y} x2={VIEW_W} y2={MID_Y} stroke="currentColor" strokeOpacity={0.7} />
      {PHASES.map((phase) => (
        <g key={phase.label}>
          <circle cx={phase.x} cy={MID_Y} r={phase.r} stroke="currentColor" strokeOpacity={0.45} />
          {/* Reason: the last circle bleeds off the edge, so its label is
              right-aligned inside the card instead of centred and cut. */}
          <text
            x={Math.min(phase.x, VIEW_W - LABEL_INSET)}
            y={MID_Y - 5}
            textAnchor={phase.x > VIEW_W - LABEL_INSET ? "end" : "middle"}
            fill="currentColor"
            fillOpacity={0.55}
            className="font-mono uppercase"
            style={{ fontSize: 6, letterSpacing: "0.12em" }}
          >
            {phase.label}
          </text>
        </g>
      ))}
      {/* Tick ring around the current phase; turns while hovered. */}
      <g className="field-spin" style={{ transformOrigin: `${BUILD.x}px ${MID_Y}px` }}>
        {Array.from({ length: RING_TICKS }, (_, i) => {
          const angle = (i / RING_TICKS) * Math.PI * 2;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          return (
            <line
              key={i}
              x1={BUILD.x + cos * (RING_R - 3)}
              y1={MID_Y + sin * (RING_R - 3)}
              x2={BUILD.x + cos * (RING_R + 3)}
              y2={MID_Y + sin * (RING_R + 3)}
              stroke="currentColor"
              strokeWidth={1.4}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx={BUILD.x} cy={MID_Y} r={2.5} className="fill-brand" />
    </svg>
  );
}

const FIELD_CX = 150;
const FIELD_CY = MID_Y;
const FIELD_STEP_X = 30;
const FIELD_STEP_Y = 32;
const TICK_LEN = 9;
const CLEAR_RADIUS = 26; // no field ticks this close to the point
const CONVERGE = 5; // hover pull toward the point, in view units

type FieldTick = { x1: number; y1: number; x2: number; y2: number; opacity: number; tx: number; ty: number };

function buildField(): FieldTick[] {
  const ticks: FieldTick[] = [];
  for (let x = 15; x < VIEW_W; x += FIELD_STEP_X) {
    for (let y = 16; y < VIEW_H; y += FIELD_STEP_Y) {
      const dx = FIELD_CX - x;
      const dy = FIELD_CY - y;
      const dist = Math.hypot(dx, dy);
      if (dist < CLEAR_RADIUS) continue;
      const ux = dx / dist;
      const uy = dy / dist;
      ticks.push({
        x1: x - (ux * TICK_LEN) / 2,
        y1: y - (uy * TICK_LEN) / 2,
        x2: x + (ux * TICK_LEN) / 2,
        y2: y + (uy * TICK_LEN) / 2,
        // Reason: fade with distance so the field reads as focused on
        // the point, like the reference's radial falloff.
        opacity: Math.max(0.14, 0.95 - dist / 170),
        tx: ux * CONVERGE,
        ty: uy * CONVERGE,
      });
    }
  }
  return ticks;
}

const FIELD = buildField();
const STAR_TICKS = 8;

export function InspectionField() {
  return (
    <svg {...svgProps}>
      {FIELD.map((tick, i) => (
        <line
          key={i}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="currentColor"
          strokeOpacity={tick.opacity}
          strokeWidth={1.2}
          strokeLinecap="round"
          className="field-converge"
          style={{ "--tx": `${tick.tx}px`, "--ty": `${tick.ty}px` } as CSSProperties}
        />
      ))}
      {/* The inspection point: a small star of ticks around a green mark. */}
      {Array.from({ length: STAR_TICKS }, (_, i) => {
        const angle = (i / STAR_TICKS) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={FIELD_CX + Math.cos(angle) * 7}
            y1={FIELD_CY + Math.sin(angle) * 7}
            x2={FIELD_CX + Math.cos(angle) * 15}
            y2={FIELD_CY + Math.sin(angle) * 15}
            stroke="currentColor"
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={FIELD_CX} cy={FIELD_CY} r={2.5} className="fill-brand" />
    </svg>
  );
}

// ISO 9001 clauses 4 to 10, each a measured line; a fainter line between
// each pair. Top / bottom offsets from MID_Y are fixed (not random) so the
// server and client render the same.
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

export function ClauseLines() {
  return (
    <svg {...svgProps}>
      {MINOR.map((line, i) => {
        const x = CLAUSE_X0 + i * CLAUSE_STEP + CLAUSE_STEP / 2;
        return (
          <line key={`m${i}`} x1={x} y1={MID_Y - line.up} x2={x} y2={MID_Y + line.down} stroke="currentColor" strokeOpacity={0.35} />
        );
      })}
      {CLAUSES.map((clause, i) => {
        const x = CLAUSE_X0 + i * CLAUSE_STEP;
        return (
          <g key={clause.n}>
            <line x1={x} y1={MID_Y - clause.up} x2={x} y2={MID_Y + clause.down} stroke="currentColor" strokeOpacity={0.9} strokeWidth={1.2} />
            <text
              x={x}
              y={LABEL_Y}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity={0.5}
              className="font-mono"
              style={{ fontSize: 7 }}
            >
              {clause.n}
            </text>
          </g>
        );
      })}
      {/* Audit scan: a brand-green line that sweeps the clauses on hover. */}
      <line x1={0} y1={12} x2={0} y2={LABEL_Y - 12} strokeWidth={1.4} className="field-scan stroke-brand" />
    </svg>
  );
}

export const fieldGraphics = [PhaseLine, InspectionField, ClauseLines];

// Closing contact card (contact-card.tsx): rings spreading from one green
// point, with a dashed line running in to it from the left: a conversation
// arriving. Its own wider view box, anchored right so the rings bleed off
// the card's edge. On hover the rings ripple outward in turn.
const SIGNAL_W = 400;
const SIGNAL_H = 300;
const SIGNAL_CX = 300;
const SIGNAL_CY = 150;
const RINGS = [22, 44, 70, 100, 134, 172, 214];
const RIPPLE_STEP = 0.14; // seconds between rings

export function SignalRings() {
  return (
    <svg
      viewBox={`0 0 ${SIGNAL_W} ${SIGNAL_H}`}
      fill="none"
      preserveAspectRatio="xMaxYMid slice"
      className="block h-full w-full"
      aria-hidden
    >
      <line
        x1={0}
        y1={SIGNAL_CY}
        x2={SIGNAL_CX - RINGS[0]}
        y2={SIGNAL_CY}
        stroke="currentColor"
        strokeOpacity={0.35}
        strokeDasharray="3 3"
      />
      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx={SIGNAL_CX}
          cy={SIGNAL_CY}
          r={r}
          stroke="currentColor"
          strokeOpacity={Math.max(0.12, 0.6 - i * 0.07)}
          strokeDasharray={i % 3 === 2 ? "2 4" : undefined}
          className="field-ripple"
          style={{ transformOrigin: `${SIGNAL_CX}px ${SIGNAL_CY}px`, animationDelay: `${i * RIPPLE_STEP}s` }}
        />
      ))}
      <circle cx={SIGNAL_CX} cy={SIGNAL_CY} r={3} className="fill-brand" />
    </svg>
  );
}
