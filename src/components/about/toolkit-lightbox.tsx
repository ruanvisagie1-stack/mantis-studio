"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { quadTransform, type Quad } from "@/lib/perspective";
import { FACE_HEIGHT, FACE_WIDTH, SCREENS, ToolkitScreen } from "@/components/about/toolkit-screens";

// The Toolkit & Roles section as a clickable lightbox: a Nano Banana Pro
// still of a warm off-white lightbox cube in a dark hall with a blank
// front face (image-src/toolkit/, exported to public/about/toolkit-*.jpg).
// Live HTML screens (toolkit-screens.tsx) are bent onto that face with a
// CSS matrix3d, so the text stays real, sharp and editable. Clicking the
// face (or pressing Enter/Space, or the arrow keys) cycles Start -> Tools
// -> Workflow -> Positioning; each change dips the face's light like a
// stuttering tube and swaps the screen while it's dark.
//
// Flashing (WCAG 2.3.1): one dip per change, and changes are ignored
// while one is running, so at most ~2 per second. Reduced motion swaps
// instantly with no dip.

const IMAGE_ASPECT = 5504 / 3072;
/** Front face corners, % of the image: edge scan of the render (lit face
 *  vs its dark frame, threshold 170/255 on the 5504x3072 original). */
const FACE: Quad = {
  tl: { x: 43.14, y: 18.79 },
  tr: { x: 76.63, y: 9.99 },
  br: { x: 76.63, y: 88.94 },
  bl: { x: 43.14, y: 80.4 },
};
/** Stage never narrower than this (px), so the face stays ~355px wide and
 *  its text readable on phones; the crop then centres on the face. */
const MIN_STAGE = 1060;
/** Horizontal centre of the face, share of the stage width. */
const FACE_CENTRE = 0.599;
const SWAP_MS = 190;
const FLICKER_MS = 480;
const ARROW_STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const STAGE_STYLE = {
  width: `max(100%, ${MIN_STAGE}px)`,
  // Centre the face in a narrow viewport, but never past the image's right edge.
  marginLeft: `max(calc(50% - ${FACE_CENTRE} * max(100%, ${MIN_STAGE}px)), calc(100% - max(100%, ${MIN_STAGE}px)))`,
  aspectRatio: IMAGE_ASPECT,
};

function faceTransform(stage: HTMLElement): string {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const px = ({ x, y }: { x: number; y: number }) => ({ x: (x / 100) * w, y: (y / 100) * h });
  return quadTransform(FACE_WIDTH, FACE_HEIGHT, {
    tl: px(FACE.tl),
    tr: px(FACE.tr),
    br: px(FACE.br),
    bl: px(FACE.bl),
  });
}

export function ToolkitLightbox() {
  const stageRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);
  const [transform, setTransform] = useState<string | null>(null);
  const [screen, setScreen] = useState(0);
  const [flicker, setFlicker] = useState(0);

  // Re-fit the face whenever the stage changes size.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => setTransform(faceTransform(stage));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const go = (step: number) => {
    if (busy.current) return;
    const target = (screen + step + SCREENS.length) % SCREENS.length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScreen(target);
      return;
    }
    busy.current = true;
    setFlicker((n) => n + 1);
    timers.current = [
      window.setTimeout(() => setScreen(target), SWAP_MS),
      window.setTimeout(() => {
        busy.current = false;
      }, FLICKER_MS),
    ];
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = ARROW_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    go(step);
  };

  const next = SCREENS[(screen + 1) % SCREENS.length];

  return (
    <div className="relative overflow-hidden">
      <div ref={stageRef} className="relative" style={STAGE_STYLE}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/toolkit-1440.jpg"
          srcSet="/about/toolkit-900.jpg 900w, /about/toolkit-1440.jpg 1440w, /about/toolkit-2560.jpg 2560w"
          sizes={`max(100vw, ${MIN_STAGE}px)`}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 block h-full w-full"
        />

        {/* The face: a flat design-size box bent onto the photo. Hidden
            until measured, so it never shows unmapped. */}
        <div
          // Fade as a class, not inline opacity: AI-search audits read an
          // inline opacity:0 with text as hidden text (geo audit, 2026-11-27).
          className={`group absolute left-0 top-0 origin-top-left transition-opacity duration-500 ${transform ? "opacity-100" : "opacity-0"}`}
          style={{ width: FACE_WIDTH, height: FACE_HEIGHT, transform: transform ?? undefined }}
        >
          {/* Dark ink, like print on the backlit fabric. */}
          <div aria-live="polite" aria-atomic="true" className="absolute inset-0 text-near-black">
            <ToolkitScreen index={screen} />
          </div>

          {/* The light dipping: a black veil over the face, replayed per change. */}
          {flicker > 0 && (
            <div key={flicker} aria-hidden className="lightbox-flicker pointer-events-none absolute inset-0 bg-black" />
          )}

          <button
            type="button"
            onClick={() => go(1)}
            onKeyDown={onKeyDown}
            aria-label={`Toolkit screen ${screen + 1} of ${SCREENS.length}: ${SCREENS[screen]}. Show ${next}.`}
            className="absolute inset-0 cursor-pointer outline-none focus-visible:outline-[6px] focus-visible:outline-offset-[-22px] focus-visible:outline-brand"
          />
        </div>
      </div>
    </div>
  );
}
