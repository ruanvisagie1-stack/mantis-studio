import type { ReactNode } from "react";

// The service card and service icons, shared by the home page services
// stack (components/home/services-stack.tsx) and the Services page layer
// stack briefs (components/services/layer-stack.tsx), so a service looks
// the same everywhere.

// Fifth pass: matched to a reference the user supplied of brilean.com's own
// service-list icons — thin, uniform-stroke line glyphs, no fill blocks, no
// registration-mark framing (that was this file's prior, now-discarded
// direction). One glyph per primaryServices entry, same fixed order as
// before, plus a pencil-and-underline for the closing "Customized" card
// (brilean uses that exact glyph for its own "Customized" entry).
//
// Decorative only — each sits beside its service's visible title text — so
// every svg is `aria-hidden="true"`. Coordinates are hand-plotted literals,
// never computed via Math.cos/sin at render time (see process-graphics.tsx).
const GLYPH_VIEWBOX = "0 0 24 24";
const STROKE = 1.6;

export const serviceIcons = [
  // Web Design — browser window: chrome dots, address-bar rule, content lines.
  <svg key="0" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <rect x="4.5" y="5.5" width="15" height="13" rx="1.8" />
      <path d="M4.5,9 20,9" />
      <path d="M7.5,13 15,13 M7.5,16 12.5,16" />
    </g>
    <circle cx="6.5" cy="7.25" r="0.55" fill="currentColor" />
    <circle cx="8.3" cy="7.25" r="0.55" fill="currentColor" />
  </svg>,
  // Web Development — code brackets.
  <svg key="1" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M9,7.5 5,12 9,16.5" />
      <path d="M15,7.5 19,12 15,16.5" />
    </g>
  </svg>,
  // Product Design — a ruler: measurement and precision, not decoration.
  <svg key="2" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <g
      transform="rotate(-45 12 12)"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <rect x="4" y="10.6" width="16" height="2.8" rx="0.6" />
      <path d="M7,10.6 7,13.4 M10,10.6 10,13.4 M13,10.6 13,13.4 M16,10.6 16,13.4" />
    </g>
  </svg>,
  // UI/UX Design — cursor, outlined rather than solid to match the new set.
  <svg key="3" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <path
      d="M8,6.5 8,17 10.5,14.3 12.3,18.2 14,17.4 12.2,13.5 15.5,13.4 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>,
  // Agentic Experience Design — a toggle switch: a person leaves an agent
  // switched on, sitting in an outlined track, knob thrown to the active
  // side — "control by design," read as the single bold shape every OS
  // already uses for a tiny "control" glyph, not three small dots. Two
  // prior passes at a node-network concept (a curved handoff arc, then a
  // dot-triangle at two different sizings) both failed the same way once
  // shrunk to icon size: small circles joined by lines of comparable
  // stroke weight merge into one blob with no legible dot-vs-line
  // distinction — a real ceiling on how much detail a 24-unit glyph can
  // carry, not a tuning problem solvable by nudging radii again. A single
  // silhouette sidesteps that ceiling entirely. The track is already
  // symmetric about (12,12) on its own, so the whole glyph centers exactly
  // without needing the knob's offset weight balanced against anything.
  <svg key="4" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <rect x="4" y="8" width="16" height="8" rx="4" fill="none" stroke="currentColor" strokeWidth={STROKE} />
    <circle cx="15.5" cy="12" r="2.8" fill="currentColor" />
  </svg>,
  // 3D Visualizer — isometric cube.
  <svg key="5" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <g stroke="currentColor" strokeWidth={STROKE} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M12,6.5 17,9.25 17,14.75 12,17.5 7,14.75 7,9.25 Z" />
      <path d="M12,12 17,9.25 M12,12 7,9.25 M12,12 12,17.5" />
    </g>
  </svg>,
  // Customized — adjustment sliders at three different settings: mix and
  // match, pick only what the project needs.
  <svg key="6" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
    <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" fill="none">
      <path d="M5,8 19,8" />
      <path d="M5,12.5 19,12.5" />
      <path d="M5,17 19,17" />
    </g>
    <circle cx="9" cy="8" r="2.1" fill="currentColor" />
    <circle cx="15" cy="12.5" r="2.1" fill="currentColor" />
    <circle cx="11" cy="17" r="2.1" fill="currentColor" />
  </svg>,
];

type ServiceCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  /** Disc colour behind the icon. */
  disc: string;
  /** Icon colour on the disc (default white; dark on a light disc). */
  ink?: string;
  /** The closing Customized card: a deep green card instead of white. */
  dark?: boolean;
  /** Narrow slot below sm (the Services layer-stack rail on phones, ~180px
   *  wide): no icon disc, tighter padding, smaller type and long words may
   *  wrap, so the text column isn't squeezed to ~33px and can't push the
   *  page wider than the screen. From sm it matches the normal card. */
  compact?: boolean;
};

// A service as a floating white card (ref: rollover-cards.framer.website,
// the user's pick): a hairline-bordered white card with a 22px radius, a
// solid colour disc carrying the service's line icon, then the title and
// its one-line brief. Nothing else: no labels, numbers or barcodes. A soft
// offset shadow lifts it off the off-white page so the stack reads as
// cards floating beside the machine. The disc takes the service's own
// accent (lib/service-accents.ts, the colour it has site-wide); the closing
// Customized card is the odd one out: a deep Crescimento green card with a
// bright Confianca disc and off-white copy, closing the stack. The cards
// aren't links, so they carry no hover lift that would promise one.
export function ServiceCard({ title, description, icon, disc, ink, dark = false, compact = false }: ServiceCardProps) {
  return (
    <div
      className={`flex items-center rounded-[22px] border sm:gap-5 sm:p-3.5 sm:pr-7 ${
        compact ? "gap-0 p-3 [overflow-wrap:anywhere]" : "gap-4 p-3 pr-6"
      } ${
        dark
          ? "border-[rgba(247,241,237,0.12)] bg-deep shadow-[0_1px_2px_rgba(1,47,34,0.2),0_18px_36px_-16px_rgba(1,47,34,0.55)]"
          : "border-[rgba(30,30,30,0.1)] bg-white shadow-[0_1px_2px_rgba(30,30,30,0.05),0_18px_36px_-18px_rgba(30,30,30,0.3)]"
      }`}
    >
      <div
        className={`h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full sm:flex sm:h-14 sm:w-14 ${
          compact ? "hidden" : "flex"
        } ${
          dark ? "text-deep" : "text-white"
        }`}
        style={{ background: disc, color: ink }}
      >
        <div className="h-6 w-6">{icon}</div>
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
          className={`font-sans text-sm leading-snug sm:text-base ${dark ? "text-off-white/75" : "text-foreground/70"}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
