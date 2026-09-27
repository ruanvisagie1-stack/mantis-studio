"use client";

import { useState, type CSSProperties } from "react";

// How We Work icons: one octagon outline reused 4-5x per icon, each copy
// placed by a transform recipe (the sstr.tech approach), so four distinct
// identities come from a single shape. Each recipe also tells its step's
// story, and hover plays it out:
//   fan     (Align)   — offset copies that slide into one aligned stack
//   rotate  (Design)  — a narrow octagon turned into an even four-fold knot
//   cascade (Build)   — flat plates stacked into a tower that grows
//   spiral  (Support) — concentric rings around a watched centre point
//
// Design pass (2026-09-23): all layers now live in ONE svg as <g> groups
// transformed in viewBox units. The old build scaled separate <svg>
// elements with CSS, which silently defeated vector-effect=non-scaling-
// stroke (so scaled layers drew hairlines) and let layers overflow the
// box. Every icon now fits the same 8-92 safe area at the same stroke
// weight, and depth comes from stroke opacity instead of random overlap.
export type ProcessShapeVariant = "fan" | "rotate" | "cascade" | "spiral";

const CENTER = 50;
const STROKE_WIDTH = 1.25;

// Octagon with corners cut at the regular-octagon ratio (side = W/(1+√2)),
// centred on the viewBox. Passing different width/height keeps the corner
// cuts equal, so flattened plates still read as the same octagon.
function octagonPoints(width: number, height: number): string {
  const cut = (Math.min(width, height) * (1 - 1 / (1 + Math.SQRT2))) / 2;
  const left = CENTER - width / 2;
  const top = CENTER - height / 2;
  const right = left + width;
  const bottom = top + height;
  return [
    [left + cut, top],
    [right - cut, top],
    [right, top + cut],
    [right, bottom - cut],
    [right - cut, bottom],
    [left + cut, bottom],
    [left, bottom - cut],
    [left, top + cut],
  ]
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
}

type Layer = {
  rest: string;
  active: string;
  /** Stroke opacity: back layers recede, the key layer stays solid. */
  opacity: number;
};

type Recipe = {
  points: string;
  /** Solid fill in the page background so stacked layers occlude
   *  each other like cards, instead of their lines crossing. */
  occlude: boolean;
  layers: Layer[];
};

// Layers are drawn in array order, so the last entry sits on top.
const RECIPES: Record<ProcessShapeVariant, Recipe> = {
  fan: {
    points: octagonPoints(46, 62),
    occlude: true,
    layers: [
      { rest: "translate(-22px,0) scale(0.84)", active: "translate(0,0) scale(1)", opacity: 0.3 },
      { rest: "translate(22px,0) scale(0.84)", active: "translate(0,0) scale(1)", opacity: 0.3 },
      { rest: "translate(-11px,0) scale(0.92)", active: "translate(0,0) scale(1)", opacity: 0.6 },
      { rest: "translate(11px,0) scale(0.92)", active: "translate(0,0) scale(1)", opacity: 0.6 },
      { rest: "translate(0,0) scale(1)", active: "translate(0,0) scale(1)", opacity: 1 },
    ],
  },
  // A long, narrow octagon turned in 45deg steps: four copies make an
  // even, four-fold knot (a regular octagon here just blurred into a
  // circle). Hover turns the knot a half step and tightens it slightly.
  rotate: {
    points: octagonPoints(34, 82),
    occlude: false,
    layers: [0, 1, 2, 3].map((i) => ({
      rest: `rotate(${i * 45}deg)`,
      active: `rotate(${i * 45 + 22.5}deg) scale(0.94)`,
      opacity: i % 2 ? 0.55 : 1,
    })),
  },
  // Flat plates stacked bottom to top; the newest (top) slice is solid.
  cascade: {
    points: octagonPoints(66, 28),
    occlude: true,
    layers: [0, 1, 2, 3].map((i) => {
      const offset = 1.5 - i; // +1.5 (bottom) .. -1.5 (top)
      return {
        rest: `translate(0, ${offset * 11}px)`,
        active: `translate(0, ${offset * 16}px)`,
        opacity: 0.35 + i * 0.22,
      };
    }),
  },
  // Concentric rings, strongest at the centre; on hover alternate rings
  // turn half a step and the rings open out, like a scan pulse.
  spiral: {
    points: octagonPoints(80, 80),
    occlude: false,
    layers: [0, 1, 2, 3].map((i) => ({
      rest: `scale(${1 - i * 0.24})`,
      active: `rotate(${i % 2 ? 22.5 : 0}deg) scale(${1 - i * 0.2})`,
      opacity: 0.3 + i * 0.23,
    })),
  },
};

// transform-box: view-box makes px transforms and the origin use viewBox
// units, so recipes are written against the 100x100 grid.
const layerBaseStyle: CSSProperties = {
  transformBox: "view-box",
  transformOrigin: `${CENTER}px ${CENTER}px`,
};

type ProcessShapeProps = {
  variant: ProcessShapeVariant;
  className?: string;
};

export function ProcessShape({ variant, className = "" }: ProcessShapeProps) {
  const [active, setActive] = useState(false);
  const recipe = RECIPES[variant];

  return (
    <div
      className={`relative aspect-square w-full text-brand-ink ${className}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full overflow-visible">
        {recipe.layers.map((layer, i) => (
          <g
            key={i}
            className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ ...layerBaseStyle, transform: active ? layer.active : layer.rest }}
          >
            <polygon
              points={recipe.points}
              fill={recipe.occlude ? "var(--background)" : "none"}
              stroke="currentColor"
              strokeOpacity={layer.opacity}
              strokeWidth={STROKE_WIDTH}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
        {variant === "spiral" && (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={2.5}
            fill="currentColor"
            className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ ...layerBaseStyle, transform: active ? "scale(1.6)" : "scale(1)" }}
          />
        )}
      </svg>
    </div>
  );
}
