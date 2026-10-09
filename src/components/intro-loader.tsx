"use client";

import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { INTRO_SEEN_KEY } from "@/lib/intro-loader";

// Stills flashed in order on the first visit of a session, after the
// onoera.com loader: small square frames on pure black, each shown for a
// beat. Web exports come from loader-src/ via
// scripts/prepare_loader_images.py. Slot 04 (prosthetic fist) is still to
// be generated; add "/loader/04-fist.webp" here once it exists.
const FRAMES = [
  "/loader/01-cell.webp",
  "/loader/02-mantis-face.webp",
  "/loader/03-butterfly.webp",
  "/loader/05-head.webp",
  "/loader/06-heart.webp",
  "/loader/07-bottle.webp",
];

// Reason: at 280 ms the look-alike glass frames (head, heart) blurred
// together and visitors only registered about four of the six stills.
const FRAME_MS = 400;
const LAST_FRAME_HOLD_MS = 300;
const FADE_MS = 600;
// Reason: never hold the site hostage to a slow network; start the
// sequence after this long even if some stills haven't decoded yet.
const PRELOAD_TIMEOUT_MS = 2500;

type Phase = "loading" | "playing" | "leaving" | "done";

function decodeFrame(src: string): Promise<void> {
  const image = new Image();
  image.src = src;
  return image.decode().catch(() => undefined);
}

export function IntroLoader() {
  const lenis = useLenis();
  const [phase, setPhase] = useState<Phase>("loading");
  const [frame, setFrame] = useState(0);
  const [skipped, setSkipped] = useState(false);

  // Decide once on mount: skip (the gate script already hid the overlay)
  // or preload every still and then start the sequence.
  useEffect(() => {
    let cancelled = false;
    const skip = document.documentElement.dataset.intro === "skip";
    const ready = skip
      ? Promise.resolve()
      : Promise.race([
          Promise.all(FRAMES.map(decodeFrame)),
          new Promise((resolve) => setTimeout(resolve, PRELOAD_TIMEOUT_MS)),
        ]);

    ready.then(() => {
      if (cancelled) return;
      setSkipped(skip);
      setPhase(skip ? "done" : "playing");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Step through the stills, hold the last one briefly, then fade out.
  useEffect(() => {
    if (phase !== "playing") return;
    const isLast = frame === FRAMES.length - 1;
    const timer = setTimeout(
      () => (isLast ? setPhase("leaving") : setFrame(frame + 1)),
      isLast ? FRAME_MS + LAST_FRAME_HOLD_MS : FRAME_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, frame]);

  useEffect(() => {
    if (phase !== "leaving") return;
    // Tells page CSS the overlay is going (e.g. the home hero statement
    // waits for this, or for "skip", before playing its entrance).
    document.documentElement.dataset.intro = "done";
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Storage blocked: the intro just plays again on the next load.
    }
    const timer = setTimeout(() => setPhase("done"), FADE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  // Hold smooth scroll while the overlay covers the page.
  // Reason: on the skip path the first render is still "loading", so
  // Lenis may already have been stopped before `skipped` turns true. It
  // must be restarted then too, or wheel scrolling stays blocked.
  useEffect(() => {
    if (!lenis) return;
    if (!skipped && (phase === "loading" || phase === "playing")) lenis.stop();
    else lenis.start();
  }, [lenis, phase, skipped]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="intro-loader fixed inset-0 z-[100] grid place-items-center bg-void transition-opacity ease-out"
      style={{
        opacity: phase === "leaving" ? 0 : 1,
        transitionDuration: `${FADE_MS}ms`,
        pointerEvents: phase === "leaving" ? "none" : "auto",
      }}
    >
      <div className="relative size-[clamp(7.5rem,14vw,11.25rem)]">
        {FRAMES.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            className="absolute inset-0 size-full object-contain"
            style={{ visibility: index === frame ? "visible" : "hidden" }}
          />
        ))}
      </div>
    </div>
  );
}
