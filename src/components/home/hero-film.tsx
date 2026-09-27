"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// The "Specimen" hero film (see docs/hero-film-prompts.md). Muted, looping,
// decorative. Files come from scripts/compress_web_video.swift.
const FILM = {
  landscape: "/hero/hero-16x9.mp4",
  portrait: "/hero/hero-9x16.mp4",
  posterLandscape: "/hero/hero-poster-16x9.jpg",
  posterPortrait: "/hero/hero-poster-9x16.jpg",
} as const;

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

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
        <img src={FILM.posterLandscape} alt="" className="absolute inset-0 size-full object-cover" />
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
        <source media="(orientation: portrait)" src={FILM.portrait} type="video/mp4" />
        <source src={FILM.landscape} type="video/mp4" />
      </video>
      {/* Reason: WCAG 2.2.2, moving content that loops for more than five
          seconds needs a way to pause it. */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPaused ? "Play background film" : "Pause background film"}
        aria-pressed={isPaused}
        className="absolute bottom-5 right-5 z-10 flex size-11 items-center justify-center rounded-[10px] border border-foreground/10 bg-background/40 text-foreground backdrop-blur-[30px] transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring motion-reduce:hidden"
      >
        {isPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
      </button>
    </div>
  );
}
