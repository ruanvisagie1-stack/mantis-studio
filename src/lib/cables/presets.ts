// Per-page cable setups. Routes are found live against each page's own
// layout (see route.ts), so pages already differ; the preset adds each
// page's character on top: how many cables, where they start, how
// much they wander (noise), how tightly they bundle (desire) and which
// liquids run through them.

export type CableKind = "tube" | "wire";

import { mulberry32 } from "./route";
import type { RouterId } from "./routers";
import { PALETTE } from "@/lib/palette";

export type CableSpec = {
  /** Where the cable starts: a router machine's port (the router must be
   *  on the page, or the cable is skipped), or a point along the top edge
   *  of the page, 0-1 of page width, where it drops in. */
  start: { router: RouterId } | number;
  /** Port it plugs into, counted from each side's outer end (0) inward.
   *  The footer machine (glass pavilion) has three, one per tube leaving its render at
   *  the right edge: left 0 (upper cable), right 0 (middle) and right 1
   *  (lowest). */
  port: { side: "left" | "right"; index: number };
  /** tube = clear tube carrying coloured liquid (ref: acrylic pump
   *  installation); wire = thin black cable (ref: hanging LED sculpture). */
  kind: CableKind;
  /** Liquid colour for tubes; ignored for wires. */
  color?: string;
};

export type CablePreset = {
  seed: number;
  /** Peak cost of the wander field; higher = more searching. */
  noise: number;
  /** <1 pulls later cables onto earlier routes; 1 = every cable alone. */
  desire: number;
  cables: CableSpec[];
  /** Max cables drawn below the sm breakpoint. */
  mobileCables: number;
  /** Draw the other pages' cables rising out of the server's free ports
   *  (default true). Off for a page with no cables at all. */
  outbound?: boolean;
};

// Liquids, from the brand palette: Confianca green (the accent) in
// three strengths (bright, Plenitude, ink; the darker two stay visible on
// the light pages, where bright Confianca is only 2.4:1), Black, Mist and
// Crescimento. Green dominates.
export const LIQUID = {
  brand: PALETTE.brand,
  brandDeep: PALETTE.brandRing,
  brandInk: PALETTE.brandInk,
  black: PALETTE.nearBlack,
  mist: "#DEDED9",
  deep: PALETTE.deep,
};

type Side = "left" | "right";
const tube = (start: CableSpec["start"], side: Side, index: number, color: string): CableSpec => ({
  start,
  port: { side, index },
  kind: "tube",
  color,
});

// Three cables per page, one per server port (2026-09-26), each starting
// at its own router machine on the page. Pages whose routers aren't placed
// yet still drop their cables in from the top edge, ordered left to right
// to match the ports (left, middle, right) so the routes don't cross.
export const CABLE_PRESETS: Record<string, CablePreset> = {
  // Home: one cable, from Router 1 beside What We Do (right column) to
  // the server's right port; nothing is drawn above it. (Router 2 belongs
  // to Services and Router 3 to Who We Are.)
  "/": {
    seed: 11,
    noise: 22,
    desire: 0.75,
    mobileCables: 1,
    cables: [tube({ router: "router-1" }, "right", 0, LIQUID.brand)],
  },
  // Services: one cable, from Router 2 left of the layer stack to the
  // server's left port; nothing is drawn above it.
  "/services": {
    seed: 29,
    noise: 26,
    desire: 0.72,
    mobileCables: 1,
    cables: [tube({ router: "router-2" }, "left", 0, LIQUID.brandDeep)],
  },
  // Who We Are: one cable, from Router 3 beside the bio (right column)
  // to the server's middle port; nothing is drawn above it.
  "/about": {
    seed: 47,
    noise: 30,
    desire: 0.95,
    mobileCables: 1,
    cables: [tube({ router: "router-3" }, "right", 1, LIQUID.brand)],
  },
  // Service pages (2026-11-27): one cable each, from the page's glass
  // router (placed in the title band, a different spot per page) to one
  // server port.
  "/services/web-design-and-development": {
    seed: 71,
    noise: 24,
    desire: 0.8,
    mobileCables: 1,
    cables: [tube({ router: "router-4" }, "right", 0, LIQUID.brand)],
  },
  "/services/product-and-ux-design": {
    seed: 83,
    noise: 26,
    desire: 0.8,
    mobileCables: 1,
    cables: [tube({ router: "router-9" }, "left", 0, LIQUID.brandDeep)],
  },
  "/services/ai-agents-and-automation": {
    seed: 97,
    noise: 28,
    desire: 0.8,
    mobileCables: 1,
    cables: [tube({ router: "router-6" }, "right", 1, LIQUID.brand)],
  },
  "/services/3d-ai-visuals-and-renders": {
    seed: 109,
    noise: 24,
    desire: 0.8,
    mobileCables: 1,
    cables: [tube({ router: "router-7" }, "right", 0, LIQUID.brandDeep)],
  },
  "/services/quality-and-delivery": {
    seed: 127,
    noise: 22,
    desire: 0.8,
    mobileCables: 1,
    cables: [tube({ router: "router-8" }, "left", 0, LIQUID.brand)],
  },
  // Privacy: no cables. The server stays in the footer, unplugged.
  "/privacy-policy": {
    seed: 63,
    noise: 16,
    desire: 0.6,
    mobileCables: 0,
    cables: [],
    outbound: false,
  },
};

/** Liquid travels as slugs with air gaps (like the pumped tubes in the
 *  reference): a seeded long/short/long/short dash pattern per cable.
 *  Shared by the page cable and a router's own tail, so both read as the
 *  same tube. */
export function slugPattern(seed: number, index: number): number[] {
  const rng = mulberry32(seed * 31 + index * 7);
  return [140 + rng() * 260, 18 + rng() * 50, 30 + rng() * 90, 14 + rng() * 40].map(Math.round);
}

export function presetFor(pathname: string): CablePreset | undefined {
  return CABLE_PRESETS[pathname];
}
