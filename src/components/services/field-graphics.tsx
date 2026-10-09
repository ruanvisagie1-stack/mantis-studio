import { ClauseLines } from "@/components/services/clause-lines";
import { InspectionField } from "@/components/services/inspection-field";
import { PhaseLine } from "@/components/services/phase-line";

// Thin-line field graphics for the "Also Available" cards
// (field-card.tsx), one per service, each drawn from what the service
// actually is rather than decoration, and each steered by the pointer
// over its card (tap on touch); see field-interaction.ts:
//   PhaseLine       Project Management: the four delivery phases on one
//                   line; the pointer runs the schedule (phase-line.tsx).
//   InspectionField QA/QC: a field of ticks aimed at one inspection
//                   point that follows the pointer (inspection-field.tsx).
//   ClauseLines     Client Audits: ISO 9001's clauses 4 to 10 as measured
//                   lines; the pointer is the auditor's scan, a tap marks
//                   a clause audited (clause-lines.tsx).
// All strokes use currentColor (the card's off-white) at set opacities;
// brand green is kept to the progress, inspection and audit marks.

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
