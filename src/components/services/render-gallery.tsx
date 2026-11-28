"use client";

import { useEffect, useRef, useState, type Dispatch, type PointerEvent, type SetStateAction } from "react";

const keyOf = (item: GalleryItem) => item.base ?? item.video?.src ?? item.alt;

export type GalleryItem = {
  /** Image path without the size suffix: `${base}-900/1600/2560.jpg`.
   *  Leave out for a video card. */
  base?: string;
  /** A muted loop instead of a still; it plays while its card is in front. */
  video?: { src: string; poster: string };
  /** "contain" shows the whole frame (a portrait clip) on the card's black. */
  fit?: "cover" | "contain";
  alt: string;
  /** Name and one-line description in the details panel (render-showcase.tsx). */
  title: string;
  description: string;
  /** How it was made, in the owner's words (2026-11-28), and the tools as chips. */
  made: { how: string; tools: string[] };
  /** Short label under the stack, e.g. "Interior render". */
  kind: string;
  /** object-position for the crop, when the subject is off centre. */
  focus?: string;
};

// The 3D page's client work as a card stack, after the owner's reference
// cardfallpro.framer.website (measured live, 2026-11-27): each card behind
// the front one is 6% smaller and 16px higher, so their top edges peek out
// above it. A click, tap, swipe or the Next button drops the front card
// down out of the stack and the rest move forward; the dropped card
// rejoins at the back. Video cards play like the reference's: the front
// one plays from the start, muted and looping, while the stack is on
// screen; the rest wait on their poster. Landscape cards (the reference's are portrait)
// because the renders are wide. No client names anywhere (owner's rule).

const VISIBLE_BEHIND = 4;
const STEP_SCALE = 0.06;
const STEP_PX = 16;
const FALL_MS = 650;
const SWIPE_PX = 40;

const srcSet = (base: string) => `${base}-900.jpg 900w, ${base}-1600.jpg 1600w, ${base}-2560.jpg 2560w`;

function cardStyle(depth: number, falling: boolean) {
  if (falling) {
    // Accelerates like a drop and fades late, so the fall reads.
    return {
      transform: "translateY(115%) rotate(-4deg)",
      opacity: 0,
      zIndex: 100,
      transition: `transform ${FALL_MS}ms cubic-bezier(0.55, 0, 0.8, 0.3), opacity ${FALL_MS}ms cubic-bezier(0.7, 0, 1, 0.5)`,
    };
  }
  const d = Math.min(depth, VISIBLE_BEHIND);
  return {
    transform: `translateY(${-d * STEP_PX}px) scale(${1 - d * STEP_SCALE})`,
    opacity: depth > VISIBLE_BEHIND ? 0 : 1,
    zIndex: 50 - depth,
  };
}

type RenderGalleryProps = {
  items: GalleryItem[];
  /** The front card, owned by RenderShowcase so its details panel and list follow the stack. */
  active: number;
  setActive: Dispatch<SetStateAction<number>>;
};

export function RenderGallery({ items, active, setActive }: RenderGalleryProps) {
  const count = items.length;
  const [falling, setFalling] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const videos = useRef(new Map<number, HTMLVideoElement>());
  const [inView, setInView] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Only play while the stack is on screen.
  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The front card's clip plays from the start; every other clip pauses.
  // Reduced motion: no autoplay, the poster stays.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    videos.current.forEach((video, index) => {
      if (index === active && inView && !still) {
        if (video.paused) {
          video.currentTime = 0;
          video.play().catch(() => {
            // Autoplay refused (e.g. data saver): the poster stays up.
          });
        }
      } else {
        video.pause();
      }
    });
  }, [active, inView]);

  const next = () => {
    clearTimeout(timer.current);
    setFalling(active);
    setActive((a) => (a + 1) % count);
    timer.current = setTimeout(() => setFalling(null), FALL_MS);
  };
  const previous = () => {
    clearTimeout(timer.current);
    setFalling(null);
    setActive((a) => (a - 1 + count) % count);
  };

  // One handler for click, tap and swipe: a short press is a click (next);
  // a drag left or up goes forward, right or down goes back.
  const onPointerUp = (event: PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) return next();
    if (dx > SWIPE_PX || dy > SWIPE_PX) previous();
    else next();
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Selected work" className="min-w-0">
      {/* Top padding leaves room for the cards peeking out above. */}
      <div
        ref={stackRef}
        className="relative cursor-pointer select-none touch-pan-y"
        style={{ paddingTop: VISIBLE_BEHIND * STEP_PX }}
        onPointerDown={(event) => (pointerStart.current = { x: event.clientX, y: event.clientY })}
        onPointerUp={onPointerUp}
      >
        {/* Sizer: the front card's box; the cards stack on top of it. */}
        <div aria-hidden className="aspect-[4/3] sm:aspect-video" />
        {items.map((item, i) => {
          const depth = (i - active + count) % count;
          const isFalling = i === falling;
          return (
            <div
              key={keyOf(item)}
              aria-hidden={depth !== 0}
              className="absolute inset-x-0 bottom-0 aspect-[4/3] origin-top overflow-hidden rounded-2xl bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:aspect-video"
              style={cardStyle(depth, isFalling)}
            >
              <CardMedia
                item={item}
                depth={depth}
                videoRef={(video) => {
                  if (video) videos.current.set(i, video);
                  else videos.current.delete(i);
                }}
              />
            </div>
          );
        })}
      </div>

      {/* The number, title and type now live in RenderShowcase's panel. */}
      <div className="mt-6 flex justify-end">
        <span className="flex shrink-0 gap-2">
          <StackButton label="Previous image" onClick={previous}>←</StackButton>
          <StackButton label="Next image" onClick={next}>→</StackButton>
        </span>
      </div>
    </div>
  );
}

function CardMedia({
  item,
  depth,
  videoRef,
}: {
  item: GalleryItem;
  depth: number;
  videoRef: (video: HTMLVideoElement | null) => void;
}) {
  const className = `pointer-events-none size-full ${item.fit === "contain" ? "object-contain" : "object-cover"}`;
  const style = item.focus ? { objectPosition: item.focus } : undefined;
  if (item.video) {
    return (
      <video
        ref={videoRef}
        src={item.video.src}
        poster={item.video.poster}
        aria-label={item.alt}
        muted
        loop
        playsInline
        // The front two load ahead; the rest only fetch their poster.
        preload={depth <= 1 ? "auto" : "none"}
        style={style}
        className={className}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${item.base}-1600.jpg`}
      srcSet={srcSet(item.base ?? "")}
      sizes="(min-width: 896px) 896px, 100vw"
      alt={item.alt}
      // The front few load first; the rest as the stack turns.
      loading={depth <= VISIBLE_BEHIND ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      style={style}
      className={className}
    />
  );
}

function StackButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 cursor-pointer items-center justify-center rounded-md bg-background/10 text-base text-background transition-colors hover:bg-background/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {children}
    </button>
  );
}
