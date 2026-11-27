// A router "signal" (use-router-life.ts) ends in a pulse of light that runs
// out of the port, down the router's own tail (router-machine.tsx) and on
// down its page cable to the server (cable-drawing.tsx). The router tells
// the harness through a window event, since the cable is drawn elsewhere.

export const ROUTER_SIGNAL_EVENT = "router:signal";

/** Pulse speed along tail and cable, px per second. */
export const PULSE_SPEED = 650;
/** Length of the bright slug, px. */
export const PULSE_LENGTH = 70;
/** When the pulse leaves the port, after the signal starts (the LED has
 *  flashed and the port glow is up by then), seconds. */
export const PULSE_START_S = 0.35;

export type RouterSignal = {
  router: string;
  /** Seconds from the signal until the pulse reaches the page cable. */
  delay: number;
};
