import type { CSSProperties, ReactNode } from "react";

// The service card and service icons, shared by the home page services
// stack (components/home/services-stack.tsx) and the Services page layer
// labels (components/services/exploded-stack.tsx), so a service looks
// the same everywhere.

// Sixth pass (2026-10-08, the user's pick): redrawn in the How We Work
// icon language (components/home/process-shape.tsx). Every glyph is built
// from the same cut-corner octagon outline, thin uniform stroke, with
// depth from stroke opacity rather than extra colours. Brand ink green on
// Off-white only. One glyph per primaryServices entry, same fixed order,
// plus the closing "Customized" card.
//
// Decorative only — each sits beside its service's visible title text — so
// every svg is `aria-hidden="true"`. Points come from octagon() at module
// load (fixed arithmetic, same on server and client), not at render time.
const GLYPH_VIEWBOX = "0 0 32 32";
const STROKE = 1.15;

// Octagon centred on (cx, cy) with corners cut at the regular-octagon
// ratio of its shorter side, as in process-shape.tsx, so wide, tall and
// flat versions all read as the same shape.
function octagon(cx: number, cy: number, width: number, height: number): string {
  const cut = (Math.min(width, height) * (1 - 1 / (1 + Math.SQRT2))) / 2;
  const l = cx - width / 2;
  const t = cy - height / 2;
  const r = l + width;
  const b = t + height;
  return [
    [l + cut, t],
    [r - cut, t],
    [r, t + cut],
    [r, b - cut],
    [r - cut, b],
    [l + cut, b],
    [l, b - cut],
    [l, t + cut],
  ]
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
}

type Layer = { points: string; opacity?: number; transform?: string; occlude?: boolean };

// Layers draw in order, last on top. Occluding layers fill with the disc
// colour so stacked plates hide each other like cards (as in the fan and
// cascade How We Work icons) instead of their lines crossing.
function OctagonGlyph({ layers, children }: { layers: Layer[]; children?: ReactNode }) {
  return (
    <svg viewBox={GLYPH_VIEWBOX} aria-hidden="true" className="h-full w-full overflow-visible">
      <g stroke="currentColor" strokeWidth={STROKE} strokeLinejoin="round" strokeLinecap="round">
        {layers.map((layer, i) => (
          <polygon
            key={i}
            points={layer.points}
            transform={layer.transform}
            fill={layer.occlude ? "var(--disc)" : "none"}
            strokeOpacity={layer.opacity ?? 1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {children}
      </g>
    </svg>
  );
}

// Octagonal prism for 3D Visualizer: a back face up and to the right of
// the front face, joined at the four corners facing it.
const PRISM_FRONT = octagon(14, 18, 16, 16);
const PRISM_BACK = octagon(18, 14, 16, 16);
const PRISM_EDGES = PRISM_FRONT.split(" ")
  .map((p, i) => [p, PRISM_BACK.split(" ")[i]])
  .filter((_, i) => i <= 3)
  .map(([a, b]) => `M${a} ${b}`)
  .join(" ");

// Product Design — "tile": a 2x2 grid of the octagon, components in a
// system, the one in use drawn solid.
const TILES = [
  [10, 10, 0.35],
  [22, 10, 0.6],
  [10, 22, 0.6],
  [22, 22, 1],
].map(([x, y, opacity]) => ({ points: octagon(x, y, 11, 11), opacity }));

// UI/UX Design — "trail": the octagon shrinking along a diagonal path,
// a user's journey narrowing to the one solid step that matters.
const TRAIL = [
  [9, 9, 12, 0.3],
  [15, 15, 10, 0.5],
  [20.5, 20.5, 8, 0.75],
  [25, 25, 6, 1],
].map(([x, y, size, opacity]) => ({ points: octagon(x, y, size, size), opacity, occlude: true }));

// Agentic Experience Design — "orbit": the person (solid centre) with
// four small agents held around it on the diagonals.
const ORBIT = [
  ...[
    [7.5, 7.5],
    [24.5, 7.5],
    [24.5, 24.5],
    [7.5, 24.5],
  ].map(([x, y]) => ({ points: octagon(x, y, 7, 7), opacity: 0.5 })),
  { points: octagon(16, 16, 13, 13) },
];

export const serviceIcons = [
  // Web Design — a wide octagon window with a header rule and content
  // lines: a page laid out inside the brand shape.
  <OctagonGlyph key="0" layers={[{ points: octagon(16, 16, 26, 20) }]}>
    <path d="M3,11.5 29,11.5" fill="none" vectorEffect="non-scaling-stroke" />
    <path d="M8,17 20,17 M8,21 15,21" fill="none" strokeOpacity={0.55} vectorEffect="non-scaling-stroke" />
  </OctagonGlyph>,
  // Web Development — code brackets cut from an octagon's two outer
  // edges, pulled apart, with a faint slash between them.
  <OctagonGlyph key="1" layers={[]}>
    <path d="M10,7 6,11 6,21 10,25 M22,7 26,11 26,21 22,25" fill="none" vectorEffect="non-scaling-stroke" />
    <path d="M18,9 14,23" fill="none" strokeOpacity={0.55} vectorEffect="non-scaling-stroke" />
  </OctagonGlyph>,
  <OctagonGlyph key="2" layers={TILES} />,
  <OctagonGlyph key="3" layers={TRAIL} />,
  <OctagonGlyph key="4" layers={ORBIT}>
    <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
  </OctagonGlyph>,
  // 3D Visualizer — an octagonal prism: the flat shape given depth.
  <OctagonGlyph key="5" layers={[{ points: PRISM_BACK, opacity: 0.45 }, { points: PRISM_FRONT, occlude: true }]}>
    <path d={PRISM_EDGES} fill="none" strokeOpacity={0.45} vectorEffect="non-scaling-stroke" />
  </OctagonGlyph>,
  // Customized — the cascade: flat plates stacked to order, only as many
  // as the project needs, the top one solid.
  <OctagonGlyph
    key="6"
    layers={[0, 1, 2, 3].map((i) => ({
      points: octagon(16, 16 + (1.5 - i) * 4.5, 24, 9),
      opacity: 0.35 + i * 0.22,
      occlude: true,
    }))}
  />,
];

type ServiceCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  /** Disc colour behind the icon. */
  disc: string;
  /** Icon colour on the disc (default white; dark on a light disc). */
  ink?: string;
  /** The closing Customized card: a brand ink green card instead of white. */
  dark?: boolean;
  /** Narrow slot below sm (the Services exploded-stack labels on phones, ~180px
   *  wide): no icon disc, tighter padding, smaller type and long words may
   *  wrap, so the text column isn't squeezed to ~33px and can't push the
   *  page wider than the screen. From sm it matches the normal card. */
  compact?: boolean;
};

// A service as a floating white card (ref: rollover-cards.framer.website,
// the user's pick): a hairline-bordered white card with a 22px radius, a
// solid disc carrying the service's line icon, then the title and its
// one-line brief. Nothing else: no labels, numbers or barcodes. A soft
// offset shadow lifts it off the off-white page so the stack reads as
// cards floating beside the machine. Every disc is Off-white with a brand
// ink green icon (lib/service-accents.ts); the closing Customized card is
// the odd one out: a brand ink green card (the icons' own green, lighter
// than Crescimento, user's call 2026-10-09) with off-white copy at 85%
// so the brief keeps 4.8:1, closing the stack. The cards
// aren't links, so they carry no hover lift that would promise one.
export function ServiceCard({ title, description, icon, disc, ink, dark = false, compact = false }: ServiceCardProps) {
  return (
    <div
      className={`flex items-center rounded-[22px] border sm:gap-5 sm:p-3.5 sm:pr-7 ${
        compact ? "gap-0 p-3 [overflow-wrap:anywhere]" : "gap-4 p-3 pr-6"
      } ${
        dark
          ? "border-[rgba(247,241,237,0.16)] bg-brand-ink shadow-[0_1px_2px_rgba(39,105,65,0.2),0_18px_36px_-16px_rgba(39,105,65,0.55)]"
          : "border-[rgba(30,30,30,0.1)] bg-white shadow-[0_1px_2px_rgba(30,30,30,0.05),0_18px_36px_-18px_rgba(30,30,30,0.3)]"
      }`}
    >
      <div
        className={`h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full sm:flex sm:h-14 sm:w-14 ${
          compact ? "hidden" : "flex"
        } ${
          dark ? "text-brand-ink" : "text-white"
        }`}
        style={{ background: disc, color: ink, "--disc": disc } as CSSProperties}
      >
        <div className="h-8 w-8">{icon}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <h3
          className={`font-display font-medium leading-tight tracking-[-0.02em] sm:text-xl ${compact ? "text-base" : "text-lg"} ${
            dark ? "text-off-white" : "text-foreground"
          }`}
        >
          {title}
        </h3>
        <p
          className={`font-sans text-sm leading-snug sm:text-base ${dark ? "text-off-white/85" : "text-foreground/70"}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
