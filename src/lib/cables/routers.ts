// The router (connector) machines placed on the page. Each is a Nano
// Banana Pro still animated with Seedance 2.0 into a short seamless loop,
// cropped to the machine and colour-matched to the page off-white by
// scripts/prepare_router_video.swift. One page cable starts at each
// router and runs down to the server (see presets.ts `start`).
// Prompts and history: docs/machine-prompts.md ("Router 1" onward).
//
// Positions are percentages of the cropped video frame, measured on its
// frame 0 (static camera, so the port never moves).

export type RouterId = "router-1" | "router-2" | "router-3";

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
};
