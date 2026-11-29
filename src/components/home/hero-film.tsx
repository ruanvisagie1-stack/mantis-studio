"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

// The "Specimen" hero film (see docs/hero-film-prompts.md). Muted, looping,
// decorative. Files come from scripts/compress_web_video.swift.
const FILM = {
  landscape: "/hero/hero-16x9.mp4",
  portrait: "/hero/hero-9x16.mp4",
  posterLandscape: "/hero/hero-poster-16x9.jpg",
  posterPortrait: "/hero/hero-poster-9x16.jpg",
} as const;

// The notch cut into the hero card's bottom-left corner (owner, 2026-11-29,
// after saapro.ae; Moss since the owner dropped black and Sand there):
// the hero's contact links plus the film's Pause button, so the controls
// sit together and the bottom-right corner is free for the menu button.
export const NOTCH_LINK =
  "flex size-11 items-center justify-center rounded-[12px] text-cream transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";
// The two concave corners where the notch meets the card's edge.
const NOTCH_CORNER =
  "absolute size-5 bg-[radial-gradient(circle_at_100%_0,transparent_19.5px,var(--moss)_20px)]";

export function HeroFilm({ notchLinks }: { notchLinks: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  // The film's 4 to 8 MB only start once the page has loaded, so on a
  // phone the poster, headline and intro stills get the connection first
  // (search report, owner's pick 2026-11-27). Reduced motion never sees
  // the film, so it is never fetched.
  const [canLoad, setCanLoad] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setCanLoad(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  // Sources added after mount need load() before the browser picks one.
  useEffect(() => {
    if (!canLoad) return;
    const video = videoRef.current;
    if (!video) return;
    video.load();
    video.play().catch(() => {
      // Autoplay refused (e.g. data saver): the poster stays up.
    });
  }, [canLoad]);

  function handleToggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  }

  return (
    <div className="absolute inset-0">
      {/* Reason: the poster sits under the video so there is a frame while
          it loads, and it is all reduced-motion visitors see. A <picture>
          gives portrait screens their own crop, which next/image can't. */}
      <picture>
        <source media="(orientation: portrait)" srcSet={FILM.posterPortrait} />
        <img
          src={FILM.posterLandscape}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </picture>
      <video
        ref={videoRef}
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
      >
        {canLoad && (
          <>
            <source
              media="(orientation: portrait)"
              src={FILM.portrait}
              type="video/mp4"
            />
            <source src={FILM.landscape} type="video/mp4" />
          </>
        )}
      </video>
      <div className="absolute bottom-0 left-0 z-10 flex gap-1 rounded-tr-[20px] bg-moss pb-1 pr-3 pt-3">
        <span aria-hidden className={`${NOTCH_CORNER} bottom-full left-0`} />
        <span aria-hidden className={`${NOTCH_CORNER} bottom-0 left-full`} />
        {notchLinks}
        {/* Reason: WCAG 2.2.2, moving content that loops for more than five
            seconds needs a way to pause it. */}
        <button
          type="button"
          onClick={handleToggle}
          aria-label={
            isPaused ? "Play background film" : "Pause background film"
          }
          aria-pressed={isPaused}
          className={`${NOTCH_LINK} cursor-pointer motion-reduce:hidden`}
        >
          {isPaused ? (
            <Play className="size-4" aria-hidden />
          ) : (
            <Pause className="size-4" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
