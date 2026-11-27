"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrambleInText } from "@/components/scramble-in-text";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { RoleLightbox } from "@/components/home/role-lightbox";
import { positioningTags } from "@/lib/content";
import { closingSectionClass, sectionKickerDarkClass } from "@/lib/kicker";

// Who We Are, the home page's closing section, set on the garage photo
// with the green lightbox (role-lightbox.tsx). The box starts on the
// render's own "DESIGN STUDIO"; clicking it steps through the six roles
// (then back), and each role tag on the right is a button that puts its
// role straight onto the box, lit green while it's showing.
//
// Placement (from xl, where the photo is wide enough to carry text): the
// quote on the dark wall left of the pillar and the roles on the dark
// curtain to its right, both clear of the lit floor (white text holds
// 15:1 or more there, measured on the photo); the story link bottom right
// in the same dark pill as Who We Are's "View the full portfolio". Below
// xl the photo shows on its own, cropped around the box, with the text
// under it on black.
//
// Flashing (WCAG 2.3.1): one dip per change and changes are ignored while
// one runs (at most ~2 a second). Reduced motion swaps without the dip.

const DEFAULT_ROLE = "Design Studio";
const ROLES = [DEFAULT_ROLE, ...positioningTags].map((role) => role.split(" "));
const SWAP_MS = 190;
const FLICKER_MS = 480;

const QUOTE =
  "“Product design, web builds, agentic experiences, and 3D renders: one person, every discipline the work actually needs.”";

const TAG =
  "tap-target relative rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const TAG_IDLE = "border-background/25 text-background/75 hover:border-background/60 hover:text-background";
const TAG_ON = "border-brand bg-brand/15 text-brand";

export function AboutTeaser() {
  const [current, setCurrent] = useState(0);
  const [flicker, setFlicker] = useState(0);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const show = (target: number) => {
    if (busy.current || target === current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(target);
      return;
    }
    busy.current = true;
    setFlicker((n) => n + 1);
    timers.current = [
      window.setTimeout(() => setCurrent(target), SWAP_MS),
      window.setTimeout(() => {
        busy.current = false;
      }, FLICKER_MS),
    ];
  };

  const next = (current + 1) % ROLES.length;
  const faceLabel = `The lightbox reads ${ROLES[current].join(" ")}. Show ${ROLES[next].join(" ")}.`;

  return (
    <section className={`${closingSectionClass} relative`}>
      <RoleLightbox roles={ROLES} current={current} flicker={flicker} onNext={() => show(next)} label={faceLabel} />

      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-gutter py-16 xl:static xl:max-w-none xl:p-0">
        {/* The quote, on the dark wall left of the pillar. */}
        <div className="flex flex-col items-start gap-8 xl:absolute xl:left-[7%] xl:top-[14%] xl:w-[30%]">
          <ScrambleInText as="h2" text="Who We Are" className={sectionKickerDarkClass} />
          <ScrollRevealText
            as="blockquote"
            text={QUOTE}
            className="font-sans text-2xl leading-snug text-background sm:text-3xl xl:text-[clamp(1.5rem,2.1vw,2.25rem)]"
          />
        </div>

        {/* The roles, on the dark curtain right of the pillar. */}
        <div className="flex flex-col items-start gap-4 xl:absolute xl:left-[65%] xl:top-[18%] xl:w-[29%]">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-background/60">
            Or pick a role
          </p>
          {/* gap-y-5 keeps the pills' 44px tap areas (tap-target) from overlapping. */}
          <div className="flex flex-wrap gap-x-3 gap-y-5">
            {positioningTags.map((tag, i) => {
              const on = current === i + 1;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={on}
                  onClick={() => show(on ? 0 : i + 1)}
                  className={`${TAG} ${on ? TAG_ON : TAG_IDLE}`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <Link
          href="/about"
          // Reason: from xl it sits on the lit floor, so it takes the dark
          // blurred pill; below xl it's on plain black.
          className="tap-target relative w-fit font-mono text-xs uppercase tracking-[0.15em] text-background transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand xl:absolute xl:bottom-[6%] xl:right-[6%] xl:rounded-md xl:bg-black/55 xl:px-3 xl:py-1.5 xl:backdrop-blur-md xl:hover:bg-black/75"
        >
          Read the full story &rarr;
        </Link>
      </div>
    </section>
  );
}
