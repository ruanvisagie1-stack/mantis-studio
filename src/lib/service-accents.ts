import { PALETTE } from "@/lib/palette";

// Service colours, shared by every place a primary service is shown
// (Services page layer stack, homepage services stack). Since 2026-10-09
// (user's call) services no longer carry their own accents: everything is
// the two colours of the How We Work icons, brand ink green on Off-white.
// Brand ink is Confianca darkened for thin lines and small text on light
// surfaces (5.9:1 on Off-white).

/** Lines, dots, borders and glows that mark a service. */
export const SERVICE_ACCENT = PALETTE.brandInk;
/** Disc colour behind every service icon. */
export const SERVICE_DISC = PALETTE.offWhite;
/** Icon colour on that disc. */
export const SERVICE_DISC_INK = PALETTE.brandInk;
