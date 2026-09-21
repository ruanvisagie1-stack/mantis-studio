"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "@/lib/gsap";

// Same brand accent pair as the flat process-graphics.tsx these replace.
export const ACCENT = "#376C77";
export const ACCENT_DARK = "#192021";

// Wireframe/line-art direction (replacing the earlier glossy-PBR pass):
// every icon is now an isometric line drawing, unlit, drawn with two inks
// only. LINE_COLOR carries all structural edges — it's the same ink as the
// page's own --foreground (ACCENT_DARK), not white, because this site's
// background is light, unlike the dark reference these icons take their
// visual language from. ACCENT (teal) is reserved for one annotation mark
// per icon (a dotted guide/orbit line, or a small dot cluster) and never
// used on a structural edge, so it reads as a consistent "system" layer
// rather than per-icon decoration.
export const LINE_COLOR = ACCENT_DARK;
export const LINE_OPACITY = 0.85;

// True isometric (not a perspective approximation of one): equal distance
// on all three axes puts the camera at the classic ~35.264deg elevation,
// so vertical edges stay vertical and both horizontal axes recede at equal
// angles. Paired with an orthographic Canvas (no foreshortening) rather
// than the earlier perspective cameras, which is what actually made the
// glossy-era icons read as "product renders" instead of technical
// drawings.
export const ISO_CAMERA_POSITION: [number, number, number] = [3, 3, 3];

// Every icon's structural geometry is edges-only — build once from a box
// and reuse across identical-sized parts (e.g. Align's five plates share
// one instance) rather than each file re-deriving the same two-line
// pattern.
export function boxEdgesGeometry(width: number, height: number, depth: number): THREE.EdgesGeometry {
  return new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, depth));
}

// <Canvas> needs a real browser to create a WebGL context, so it can only
// mount once we're definitely on the client. A useState+useEffect gate is
// the common way to express that, but it calls setState from inside an
// effect body, which this project's lint config (react-hooks'
// set-state-in-effect rule) treats as an error. useSyncExternalStore is the
// mechanism React itself provides for exactly this "false during SSR and
// hydration, true after mount" value: it renders getServerSnapshot() on the
// server and during hydration (so the two match and nothing warns), then
// re-checks getSnapshot() right after and schedules the flip to true on its
// own — no manual setState anywhere in this component's own code.
const noopSubscribe = () => () => {};
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Drives each icon's scroll-linked rotation without ever re-rendering React:
// a ScrollTrigger scoped to the icon's own DOM container writes progress
// (0 at the container's own entrance, 1 as it exits) into a plain ref, which
// the owning Scene reads once per frame inside useFrame. Skipped entirely
// under reduced motion, matching how process-graphics.tsx zeroes its own
// tween durations in that case rather than removing the reveal itself.
export function useScrollRotationProgress(containerRef: React.RefObject<HTMLDivElement | null>) {
  const progressRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [containerRef]);

  return progressRef;
}

// A light pointer-follow tilt while the pointer is over the icon's own
// container — the "interactive" half of the request, independent of scroll.
// Values settle back to 0 on pointer leave; disabled under reduced motion.
export function usePointerTilt(containerRef: React.RefObject<HTMLDivElement | null>) {
  const tiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const handleMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tiltRef.current = { x, y };
    };
    const handleLeave = () => {
      tiltRef.current = { x: 0, y: 0 };
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef]);

  return tiltRef;
}

// @react-three/fiber mounts <Canvas> children through its own, separate
// React renderer root, which does not commit in lockstep with the DOM tree's
// own commit phase. how-we-work.tsx calls the exposed play() handle
// synchronously from its own mount effect (to reveal step 0 immediately) —
// by that point the Canvas subtree's effects have not necessarily run yet,
// so a naive ref handoff loses that first call outright. This queues a
// play() request that arrives before the scene is ready, and fires it the
// moment the scene registers, instead of silently dropping it.
export function useDeferredPlay() {
  const innerHandle = useRef<(() => void) | null>(null);
  const pending = useRef(false);

  const requestPlay = () => {
    if (innerHandle.current) {
      innerHandle.current();
    } else {
      pending.current = true;
    }
  };

  const registerReady = (play: () => void) => {
    innerHandle.current = play;
    if (pending.current) {
      pending.current = false;
      play();
    }
  };

  return { requestPlay, registerReady };
}

const SCROLL_ROTATION_RANGE = Math.PI * 0.5;
const POINTER_TILT_RANGE = 0.35;
const TILT_LERP = 0.08;

// Shared per-frame application of scroll + pointer motion onto a group,
// layered on top of whatever the entrance/idle GSAP timeline is already
// driving on that same group's scale (rotation and scale are independent
// Object3D properties, so the two never fight over the same channel).
export function applyInteractiveTilt(
  group: THREE.Group,
  scrollProgress: number,
  pointerTilt: { x: number; y: number },
  baseRotationY: number
) {
  const targetY = baseRotationY + (scrollProgress - 0.5) * SCROLL_ROTATION_RANGE + pointerTilt.x * POINTER_TILT_RANGE;
  const targetX = -pointerTilt.y * POINTER_TILT_RANGE;
  group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, TILT_LERP);
  group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, TILT_LERP);
}
