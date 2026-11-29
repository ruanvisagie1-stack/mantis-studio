"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// The hero's exit (owner, 2026-11-29; after saapro.ae, which grows its own
// logo circles): the mantis head grows from the screen centre, in Moss,
// until it covers the screen, so the hero hands over to the Moss statement
// band below. Scrubbed to the hero's scroll (hero.tsx makes the section
// taller and its card sticky). Reduced motion: no wipe at all.
//
// Grows from the head's most solid spot (measured on the SVG: 63.4% across,
// 51.8% down, a solid circle 15% of the head's width in radius), so the
// head's gaps and eye never open a window at full size.
const ORIGIN = { x: 0.634, y: 0.518 };
const SOLID_RADIUS = 0.15;
const START = "30vmin";

export function HeroWipe() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const head = ref.current;
    const section = head?.closest("section");
    if (!head || !section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The scale at which the solid circle reaches the screen's corners.
      const cover = () => (Math.hypot(innerWidth, innerHeight) / (2 * SOLID_RADIUS * head.offsetWidth)) * 1.05;
      const tween = gsap.fromTo(
        head,
        { scale: 0 },
        {
          scale: cover,
          ease: "power2.in",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute z-20 aspect-[2219.6/2202.6] bg-moss [mask:url(/brand/mantis-head.svg)_center/contain_no-repeat] motion-reduce:hidden"
      style={{
        width: START,
        left: `calc(50% - ${START} * ${ORIGIN.x})`,
        top: `calc(50% - ${START} * ${ORIGIN.y} * 2202.6 / 2219.6)`,
        transformOrigin: `${ORIGIN.x * 100}% ${ORIGIN.y * 100}%`,
        transform: "scale(0)",
      }}
    />
  );
}
