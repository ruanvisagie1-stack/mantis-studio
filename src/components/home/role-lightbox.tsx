"use client";

import { useEffect, useRef, useState } from "react";
import { quadTransform, type Quad } from "@/lib/perspective";
import { slab } from "@/lib/fonts";

// The home page's Who We Are photo (image-src/home-who-we-are/, exported to
// public/home/who-lightbox-*.jpg): a green lightbox leaning on pillar 108
// in a dark garage. The photo's face is blank below the Mantis Studio logo;
// the lettering is live HTML bent onto it with a CSS matrix3d (the same
// technique as the Toolkit lightbox), so the box can spell any role. It
// starts on the render's own "DESIGN STUDIO" and clicking it steps
// through the roles.

const IMAGE_ASPECT = 5504 / 3072;
/** Face corners, % of the image: edge scan of the lit face against its
 *  black frame on the 5504x3072 original (green channel > 150). */
const FACE: Quad = {
  tl: { x: 46.71, y: 37.17 },
  tr: { x: 53.78, y: 37.34 },
  br: { x: 53.78, y: 86.3 },
  bl: { x: 46.37, y: 86.3 },
};
/** The face's design box: its size in the original's pixels, so the
 *  lettering is always drawn at or above its on-screen size. */
const FACE_WIDTH = 410;
const FACE_HEIGHT = 1509;
/** Where the lettering sits on the face, design px: the render's
 *  "DESIGN STUDIO" block, 40px in from the sides and bottom, 148px caps
 *  on a 187px line pitch, reading bottom to top. Longer roles may run
 *  further up (MAX_LENGTH), stopping short of the logo. */
const INSET = 40;
const THICKNESS = FACE_WIDTH - 2 * INSET;
const MAX_LENGTH = 900;
/** Roboto Slab: cap height 0.711em; the render's 187px pitch over 148px caps. */
const CAP = 0.711;
const PITCH = 0.9;
const MAX_SIZE = 208;
/** Phones: the stage never gets narrower than this (px), cropped around
 *  the box, so its lettering stays legible. */
const MIN_STAGE = 1000;
const FACE_CENTRE = 0.5;

/** The face's centre line, and the left edge of the pillar's "108" plate
 *  (less a small margin), % of the image. */
const FACE_AXIS = (FACE.tl.x + FACE.tr.x) / 2;
const PLATE_LEFT = 54.3;

const STAGE_STYLE = {
  // A size container, so the hint can measure against the stage (cqw).
  containerType: "inline-size" as const,
  width: `max(100%, ${MIN_STAGE}px)`,
  marginLeft: `calc(50% - ${FACE_CENTRE} * max(100%, ${MIN_STAGE}px))`,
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

/**
 * Largest type size (design px) at which a role fits the lettering block:
 * no line longer than MAX_LENGTH, and the lines' caps no thicker than the
 * block, capped at the render's own size.
 *
 * Args:
 *   lines (string[]): The role, one entry per printed line.
 *   measure (function): Width of a line at 1px type.
 *
 * Returns:
 *   number: Font size in design px.
 */
function fitSize(lines: string[], measure: (line: string) => number): number {
  const longest = Math.max(...lines.map(measure));
  const byLength = MAX_LENGTH / longest;
  const byThickness = THICKNESS / (PITCH * (lines.length - 1) + CAP);
  return Math.min(MAX_SIZE, byLength, byThickness);
}

type RoleLightboxProps = {
  /** Every role the box can show, each as its printed lines. */
  roles: string[][];
  /** Index into `roles` currently on the face. */
  current: number;
  /** Bumped per change to replay the light's dip. */
  flicker: number;
  onNext: () => void;
  /** Accessible name for the face button. */
  label: string;
};

export function RoleLightbox({ roles, current, flicker, onNext, label }: RoleLightboxProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string | null>(null);
  const [sizes, setSizes] = useState<number[] | null>(null);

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

  // Size every role once the slab face has loaded, so the swap during the
  // light's dip never has to measure.
  useEffect(() => {
    let cancelled = false;
    const font = `800 100px ${slab.style.fontFamily}`;
    document.fonts.load(font).then(() => {
      if (cancelled) return;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = font;
      const measure = (line: string) => ctx.measureText(line.toUpperCase()).width / 100;
      setSizes(roles.map((lines) => fitSize(lines, measure)));
    });
    return () => {
      cancelled = true;
    };
  }, [roles]);

  const lines = roles[current];
  const size = sizes?.[current] ?? MAX_SIZE;

  return (
    <div className="relative overflow-hidden">
      <div ref={stageRef} className="relative" style={STAGE_STYLE}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/home/who-lightbox-1440.jpg"
          srcSet="/home/who-lightbox-900.jpg 900w, /home/who-lightbox-1440.jpg 1440w, /home/who-lightbox-2560.jpg 2560w"
          sizes={`max(100vw, ${MIN_STAGE}px)`}
          alt="A tall green lightbox leaning against a concrete pillar numbered 108 in a dark, empty garage. The Mantis Studio logo sits at the top of its glowing face."
          loading="lazy"
          decoding="async"
          className="absolute inset-0 block h-full w-full"
        />

        {/* The hint, just above the face with its arrow on the face's
            centre line. In the stage's own units so it follows the box on
            every crop; decorative (the face button carries the name). The
            pill centres on the arrow but slides left when it would reach
            the "108" plate (from 54.3% of the stage), which it does on
            narrow crops where its fixed-size type is wider. */}
        <div
          aria-hidden
          className="pointer-events-none absolute flex w-0 flex-col items-center gap-0.5"
          style={{ left: `${FACE_AXIS}%`, bottom: `${100 - FACE.tl.y + 0.6}%` }}
        >
          <span
            className="whitespace-nowrap rounded-md bg-black/55 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-background backdrop-blur-md sm:text-xs"
            style={{ transform: `translateX(min(0px, calc(${PLATE_LEFT - FACE_AXIS}cqw - 50%)))` }}
          >
            Tap the light
          </span>
          <svg viewBox="0 0 12 12" className="hint-bob h-2.5 w-3 text-background" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 1v9M2 6.5 6 10.5l4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* The face, hidden until both its fit and the lettering's size
            are known, so it never shows unmapped or mis-sized. */}
        <div
          // The fade is a class, not inline opacity: AI-search audits read
          // an inline opacity:0 with text as hidden text (geo audit, 2026-11-27).
          className={`absolute left-0 top-0 origin-top-left transition-opacity duration-500 ${transform && sizes ? "opacity-100" : "opacity-0"} ${slab.className}`}
          style={{
            width: FACE_WIDTH,
            height: FACE_HEIGHT,
            transform: transform ?? undefined,
          }}
        >
          {/* The lettering block, turned to read bottom to top: its first
              line runs up the face's left edge, like the render's. */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="absolute"
            style={{ left: INSET, top: FACE_HEIGHT - INSET - MAX_LENGTH, width: THICKNESS, height: MAX_LENGTH }}
          >
            <p
              className="absolute left-0 top-0 flex origin-top-left flex-col justify-center uppercase text-[#121412]"
              style={{
                width: MAX_LENGTH,
                height: THICKNESS,
                transform: `translateY(${MAX_LENGTH}px) rotate(-90deg)`,
                fontSize: size,
                gap: `${(PITCH - CAP) * size}px`,
              }}
            >
              {lines.map((line) => (
                <span key={line} className="block whitespace-nowrap" style={{ lineHeight: `${CAP * size}px` }}>
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* The light dipping: a black veil over the face, replayed per change. */}
          {flicker > 0 && (
            <div key={flicker} aria-hidden className="lightbox-flicker pointer-events-none absolute inset-0 bg-black" />
          )}

          <button
            type="button"
            onClick={onNext}
            aria-label={label}
            className="absolute inset-0 cursor-pointer outline-none transition-colors duration-300 hover:bg-white/[0.07] focus-visible:outline-[10px] focus-visible:outline-offset-[-30px] focus-visible:outline-white"
          />
        </div>
      </div>
    </div>
  );
}
