import { PALETTE } from "@/lib/palette";
// Per-service accent colours, shared by every place a primary service is
// shown (Services page layer stack + briefs, homepage services stack) so a
// service carries the same colour everywhere. Index = position in
// primaryServices.
//
// Earthy mantis palette (2026-09-26, the user's pick): the brand green,
// black and grey kept, plus the praying mantis's own earth tones: ochre
// yellow, walnut brown and terracotta. Ordered so neighbouring services
// stay distinct. ACCENTS are the discs behind the white service icons and
// the thin lines/dots on the Off-white background: each is at least 3.8:1
// against Off-white and 4.3:1 behind a white icon (ochre is the lightest a
// mantis yellow can go and still pass). ACCENT_GLOWS are their light twins
// for lights and edges on dark surfaces, where dark swatches vanish.
const ACCENTS = [
  PALETTE.brandInk, // Brand ink green
  PALETTE.nearBlack, // Black
  "#9C7412", // Ochre (mantis yellow)
  "#6B4A2B", // Walnut brown
  "#666462", // Stone grey
  "#A0522D", // Terracotta (olive moss read too close to the green and grey)
];

const ACCENT_GLOWS = [
  PALETTE.brand, // Confianca
  "#DEDED9", // Mist
  "#E2B94B", // Light ochre
  "#C49A6C", // Light walnut
  "#B8B5B0", // Light stone
  "#D98A63", // Light terracotta
];

// The discs behind the service icons match ACCENTS, except Product Design:
// there a true mantis yellow, too light for a white icon (or for a thin
// line on Off-white, where the ochre ACCENT stays), so its icon is drawn
// near-black instead (8.5:1).
const DISCS: Partial<Record<number, { disc: string; ink: string }>> = {
  2: { disc: "#E3B21C", ink: PALETTE.nearBlack },
};
const DISC_INK = PALETTE.white;

/** Disc colour behind a service's icon. */
export function discFor(index: number): string {
  return DISCS[index % ACCENTS.length]?.disc ?? accentFor(index);
}

/** Icon colour on that disc. */
export function discInkFor(index: number): string {
  return DISCS[index % ACCENTS.length]?.ink ?? DISC_INK;
}

export function accentFor(index: number): string {
  return ACCENTS[index % ACCENTS.length];
}

export function glowFor(index: number): string {
  return ACCENT_GLOWS[index % ACCENT_GLOWS.length];
}
