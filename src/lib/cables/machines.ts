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
  /** With approach "right": the angle (degrees) at which the render's
   *  cables rise toward the right at the sockets, so each site cable
   *  arrives along that line and carries straight on into one. */
  joinAngle?: number;
  /** With approach "right": an ellipse (centre and radii, % of the frame)
   *  shaded to the band's black, hiding the render's cable ends past the
   *  joins so they don't run on beside the site cables. */
  tailShade?: { x: number; y: number; rx: number; ry: number };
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
  /** Frame width below lg, % of the band (default 100), left-aligned, so
   *  a lane opens on its right for cables that join from the right. */
  narrowWidth?: number;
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
  // Direction 8: glass-block pavilion (2026-10-03), replacing the
  // Direction 7 green lightbox (its files are in image-src/footer-server/).
  // A walk-in cube of glass blocks with pressed plants, lit from inside,
  // in a dark concrete hall; three clear green tubes leave the front
  // face's lower right corner and run out of the frame's right edge.
  // Clip hf_20260930_074148 (1112x834, 5 s, static camera) brightens
  // from cool white to warm green, so it is not a seamless loop: the site
  // plays it forward then backward (10 s, scripts/boomerang_loop.swift),
  // and the light rises and falls. Poster = frame 0. No wake clip.
  // The concrete floor reaches the frame's side edges (up to 50/255), so
  // the sides are feathered.
  // Joins (2026-10-03 review): where the three render tubes cross x = 900
  // on frame 0 (green-pixel scan), just past the bottom of their S-bend,
  // where they are still apart and rising ~16 degrees toward the right.
  // Each site cable comes down from the upper right along that line and
  // carries straight on into its tube; past the joins the tubes are shaded
  // out (tailShade), so they don't run on beside the site cables. (The
  // first pass joined at x = 980, ~70px from the screen edge: the cables
  // ran off screen to get there and the tube ends doubled up.)
  // Left is the upper tube; right is the lower two, outer (upper) first.
  server: {
    id: "server",
    label: "Glass Pavilion",
    poster: "/machine/pavilion-poster.jpg",
    rest: "/machine/pavilion-rest.mp4",
    backdrop: "#000000",
    sockets: {
      left: [{ x: 80.94, y: 86.39 }],
      right: [
        { x: 80.94, y: 89.33 },
        { x: 80.94, y: 91.97 },
      ],
    },
    drawSockets: false,
    approach: "right",
    joinAngle: 16,
    tailShade: { x: 100, y: 90, rx: 17, ry: 22 },
    hardZones: [
      { left: 9, top: 4, width: 75, height: 76 }, // the cube and its plinth
      { left: 52, top: 76, width: 28, height: 20 }, // the render's tubes, up to the joins
      // Bend room above the joins: the cables come down past the frame's
      // right edge and sweep in, instead of dropping right beside the
      // joins and turning in a tight elbow.
      { left: 82, top: 30, width: 18, height: 50 },
      // The floor under and left of the cube, so no cable reaches the
      // joins by running in underneath it and hooking back (tablet loop).
      { left: 0, top: 80, width: 80, height: 20 },
    ],
    // The cube fills ~74% of the frame. The footer content ends at 54vw
    // (site-footer.tsx), so the cube spans ~58-86vw and the joins land at
    // ~85vw, leaving a lane right of the cube for the cables to come down
    // and turn in. Capped at 40rem wide so very wide screens don't open
    // dead black under the links.
    // Below lg the frame is 88% wide (was full width): with no lane right
    // of it, cables had to loop under the cube to reach the joins.
    frame: {
      aspect: 4 / 3,
      width: 38,
      left: 54,
      maxWidth: 40,
      narrowWidth: 88,
    },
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
