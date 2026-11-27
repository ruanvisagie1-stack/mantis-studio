"use client";

import { useEffect, type RefObject } from "react";
import type { Router } from "@/lib/cables/routers";
import { PULSE_SPEED, PULSE_START_S, ROUTER_SIGNAL_EVENT, type RouterSignal } from "@/lib/cables/pulse";

// Coded life for a still router (no video loop): the glass tilts toward the
// pointer, pivoting on its port so the plugged-in cable never moves, and a
// "signal" (three LED flashes, a green glow at the port and a pulse of
// light down the cable; CSS in globals.css, timing in lib/cables/pulse.ts)
// fires when the router first comes into view, on hover and on tap. Everything is driven through CSS variables and a data attribute
// on the frame, so pointer moves never re-render React.

/** Max tilt either way, degrees: enough to read as glass, not a card flip. */
const MAX_TILT = 7;
/** How long [data-signal] stays on: the longest signal animation. */
const SIGNAL_MS = 1500;
/** Share of the router that must be on screen for its first signal. */
const FIRST_SIGNAL_THRESHOLD = 0.6;

export function useRouterLife(ref: RefObject<HTMLElement | null>, router: Router) {
  const enabled = Boolean(router.led);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    // The pulse runs down the tail (port to the cable source below it),
    // then the page cable takes it on.
    const sendPulse = () => {
      const source = document.querySelector(`[data-cable-source="${router.id}"]`);
      const frame = el.getBoundingClientRect();
      const portY = frame.top + (frame.height * router.port.y) / 100;
      const tail = source ? Math.max(0, source.getBoundingClientRect().top - portY) : 0;
      el.style.setProperty("--tail-len", `${tail.toFixed(0)}px`);
      el.style.setProperty("--tail-dur", `${(tail / PULSE_SPEED).toFixed(2)}s`);
      const detail: RouterSignal = { router: router.id, delay: PULSE_START_S + tail / PULSE_SPEED };
      window.dispatchEvent(new CustomEvent(ROUTER_SIGNAL_EVENT, { detail }));
    };
    const signal = () => {
      sendPulse();
      // Restart the CSS animations even if a signal is still running.
      el.removeAttribute("data-signal");
      void el.offsetWidth;
      el.setAttribute("data-signal", "");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => el.removeAttribute("data-signal"), SIGNAL_MS);
    };
    const tilt = (x: number, y: number) => {
      el.style.setProperty("--tilt-x", `${(-y * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(x * MAX_TILT).toFixed(2)}deg`);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    };
    const leave = () => tilt(0, 0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        signal();
        observer.disconnect();
      },
      { threshold: FIRST_SIGNAL_THRESHOLD },
    );
    observer.observe(el);

    // Tilt only follows a real mouse; touch gets the tap signal alone.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      el.addEventListener("pointerenter", signal);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }
    el.addEventListener("click", signal);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      el.removeEventListener("pointerenter", signal);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", signal);
    };
  }, [ref, enabled, router]);
}
