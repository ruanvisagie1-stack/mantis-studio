"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { customizedCard, secondaryServices } from "@/lib/content";
import { StackShape } from "@/components/services/stack-shapes";

// After saapro.ae's "How it works" (owner, 2026-11-29; replaces the two
// centred paragraphs under the services stack, backed up in
// backup/home-scope-stack-loader-2026-11-29/): a Moss band held on screen
// while the page scrolls, a huge title and short lead top left, a tile in
// the middle whose shape changes with each step, and a dotted line the
// numbered steps ride along, sliding from right to left with the scroll,
// alternately above and below the line.
//
// From lg only, with motion allowed. Below that, or with reduced motion,
// the same steps sit in a plain list.

const STEPS = [
  { title: "One service or all six", text: "Pick only what the project needs, run in whatever order gets it shipped." },
  ...secondaryServices.map((service) => ({ title: service.title, text: service.description })),
];
/** Shapes (stack-shapes.tsx) the tile cycles through, one per step. */
const TILE_SHAPES = [1, 2, 6, 3];
const LEAD = `${customizedCard.closingStatement.split(":")[0]}. Also available, from 14 years of QA/QC across mining, energy and fabrication.`;
/** Seconds the track takes to catch up with the scroll. */
const SMOOTH = 0.6;

function Step({ index, title, text }: { index: number; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="font-display text-3xl leading-[1.05] tracking-[-0.03em] text-sprout-500 lg:text-[clamp(1.75rem,2.3vw,2.25rem)]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-sprout lg:text-[clamp(1.75rem,2.3vw,2.25rem)]">
          {title}
        </h3>
        <p className="max-w-sm font-sans text-base leading-[1.4] text-sprout-700">{text}</p>
      </div>
    </div>
  );
}

export function ScopeTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: SMOOTH,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))),
        },
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="scope-title" className="relative bg-moss text-sprout motion-safe:lg:h-[340svh]">
      <div className="flex flex-col gap-14 px-gutter py-24 sm:py-32 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh motion-safe:lg:overflow-hidden motion-safe:lg:py-0">
        <div className="flex flex-col gap-10 motion-safe:lg:grid motion-safe:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] motion-safe:lg:items-start motion-safe:lg:pt-24">
          <div className="flex flex-col gap-6">
            <h2
              id="scope-title"
              className="font-display text-[3.5rem] font-normal leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-[clamp(5rem,8.4vw,8.5rem)]"
            >
              Scoped
              <br />
              to fit
            </h2>
            <p className="max-w-md font-sans text-base leading-[1.4] text-sprout-700 sm:text-lg">{LEAD}</p>
          </div>
          {/* The tile: its shape follows the step on the line. */}
          <div aria-hidden className="grid size-36 place-items-center rounded-[20px] bg-sprout/[0.06] lg:size-44">
            <StackShape key={active} index={TILE_SHAPES[active]} tone="text-brand" className="scope-shape size-20 lg:size-24" />
          </div>
        </div>

        {/* Phones, tablets and reduced motion: the steps in a list. */}
        <ol className="grid gap-8 border-t border-dotted border-sprout/30 pt-8 sm:grid-cols-2 motion-safe:lg:hidden">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Step index={i} {...step} />
            </li>
          ))}
        </ol>

        {/* lg with motion: the dotted line and the steps slide right to left. */}
        <div ref={trackRef} aria-hidden className="absolute left-0 top-[66%] hidden w-max pl-[55vw] pr-[18vw] motion-safe:lg:block">
          <div className="scope-dots absolute inset-x-0 top-0 h-2 -translate-y-1/2" />
          <div className="flex">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative w-[34rem] shrink-0">
                <div className={`absolute left-0 w-full ${i % 2 ? "bottom-10" : "top-10"}`}>
                  <Step index={i} {...step} />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* The moving copy is aria-hidden; this is what assistive tech reads. */}
        <ol className="sr-only hidden motion-safe:lg:block">
          {STEPS.map((step) => (
            <li key={step.title}>
              {step.title}: {step.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
