// The machines the cables can plug into (the machine section just above
// the footer). Each is a Nano Banana Pro still animated with Seedance 2.0:
// `rest` loops before the cables arrive and, when the machine has one,
// `wake` plays once when they do.
// Prompts and history: docs/machine-prompts.md.
//
// All positions are percentages of the video frame (16:9 unless the
// machine's `frame` says otherwise), measured from
// frame 0 of the rest clip (which is also the poster, so everything lines
// up). Sockets are listed outer end first, matching the cable presets'
// port index.

export type Socket = { x: number; y: number };
export type Zone = {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Cables may cross it at a cost (default: they route around it). */
  soft?: boolean;
};

export type Machine = {
  id: MachineId;
  label: string;
  poster: string;
  rest: string;
  /** Plays once when the cables arrive; loop-only machines have none. */
  wake?: string;
  /** Sampled from the video's backdrop so the frame edges vanish. */
  backdrop: string;
  sockets: { left: Socket[]; right: Socket[] };
  /** True when the render has no sockets of its own and the site draws
   *  small receptacles over the video at the socket positions. */
  drawSockets: boolean;
  /** Size of each socket's opening (width as % of frame width, height as
   *  % of frame height), when the render has real holes the cables can
   *  drop into. Socket points are then the opening centres. */
  opening?: { width: number; height: number };
  /** Machine body regions the cables must route around. */
  hardZones: Zone[];
  /** Frame shape and large-screen placement in the band; defaults to
   *  DEFAULT_FRAME. */
  frame?: Frame;
  /** Fade the frame's top and bottom edges into the band (default true).
   *  Off when the render's backdrop already matches the band exactly and
   *  the machine reaches close to the frame edge. "sides" fades the left
   *  and right edges instead, for a render whose floor glow reaches them. */
  feather?: boolean | "sides";
  /** How the site cables meet the sockets (default "top": they drop into
   *  them from above). "right": the render's own cables leave the frame's
   *  right edge at the socket points, and each site cable comes in from
   *  the right, heading left, and continues into one end to end (no
   *  ferrule), so the two read as one cable. */
  approach?: "top" | "right";
};

/** How the machine's frame sits in the band on large screens. */
export type Frame = {
  /** Width / height of the video. */
  aspect: number;
  /** Frame width, % of the band width. */
  width: number;
  /** Frame left edge, % of the band width (the rest runs off the right). */
  left: number;
  /** Optional cap on the frame width, rem. Past it the frame stops
   *  growing (so the band stops getting taller on wide screens) and keeps
   *  its right edge where the uncapped frame's would be. */
  maxWidth?: number;
};

// A 16:9 frame at 72% of the band, pushed right so the machine sits in
// the bottom right corner and the frame's empty right margin is clipped.
export const DEFAULT_FRAME: Frame = { aspect: 16 / 9, width: 72, left: 41 };

export type MachineId = "pod" | "satellite" | "robot" | "server";

export const MACHINES: Record<MachineId, Machine> = {
  // Direction 1: cryo pod with a floating figure (dark). Boots are part of
  // the render; the cable tips land on the boot caps.
  pod: {
    id: "pod",
    label: "Rebirth Pod",
    poster: "/machine/core-poster.jpg",
    rest: "/machine/core-rest.mp4",
    wake: "/machine/core-wake.mp4",
    backdrop: "#0f1e2a",
    sockets: {
      left: [7.14, 13.13, 19.11, 25.1].map((x) => ({ x, y: 60.2 })),
      right: [91.25, 85.31, 79.32, 73.33].map((x) => ({ x, y: 60.2 })),
    },
    drawSockets: false,
    hardZones: [
      { left: 27, top: 0, width: 46, height: 100 },
      { left: 1, top: 61, width: 27, height: 23 },
      { left: 72, top: 61, width: 27, height: 23 },
    ],
  },
  // Direction 2: satellite rideshare stack in a white cleanroom (light).
  // The render has no deck sockets (the deck top is hidden from this low
  // camera), so receptacles are drawn on the visible gold rim, and the
  // cables drape down the stack's flanks into them.
  satellite: {
    id: "satellite",
    label: "Satellite Stack",
    poster: "/machine/satellite-poster.jpg",
    rest: "/machine/satellite-rest.mp4",
    wake: "/machine/satellite-wake.mp4",
    backdrop: "#dfe0ea",
    sockets: {
      left: [
        { x: 34.38, y: 59.17 },
        { x: 36.72, y: 58.24 },
        { x: 39.06, y: 57.22 },
        { x: 41.41, y: 56.48 },
      ],
      right: [
        { x: 63.54, y: 57.5 },
        { x: 61.2, y: 57.04 },
        { x: 58.85, y: 56.67 },
        { x: 56.51, y: 56.11 },
      ],
    },
    drawSockets: true,
    hardZones: [
      { left: 42.5, top: 0, width: 13, height: 86 }, // central body + top cube
      { left: 31, top: 60, width: 34, height: 26 }, // under the deck
    ],
  },
  // Direction 3: tendon-driven robot with a chrome sphere, light studio.
  // Its fixed collar yoke carries 3 + 3 upward sockets (the arms move in
  // the video, the yoke never does). Socket points are the centres of the
  // dark openings, so cables drop straight down into them.
  robot: {
    id: "robot",
    label: "Tendon Robot",
    poster: "/machine/robot-poster.jpg",
    rest: "/machine/robot-rest.mp4",
    wake: "/machine/robot-wake.mp4",
    backdrop: "#dedde2",
    sockets: {
      left: [
        { x: 35.26, y: 40.93 },
        { x: 38.8, y: 39.17 },
        { x: 42.34, y: 37.59 },
      ],
      right: [
        { x: 63.96, y: 42.13 },
        { x: 60.52, y: 39.91 },
        { x: 57.03, y: 38.06 },
      ],
    },
    drawSockets: false,
    opening: { width: 1.85, height: 1.85 },
    hardZones: [
      { left: 43.5, top: 0, width: 12, height: 36 }, // head and neck
      { left: 32, top: 46, width: 36, height: 54 }, // torso, arms, sphere
    ],
  },
  // Direction 7: glowing green lightbox on pure black (2026-09-27),
  // replacing the Direction 6 acrylic cabinet. The Mantis Studio logo,
  // "Built to outlast time." and "DESIGN STUDIO" are printed on the box;
  // three thin green cables leave its back and run out of the frame's
  // right edge. One seamless 5 s loop (clip hf_20260926_220857, 1112x834,
  // static camera), no wake clip. The floor glow lifts the frame's side
  // edges off pure black (up to 15/255), so the sides are feathered; the
  // sockets sit just inside that fade, where the three render cables
  // cross x = 1000 on frame 0 (green-pixel scan), and the site cables come
  // in from the right over the faded cable ends and join them there.
  // Left is the upper cable; right is the lower two, outer (upper) first.
  server: {
    id: "server",
    label: "Lightbox Server",
    poster: "/machine/server-poster.jpg",
    rest: "/machine/server-rest.mp4",
    backdrop: "#000000",
    sockets: {
      left: [{ x: 89.93, y: 81.12 }],
      right: [
        { x: 89.93, y: 92.69 },
        { x: 89.93, y: 94.6 },
      ],
    },
    drawSockets: false,
    approach: "right",
    hardZones: [
      { left: 34, top: 9, width: 33, height: 80 }, // lightbox and its floor glow
      { left: 64, top: 77, width: 25, height: 23 }, // the render's cables, up to the joins
    ],
    // Smaller and further right (2026-09-27 footer pass; was width 54,
    // left 42, a 40.5vw band): the band is now 30vw tall, the box sits at
    // ~70-83% of the width and the joins land at ~92%, which still leaves
    // room for the site cables to curve in from the right before the edge.
    // Capped at 40rem wide (a 30rem band) so very wide screens don't
    // open dead black between the links and the bottom bar.
    frame: { aspect: 4 / 3, width: 40, left: 56, maxWidth: 40 },
    feather: "sides",
  },
};

/** The machine shown by default. Compare others with ?machine=<id>. */
export const DEFAULT_MACHINE: MachineId = "server";

export function isMachineId(value: string | null): value is MachineId {
  return value !== null && value in MACHINES;
}

/** Fired when the machine changes, so the cable harness re-routes. */
export const REMEASURE_EVENT = "cables:remeasure";
