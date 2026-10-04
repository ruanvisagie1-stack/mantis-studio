// Nav type and interaction classes, shared by the bar (site-nav.tsx) and
// its dropdown (site-nav-menu.tsx) so both always match.

// Class strings are written out in full (not built from fragments) so
// Tailwind can find every one of them. Colours are literal: this site's
// `white` / `black` tokens are its off-white and near-black, while the
// reference uses pure #fff text and a pure black pill.
export const TYPE = "font-mono-nav text-[14px] uppercase leading-[18.9px] tracking-[-0.08em] text-white";
// The hover/focus pill: drawn behind the label inside an isolated link.
export const PILL =
  "before:absolute before:-z-10 before:rounded-[5px] before:bg-[rgba(0,0,0,0.45)] before:opacity-0 before:scale-90 before:transition-[opacity,transform] before:duration-200 before:ease-[cubic-bezier(0.645,0.045,0.355,1)] hover:before:scale-100 hover:before:opacity-100 focus-visible:before:scale-100 focus-visible:before:opacity-100 motion-reduce:before:transition-none";
export const FOCUS = "rounded-[5px] outline-none focus-visible:ring-1 focus-visible:ring-[rgba(255,255,255,0.6)]";
// A text link's pill spans the link, 26px tall, centred on the label.
export const TEXT_PILL = "relative isolate before:inset-x-0 before:top-1/2 before:-mt-[13px] before:h-[26px]";
export const LINK = `${TYPE} ${PILL} ${TEXT_PILL} ${FOCUS} tap-target p-[5px]`;
// The studio name: same type and the links' hover pill (2026-10-04, the
// user's call; it had none before). Its text stays flush with the bar's
// left edge: the 5px padding the pill needs is pulled back with -ml-[5px].
export const BRAND = `${TYPE} ${PILL} ${TEXT_PILL} ${FOCUS} tap-target shrink-0 whitespace-nowrap -ml-[5px] p-[5px]`;
