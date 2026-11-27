import type { Point } from "@/lib/cables/route";
import type { CableKind } from "@/lib/cables/presets";
import { PALETTE } from "@/lib/palette";
import { PULSE_LENGTH, PULSE_SPEED } from "@/lib/cables/pulse";

// The cable artwork, drawn once into the harness's hidden <defs> per style
// and <use>d by every host (see cable-harness.tsx).
//
// Look (ref: acrylic pump installation): thin clear tubes with a fine
// coloured liquid core, edges that read as two faint lines, tiny cross-tie
// clips, no glow on light grounds. Dark grounds get a faint core glow.
// Styles: "light" and "dark" are the page styles. "photo" is for the
// machine section: the same thin tube plus a highlight from the upper
// left (matching the studio light) and a separate soft shadow layer.

/** Liquid flow speed along the tubes, px per second (slow: decorative). */
const FLOW_SPEED = 12;
const WIRE_LIGHT = PALETTE.nearBlack;
const WIRE_DARK = "#deded9";
/** Specular highlight offset (key light upper left). */
const HIGHLIGHT_OFFSET = "translate(-0.8 -0.8)";
/** Tube geometry, px: outer edge, clear wall, liquid core. */
const TUBE_EDGE = 5;
const TUBE_WALL = 4;
const TUBE_CORE = 1.6;
/** Cross-tie clip size, px (along the tube x across it). */
const CLIP_LENGTH = 3;
const CLIP_WIDTH = 6;

export type CableStyle = "light" | "dark" | "photo";

export type Bead = { x: number; y: number; angle: number; color: string };

/** A socket opening in the render the cable drops into (px, layout space). */
export type Opening = { cx: number; cy: number; rx: number; ry: number };

export type Cable = {
  d: string;
  /** Liquid slug pattern (dash array) and its total length for the flow loop. */
  slugs: string;
  slugCycle: number;
  kind: CableKind;
  color: string;
  beads: Bead[];
  points: Point[];
  plug: { x: number; y: number };
  /** Set when the cable ends in a real opening: no ferrule, the socket's
   *  front lip hides the tube end instead (see lipPath). */
  opening?: Opening;
  /** Set when the cable joins a cable in the render end to end: no
   *  ferrule, the render's cable carries on from its tip. */
  join?: boolean;
  /** Set on a cable that fades out upward (the outbound risers): fully
   *  transparent at `from`, fully drawn from `to` down (y, layout space). */
  fade?: Fade;
  /** The router this cable starts at, whose signals pulse down it. */
  router?: string;
  /** Path length, px (for the pulse). */
  length: number;
};

/** A signal's pulse in flight: `n` restarts it on every new signal. */
export type Pulse = { router: string; delay: number; n: number };

export type Fade = { x: number; from: number; to: number };

/** Region every fade mask covers: far larger than any page. */
const MASK_EXTENT = { x: -10000, y: -10000, width: 20000, height: 400000 };

/** Mask id for cable `index`'s fade (defined once by the harness). */
export const fadeMaskId = (id: string, index: number) => `${id}-fade-${index}`;

/** Tube half-width plus a margin: the lip mask is never narrower. */
const LIP_MIN_HALF_WIDTH = 5;
/** How far below the lip the mask reaches, covering the round cap. */
const LIP_DEPTH = 8;

/** Mask region that hides a tube end below a socket's front lip: the
 *  column under the lower half of the opening's ellipse, so the tube
 *  reads as going down into the hole. */
export function lipPath({ cx, cy, rx, ry }: Opening): string {
  const half = Math.max(rx, LIP_MIN_HALF_WIDTH);
  const bottom = cy + ry + LIP_DEPTH;
  return [
    `M${cx - half} ${cy}`,
    `L${cx - rx} ${cy}`,
    `A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`,
    `L${cx + half} ${cy}`,
    `L${cx + half} ${bottom}`,
    `L${cx - half} ${bottom}`,
    "Z",
  ].join(" ");
}

function flowStyle(c: Cable) {
  return {
    strokeDasharray: c.slugs,
    animationDuration: `${(c.slugCycle / FLOW_SPEED).toFixed(1)}s`,
    ["--flow" as string]: `${-c.slugCycle}px`,
  };
}

// One tube = a faint edge (reads as the tube's two outlines), the clear
// wall, a pale tint of the liquid along the whole length, then the liquid
// slugs flowing toward the machine. Plain strokes only: a filter over a
// page-tall path is very expensive to paint.
function Tube({ c, style, pulse }: { c: Cable; style: CableStyle; pulse?: Pulse }) {
  const dark = style === "dark";
  return (
    <g>
      {dark && <path d={c.d} stroke={c.color} strokeOpacity={0.14} strokeWidth={TUBE_EDGE + 3} />}
      <path d={c.d} stroke={dark ? PALETTE.offWhite : PALETTE.nearBlack} strokeOpacity={dark ? 0.22 : 0.2} strokeWidth={TUBE_EDGE} />
      <path d={c.d} stroke={dark ? PALETTE.nearBlack : PALETTE.offWhite} strokeOpacity={dark ? 0.55 : 0.8} strokeWidth={TUBE_WALL} />
      <path d={c.d} stroke={c.color} strokeOpacity={0.3} strokeWidth={TUBE_CORE} />
      <path d={c.d} stroke={c.color} strokeWidth={TUBE_CORE} className="cable-flow" style={flowStyle(c)} />
      {pulse && (
        // Keyed by `n`: a new element restarts the animation (it lives in
        // the defs, so every host's <use> copy restarts with it).
        <path
          key={pulse.n}
          d={c.d}
          stroke={c.color}
          strokeWidth={TUBE_CORE + 1.4}
          className="cable-pulse"
          style={{
            strokeDasharray: `${PULSE_LENGTH} ${c.length + PULSE_LENGTH}`,
            animationDuration: `${(c.length / PULSE_SPEED).toFixed(2)}s`,
            animationDelay: `${pulse.delay.toFixed(2)}s`,
            ["--pulse-from" as string]: `${PULSE_LENGTH}px`,
            ["--pulse-to" as string]: `${-c.length}px`,
          }}
        />
      )}
      {style === "photo" && (
        <path d={c.d} stroke={PALETTE.offWhite} strokeOpacity={0.9} strokeWidth={0.7} transform={HIGHLIGHT_OFFSET} />
      )}
    </g>
  );
}

// A wire = a fine signal wire inside its own thin clear sleeve (like the
// wires in the reference), not a bare line.
function Wire({ c, style }: { c: Cable; style: CableStyle }) {
  const dark = style === "dark";
  return (
    <g>
      <path d={c.d} stroke={dark ? PALETTE.offWhite : PALETTE.nearBlack} strokeOpacity={0.16} strokeWidth={3.4} />
      <path d={c.d} stroke={dark ? PALETTE.nearBlack : PALETTE.offWhite} strokeOpacity={dark ? 0.5 : 0.75} strokeWidth={2.4} />
      <path d={c.d} stroke={dark ? WIRE_DARK : WIRE_LIGHT} strokeWidth={0.9} />
    </g>
  );
}

type CableDrawingProps = { cables: Cable[]; style: CableStyle; id: string; pulse?: Pulse | null };

// Each cable is one group (tube, then its clips, then its ferrule), so a
// fading cable's mask covers all of it.
export function CableDrawing({ cables, style, id, pulse }: CableDrawingProps) {
  return (
    <>
      {cables.map((c, i) => (
        <g key={i} mask={c.fade ? `url(#${fadeMaskId(id, i)})` : undefined}>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {c.kind === "tube" ? (
              <Tube c={c} style={style} pulse={pulse && pulse.router === c.router ? pulse : undefined} />
            ) : (
              <Wire c={c} style={style} />
            )}
          </g>

          {/* Little coloured clips along the tubes (ref: acrylic installation). */}
          {c.beads.map((b, j) => (
            <rect
              key={j}
              x={b.x - CLIP_LENGTH / 2}
              y={b.y - CLIP_WIDTH / 2}
              width={CLIP_LENGTH}
              height={CLIP_WIDTH}
              rx={0.8}
              fill={b.color}
              transform={`rotate(${b.angle} ${b.x} ${b.y})`}
            />
          ))}

          {/* Small ferrule seated on a boot cap. Cables that drop into a
              real opening, or join a cable in the render, need none. */}
          {!c.opening && !c.join && (
            <rect x={c.plug.x - 3.5} y={c.plug.y - 6} width={7} height={7} rx={1.5} fill={`url(#${id}-metal)`} />
          )}
        </g>
      ))}
    </>
  );
}

/** Fade masks for the fading cables: a vertical ramp from clear (top) to
 *  opaque, in layout space. Rendered once, inside the harness's defs. */
export function CableFades({ cables, id }: { cables: Cable[]; id: string }) {
  return (
    <>
      {cables.map((c, i) =>
        c.fade ? (
          <g key={i}>
            <linearGradient
              id={`${fadeMaskId(id, i)}-ramp`}
              gradientUnits="userSpaceOnUse"
              x1={c.fade.x}
              y1={c.fade.from}
              x2={c.fade.x}
              y2={c.fade.to}
            >
              <stop offset="0" stopColor={PALETTE.white} stopOpacity={0} />
              <stop offset="1" stopColor={PALETTE.white} stopOpacity={1} />
            </linearGradient>
            {/* Explicit bounds: percentages would resolve against the
                harness's zero-size defs svg and mask everything out. */}
            <mask
              id={fadeMaskId(id, i)}
              maskUnits="userSpaceOnUse"
              x={MASK_EXTENT.x}
              y={MASK_EXTENT.y}
              width={MASK_EXTENT.width}
              height={MASK_EXTENT.height}
            >
              <rect {...MASK_EXTENT} fill={`url(#${fadeMaskId(id, i)}-ramp)`} />
            </mask>
          </g>
        ) : null,
      )}
    </>
  );
}

/** Flat silhouette of every cable, blurred by its host into a soft shadow
 *  on the render (photo style only). */
export function CableShadow({ cables }: { cables: Cable[] }) {
  return (
    <g fill="none" stroke="#1d2328" strokeLinecap="round" strokeLinejoin="round">
      {cables.map((c, i) => (
        <path key={i} d={c.d} strokeWidth={c.kind === "tube" ? TUBE_EDGE : 2.4} />
      ))}
    </g>
  );
}
