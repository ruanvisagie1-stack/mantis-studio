"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { GalleryItem } from "@/components/services/render-gallery";

// The 3D page's work as a full-width film stage, after the owner's third
// reference (cineflowcarousel.framer.website, studied live 2026-11-29): the
// active piece fills the stage and settles from a slight zoom when it
// changes (a hard cut, no fade, as there); its title and a small mono row
// sit over it; under them a centred strip of small numbered thumbnails that
// wraps forever, the active one in the middle slot and taller. A click on
// another thumb slides the strip to it; a click on the active one opens the
// piece full size (render-lightbox.tsx). Swipe or the arrow keys step too.
// Our own build. The magnifying grid it replaces is in render-wall.tsx.

const LABEL = "font-sans text-sm tracking-[-0.01em]";
/** Thumbs shown each side of the active one; the rest wait out of sight. */
const SIDE = 3;
const SWIPE_PX = 40;

const pad = (n: number) => String(n).padStart(2, "0");
const still = (item: GalleryItem) => (item.base ? `${item.base}-900.jpg` : (item.video?.poster ?? ""));
/** Where `i` sits from the active one, -n/2..n/2, so the strip wraps. */
const offset = (i: number, active: number, n: number) => {
  const d = (((i - active) % n) + n) % n;
  return d > n / 2 ? d - n : d;
};

function Backdrop({ item, settle }: { item: GalleryItem; settle: boolean }) {
  const motion = settle ? "motion-safe:animate-[stage-settle_1.1s_cubic-bezier(0.16,1,0.3,1)_both]" : "";
  const cls = `absolute inset-0 size-full object-cover ${motion}`;
  if (item.video) {
    return <video src={item.video.src} poster={item.video.poster} autoPlay muted loop playsInline aria-hidden className={cls} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${item.base}-1600.jpg`}
      srcSet={`${item.base}-900.jpg 900w, ${item.base}-1600.jpg 1600w, ${item.base}-2560.jpg 2560w`}
      sizes="100vw"
      alt=""
      className={cls}
    />
  );
}

type RenderStageProps = {
  items: GalleryItem[];
  onOpen: (index: number) => void;
};

export function RenderStage({ items, onOpen }: RenderStageProps) {
  // `prev` stays underneath while the new piece loads and settles on top.
  const [{ active, prev }, setStage] = useState<{ active: number; prev: number | null }>({ active: 0, prev: null });
  const swipe = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  const item = items[active];

  // A clip plays only while the stage is on screen and not paused (UI/UX
  // audit, 2026-11-29: it looped off screen, and moving video over 5s needs
  // a pause control, WCAG 2.2.2).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    root.current?.querySelectorAll("video").forEach((video) => {
      if (visible && !paused) video.play().catch(() => {});
      else video.pause();
    });
  }, [visible, paused, active]);

  const go = (i: number) => {
    const next = ((i % n) + n) % n;
    if (next !== active) setStage({ active: next, prev: active });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swipe.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected work"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        swipe.current = null;
      }}
      // Thumb sizes: 96x64 (active 122 tall) on phones, 150x100 (190) from sm, as the reference.
      className="relative flex h-[38rem] touch-pan-y select-none flex-col justify-end overflow-hidden bg-moss pb-28 text-white [--h:64px] [--ah:122px] [--w:96px] sm:h-[46rem] sm:pb-36 sm:[--ah:190px] sm:[--h:100px] sm:[--w:150px] lg:h-[min(52rem,92svh)]"
    >
      {prev !== null && items[prev] && <Backdrop key={`p${prev}`} item={items[prev]} settle={false} />}
      <Backdrop key={`a${active}`} item={item} settle />
      {/* Keeps the white type readable on light renders (sky, sea, white
          walls): dark under the title, mono row and strip, clear at the top
          so the piece still reads (owner, 2026-11-29: the tools line washed out). */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.82),rgb(0_0_0/0.7)_30%,rgb(0_0_0/0.4)_55%,transparent_80%),linear-gradient(to_right,rgb(0_0_0/0.35),transparent_55%)]"
      />

      {item.video && (
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className={`${LABEL} absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-black/45 px-4 py-2.5 text-white backdrop-blur-md transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-8 sm:top-8`}
        >
          {paused ? "Play" : "Pause"}
        </button>
      )}

      <div className="relative flex flex-col gap-5 px-gutter" aria-live="polite">
        <h3 className="max-w-[14ch] [text-shadow:0_2px_16px_rgb(0_0_0/0.45)] font-display text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl">
          {item.title}
        </h3>
        <div className={`${LABEL} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]`}>
          <span>
            {pad(active + 1)} / {pad(n)} · {item.kind}
          </span>
          <span>{item.made.tools.join(" · ")}</span>
        </div>
      </div>

      {/* The strip: every thumb is placed from the centre by its offset, so it wraps. */}
      <ul className="relative mt-4 h-[var(--h)]">
        {items.map((piece, i) => {
          const d = offset(i, active, n);
          const on = d === 0;
          // Fewer pieces than the strip holds (a filter): keep the seam out of sight.
          const shown = Math.abs(d) <= Math.min(SIDE, Math.floor((n - 1) / 2));
          // A thumb crossing the seam jumps to the other end instead of flying across.
          const wraps = prev !== null && Math.abs(d - offset(i, prev, n)) > n / 2;
          return (
            <li
              key={piece.title}
              className={`absolute left-1/2 top-0 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
                wraps ? "" : "transition-[transform,opacity] duration-500"
              }`}
              style={
                {
                  transform: `translateX(calc((var(--w) + 4px) * ${d} - var(--w) / 2))`,
                  opacity: shown ? 1 : 0,
                  zIndex: on ? 2 : 1,
                } as CSSProperties
              }
              aria-hidden={shown ? undefined : true}
            >
              <button
                type="button"
                tabIndex={shown ? 0 : -1}
                aria-current={on ? "true" : undefined}
                aria-label={on ? `Open ${piece.title} full size` : `Show ${piece.title}`}
                onClick={() => (on ? onOpen(i) : go(i))}
                className={`group relative block w-[var(--w)] cursor-pointer overflow-hidden rounded-[6px] outline-none transition-[height,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${
                  on ? "h-[var(--ah)] cursor-zoom-in" : "h-[var(--h)] hover:-translate-y-1"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={still(piece)} alt="" loading="lazy" draggable={false} className="size-full object-cover" />
                <span className="absolute bottom-1.5 left-2 font-mono text-xs text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.6)]">
                  {pad(i + 1)}
                </span>
                {on && (
                  <span className="absolute inset-x-0 bottom-0 bg-black/55 py-1.5 text-center font-sans text-sm tracking-[-0.01em] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    View
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
