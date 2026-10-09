"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

// Shared plumbing for the interactive "Also Available" field graphics
// (inspection-field.tsx, phase-line.tsx, clause-lines.tsx). Each graphic
// sits under pointer-events-none inside its card, so the card itself is
// listened to: the whole card steers the graphic, and on touch a tap does
// what a pointer move does.

export type FieldPointer = { type: "move" | "down" | "leave"; x: number; y: number };

/** Calls `onPointer` with positions in the svg's viewBox units, clamped to
 *  the view, for pointer moves, presses and leaving the card. */
export function useCardPointer(svgRef: RefObject<SVGSVGElement | null>, onPointer: (p: FieldPointer) => void) {
  const handler = useRef(onPointer);
  useEffect(() => {
    handler.current = onPointer;
  });

  useEffect(() => {
    const svg = svgRef.current;
    const card = svg?.closest("li");
    if (!svg || !card) return;

    const toView = (e: PointerEvent, type: FieldPointer["type"]): FieldPointer => {
      const view = svg.viewBox.baseVal;
      const box = svg.getBoundingClientRect();
      const x = ((e.clientX - box.left) / box.width) * view.width;
      const y = ((e.clientY - box.top) / box.height) * view.height;
      return {
        type,
        x: Math.min(view.width, Math.max(0, x)),
        y: Math.min(view.height, Math.max(0, y)),
      };
    };
    const onMove = (e: PointerEvent) => handler.current(toView(e, "move"));
    const onDown = (e: PointerEvent) => handler.current(toView(e, "down"));
    // Reason: touch screens fire pointerleave right after every tap ends,
    // which would undo the tap at once. On touch the tapped state holds
    // until the next tap instead.
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") handler.current(toView(e, "leave"));
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [svgRef]);
}

/** A rAF loop that only runs while something is moving. `step` gets the
 *  frame time in seconds and returns true while it still needs frames;
 *  `wake` restarts the loop after it has settled. */
export function useSettleLoop(step: (dt: number) => boolean) {
  const stepRef = useRef(step);
  const raf = useRef(0);
  useEffect(() => {
    stepRef.current = step;
  });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return useCallback(() => {
    if (raf.current) return;
    let last = 0;
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      raf.current = stepRef.current(dt) ? requestAnimationFrame(frame) : 0;
    };
    raf.current = requestAnimationFrame(frame);
  }, []);
}

/** Eases `from` toward `to` by `k` of the gap (1 = snap). */
export const approach = (from: number, to: number, k: number) => from + (to - from) * k;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const fmt = (n: number) => n.toFixed(2);

/** Rounds geometry used in the first render. Reason: the server and the
 *  browser can differ in the last digit of Math.cos / Math.hypot, which
 *  React reports as a hydration mismatch. */
export const round = (n: number) => Math.round(n * 1000) / 1000;
