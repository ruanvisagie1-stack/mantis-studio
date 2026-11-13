/** The brand palette for places CSS variables can't reach: SVG
 *  presentation attributes (stroke/fill/stopColor), canvas and JS-built
 *  colour strings. It mirrors the tokens in app/globals.css (:root); if
 *  a colour changes, change it in both. Everywhere else, use the Tailwind
 *  tokens (bg-off-white, text-near-black, bg-brand, ...). */
export const PALETTE = {
  white: "#FFFFFF",
  black: "#000000",
  offWhite: "#F7F1ED",
  nearBlack: "#1E1E1E",
  brand: "#53B154",
  brandRing: "#418F55",
  brandInk: "#276941",
  deep: "#012F22",
  // --mist resolved: 10% deep into off-white. The hero band colour, used
  // for the browser's theme-color so the status bar meets the hero.
  mist: "#DEDED9",
} as const;
