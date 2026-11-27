// The router (connector) machines placed on the page. Each is a Nano
// Banana Pro still animated with Seedance 2.0 into a short seamless loop,
// cropped to the machine and colour-matched to the page off-white by
// scripts/prepare_router_video.swift. One page cable starts at each
// router and runs down to the server (see presets.ts `start`).
// Prompts and history: docs/machine-prompts.md ("Router 1" onward).
//
// Positions are percentages of the cropped video frame, measured on its
// frame 0 (static camera, so the port never moves).

export type RouterId =
  "router-1" | "router-2" | "router-3" | "router-4" | "router-6" | "router-7" | "router-8" | "router-9";

/** Viewport top (px) a sticky router rides at: the service cards' pin
 *  height (services-stack.tsx), so the router sits level with them. */
export const ROUTER_STICKY_TOP = 110;

export type Router = {
  id: RouterId;
  label: string;
  /** Frame 0 of the clip, or the whole machine when it has no clip. */
  poster: string;
  /** Seamless loop; a router without one shows its still. */
  video?: string;
  /** Width / height of the cropped video. */
  aspect: number;
  /** Centre of the port's dark opening. */
  port: { x: number; y: number };
  /** Opening size: width as % of frame width, height as % of frame height. */
  opening: { width: number; height: number };
  /** The green status LED above the port (glass stills): a coded light
   *  that blinks over it, and the stills tilt and signal (router-machine). */
  led?: { x: number; y: number };
};

export const ROUTERS: Record<RouterId, Router> = {
  // Router 1: the gutted copier tower with the white mantis head on top
  // (clip hf_20260926_064733, "signal relay"). Cropped from the 1112x834
  // clip to 460x790 at (316, 24); the port hole measured by dark-pixel scan
  // on frame 0: centre (238.9, 636.1), 34 px across.
  "router-1": {
    id: "router-1",
    label: "Mantis Copier",
    poster: "/router/router-1-poster.jpg",
    video: "/router/router-1.mp4",
    aspect: 460 / 790,
    port: { x: 51.93, y: 80.52 },
    opening: { width: 7.39, height: 4.3 },
  },
  // Router 2 (Services): the three clear heads on the wall (docs
  // "Router 3: Three-faced head", renamed connector 2 by the user). Its
  // clip (hf_20260926_074034) pushes the camera in after ~1.6 s and plugs
  // a black cable into the port, so only its clean start is used: frames
  // 0-29 (one green "thought" sweeping through the heads, camera locked),
  // with frames 30-35 crossfaded into 0-5 so the seam is invisible, played
  // at 15 fps (a calm 2 s loop). Wall gradient flattened to #F7F1ED with a
  // quadratic fit on frame 0, cropped at (110, 0) to 900x834, encoded by
  // scripts/encode_frames.swift. Port hole on frame 0: centre (456.25,
  // 698.75) in the crop, 35 px across.
  "router-2": {
    id: "router-2",
    label: "Three-Faced Head",
    poster: "/router/router-2-poster.jpg",
    video: "/router/router-2.mp4",
    aspect: 900 / 834,
    port: { x: 50.69, y: 83.78 },
    opening: { width: 3.89, height: 4.2 },
  },
  // Router 3 (Who We Are): the cyborg and nature lungs on a white plinth
  // (docs "Router 2: Two lungs on a plinth", renamed connector 3 by the
  // user; clip hf_20260926_070532, "breath"). Only the lungs move; the
  // plinth and port are locked (frame drift under 1.3/255 there). Cropped
  // from the 1112x834 clip to 620x834 at (250, 0), wide enough that the
  // edge feather never touches the plinth. Port hole on frame 0: centre
  // (306, 676), 35 px across.
  "router-3": {
    id: "router-3",
    label: "Breathing Lungs",
    poster: "/router/router-3-poster.jpg",
    video: "/router/router-3.mp4",
    aspect: 620 / 834,
    port: { x: 49.35, y: 81.06 },
    opening: { width: 5.65, height: 4.2 },
  },
  // Routers 4-9 (service pages, 2026-11-27): the glass series, stills only
  // (docs "Router 4" onward; Router 5 was dropped). Wall graded to Mist
  // (#DEDED9, the title band they sit on), cropped by hand and the port
  // measured by scripts/prepare_router_still.py; the crop box and the port
  // in source px are noted on each.
  // Router 4 (Web Design): lavender glass drop. Crop (150,150)-(1700,2250).
  "router-4": {
    id: "router-4",
    label: "Glass Drop",
    poster: "/router/router-4-poster.jpg",
    aspect: 1550 / 2100,
    port: { x: 29.42, y: 84.43 },
    opening: { width: 6.19, height: 6.0 },
    led: { x: 36.44, y: 81.38 },
  },
  // Router 6 (AI Agents): glass head with a green core. Crop (30,420)-(1600,2400).
  "router-6": {
    id: "router-6",
    label: "Glass Head",
    poster: "/router/router-6-poster.jpg",
    aspect: 1570 / 1980,
    port: { x: 68.76, y: 68.41 },
    opening: { width: 4.78, height: 3.99 },
    led: { x: 68.39, y: 64.01 },
  },
  // Router 7 (3D): lying glass drop with lenses. Crop (250,500)-(1792,1950).
  "router-7": {
    id: "router-7",
    label: "Lying Drop",
    poster: "/router/router-7-poster.jpg",
    aspect: 1542 / 1450,
    port: { x: 18.48, y: 78.69 },
    opening: { width: 4.02, height: 3.86 },
    led: { x: 16.28, y: 72.64 },
  },
  // Router 8 (Quality): molten glass face. Crop (150,200)-(1700,2250).
  "router-8": {
    id: "router-8",
    label: "Molten Face",
    poster: "/router/router-8-poster.jpg",
    aspect: 1550 / 2050,
    port: { x: 74.55, y: 85.78 },
    opening: { width: 4.06, height: 4.83 },
    led: { x: 61.39, y: 71.72 },
  },
  // Router 9 (Product & UX): clear pod with a specimen lens. Crop (30,60)-(1700,2380).
  "router-9": {
    id: "router-9",
    label: "Specimen Pod",
    poster: "/router/router-9-poster.jpg",
    aspect: 1670 / 2320,
    port: { x: 61.8, y: 84.87 },
    opening: { width: 6.35, height: 5.0 },
    led: { x: 60.28, y: 80.2 },
  },
};
