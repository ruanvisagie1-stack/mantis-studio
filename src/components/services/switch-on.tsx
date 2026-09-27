"use client";

import { useEffect, useRef, useState } from "react";
import { Power, RotateCcw } from "lucide-react";

// "Switch it on": the Services page's lead-in to the closing CTA. The clip
// (image-src/services-switch-on/, web copies in public/services/) opens on
// a man fitting the head of the green robot mantis; it waits on its first
// frame until the visitor presses the pill, then plays. When the mantis's
// eyes flare (EYES_ON_AT, measured off the clip's own frames) a warm glow
// spreads onto the black page around the frame and the statement fades in
// underneath. At the end the pill offers a replay. With reduced motion the
// press jumps straight to the lit end frame.

const EYES_ON_AT = 4.2; // seconds into the clip
const STATEMENT = "Switched on. Built, tested, signed off.";
// The page's content column (same gutter + max width as every section),
// so the pill and statement line up with the rest of the page while the
// video itself runs edge to edge.
const GUTTER = "px-6 sm:px-10";
const COLUMN = "mx-auto max-w-6xl";
const MEDIA_CLASS = "absolute inset-0 h-full w-full object-cover object-[42%_35%]";

type Phase = "idle" | "running" | "done";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SwitchOn() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [lit, setLit] = useState(false);
  const [stillOnly, setStillOnly] = useState(false);

  // Start fetching the clip only when the section is about a screen away,
  // so the press plays at once without loading it with the page.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const switchOn = () => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) {
      setStillOnly(true);
      setLit(true);
      setPhase("done");
      return;
    }
    setStillOnly(false);
    setLit(false);
    video.currentTime = 0;
    setPhase("running");
    video.play().catch(() => {
      // Playback refused (e.g. data saver): show the lit frame instead.
      setStillOnly(true);
      setLit(true);
      setPhase("done");
    });
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (video && !lit && video.currentTime >= EYES_ON_AT) setLit(true);
  };

  const pillHidden = phase === "running";

  return (
    <figure className="relative">
      <div className="relative">
        {/* Glow from the eyes' position, spilling past the frame into the
            black above and below once they switch on. */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-[46%] top-[28%] aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-[1400ms] ease-out motion-reduce:transition-none"
          style={{
            background: "radial-gradient(circle, rgb(255 250 236 / 0.34) 0%, transparent 62%)",
            filter: "blur(40px)",
            opacity: lit ? 1 : 0,
          }}
        />

        {/* Full bleed. 4:3 on phones (21:9 would be ~160px tall there);
            the clip's own 21:9 from sm, capped at 85svh on very wide
            screens, where object-cover trims a sliver top and bottom while
            keeping the head (object position ~35% down). */}
        <div
          ref={frameRef}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#111] sm:aspect-[2206/946] sm:max-h-[85svh]"
        >
          <video
            ref={videoRef}
            muted
            playsInline
            preload={near ? "auto" : "none"}
            poster="/services/switch-on-poster-1920.jpg"
            onTimeUpdate={onTimeUpdate}
            onEnded={() => setPhase("done")}
            aria-hidden
            className={MEDIA_CLASS}
          >
            <source src="/services/switch-on-1920.mp4" type="video/mp4" media="(min-width: 1024px)" />
            <source src="/services/switch-on-1280.mp4" type="video/mp4" />
          </video>
          {stillOnly && (
            // eslint-disable-next-line @next/next/no-img-element -- plain still, sized by the frame
            <img src="/services/switch-on-lit-1920.jpg" alt="" className={MEDIA_CLASS} />
          )}
          <span className="sr-only">
            A man fits the head of a giant green robot mantis in a workshop. When switched on, its eyes light up bright white.
          </span>

          {/* The pill sits on the page's content column, not the video's
              edge, so it lines up with every section's left edge. */}
          <div className={`pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-6 ${GUTTER}`}>
            <div className={COLUMN}>
              <button
                type="button"
                onClick={switchOn}
                disabled={pillHidden}
                className="pointer-events-auto flex min-h-11 items-center gap-2 rounded-md bg-black/55 px-3.5 font-mono text-xs uppercase tracking-[0.12em] text-background backdrop-blur-md transition-[opacity,background-color] duration-300 hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-0"
              >
                {phase === "done" ? (
                  <RotateCcw aria-hidden className="size-3.5" />
                ) : (
                  <Power aria-hidden className="size-3.5 text-brand" />
                )}
                {phase === "done" ? "Run it again" : "Switch it on"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <figcaption aria-live="polite" className={`relative mt-10 sm:mt-12 ${GUTTER}`}>
        <div className={`${COLUMN} min-h-[2lh]`}>
          {lit && (
            <p className="statement-in max-w-2xl font-sans text-2xl leading-snug text-background sm:text-3xl">
              {STATEMENT}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
