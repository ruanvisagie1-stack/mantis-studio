"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { ProcessStep } from "@/lib/content";
import {
  AlignGraphic,
  BuildGraphic,
  DesignGraphic,
  SupportGraphic,
  type ProcessGraphicHandle,
} from "@/components/home/process-graphics";

type HowWeWorkProps = {
  steps: ProcessStep[];
};

const ACTIVE_TITLE_COLOR = "#DADBC8";
const INACTIVE_TITLE_COLOR = "rgba(218,219,200,0.4)";

// Fixed order matching processSteps in content.ts (Align/Design/Build/Support).
const graphicComponents = [AlignGraphic, DesignGraphic, BuildGraphic, SupportGraphic];

export function HowWeWork({ steps }: HowWeWorkProps) {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const graphicWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const graphicRefs = useRef<(ProcessGraphicHandle | null)[]>([]);

  useEffect(() => {
    const stepEls = stepRefs.current.filter((s): s is HTMLDivElement => !!s);
    const dots = dotRefs.current.filter((d): d is HTMLSpanElement => !!d);
    const titles = titleRefs.current.filter((t): t is HTMLHeadingElement => !!t);
    const graphicWraps = graphicWrapRefs.current.filter((w): w is HTMLDivElement => !!w);
    const graphics = graphicRefs.current;
    if (stepEls.length < 2 || dots.length !== stepEls.length || titles.length !== stepEls.length) return;

    // Brilean's own "How We Work" turns out not to use a GSAP pin or scrub at
    // all — each step is a normal, tall block in the document, and whichever
    // one is nearest the middle of the viewport becomes "active". That's
    // also what gives it a slower, more deliberate scroll feel than a
    // compact pinned accordion: each step genuinely occupies a large chunk
    // of real scroll distance rather than a shared 500px slice of one pinned
    // section. Matching that architecture directly here also sidesteps the
    // whole bug class this section fought earlier (pin-refresh corruption,
    // scrub re-firing a callback multiple times) — there's no pin and no
    // scrub left to misbehave, just plain discrete enter/leave triggers.
    //
    // Unlike the rest of this site, this effect isn't gated behind a
    // matchMedia(prefers-reduced-motion) split: with no pin/scroll-jacking
    // left in this mechanism, there's nothing here of the kind reduced
    // motion exists to suppress — just color/opacity transitions and a
    // small, contained icon draw. The transition durations still respect it
    // (near-instant instead of eased) so the *state changes* aren't jarring.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stateDuration = prefersReducedMotion ? 0 : 0.3;

    const setActive = (i: number) => {
      titles.forEach((t, idx) =>
        gsap.to(t, { color: idx === i ? ACTIVE_TITLE_COLOR : INACTIVE_TITLE_COLOR, duration: stateDuration, ease: "none" })
      );
      dots.forEach((d, idx) => gsap.to(d, { opacity: idx === i ? 1 : 0.35, duration: stateDuration, ease: "none" }));
      graphicWraps.forEach((w, idx) => gsap.to(w, { opacity: idx === i ? 1 : 0, duration: stateDuration, ease: "none" }));
      graphics[i]?.play();
    };

    gsap.set(titles, { color: (i: number) => (i === 0 ? ACTIVE_TITLE_COLOR : INACTIVE_TITLE_COLOR) });
    gsap.set(dots, { opacity: (i: number) => (i === 0 ? 1 : 0.35) });
    gsap.set(graphicWraps, { opacity: (i: number) => (i === 0 ? 1 : 0) });
    graphics[0]?.play();

    const triggers = stepEls.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      })
    );

    return () => {
      triggers.forEach((st) => st.kill());
      gsap.set(titles, { clearProps: "color" });
      gsap.set(dots, { clearProps: "opacity" });
      gsap.set(graphicWraps, { clearProps: "opacity" });
    };
  }, [steps.length]);

  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-20">
      <div>
        {steps.map((step, i) => (
          <div
            key={step.title}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className="flex min-h-[50vh] flex-col justify-center gap-4 border-t border-cream/10 py-10 first:border-t-0 first:pt-0 md:min-h-[65vh]"
          >
            <div className="flex items-center gap-4">
              <span
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-sage"
              />
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-sage">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                ref={(el) => {
                  titleRefs.current[i] = el;
                }}
                className="font-display text-3xl uppercase tracking-tight text-cream sm:text-4xl"
              >
                {step.title}
              </h3>
            </div>
            <p className="max-w-lg font-sans text-sm text-cream/70 sm:text-base">{step.description}</p>

            {/* Mobile fallback: the graphic panel is desktop-only (see the
                sticky column below), so give this step its own small,
                always-visible static graphic here instead of nothing. */}
            <div className="mt-2 h-32 w-32 md:hidden">
              {(() => {
                const Graphic = graphicComponents[i];
                return Graphic ? <Graphic autoPlay /> : null;
              })()}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden md:block">
        <div className="sticky top-32 mx-auto flex h-[340px] w-[340px] items-center justify-center">
          {steps.map((step, i) => {
            const Graphic = graphicComponents[i];
            return (
              <div
                key={step.title}
                ref={(el) => {
                  graphicWrapRefs.current[i] = el;
                }}
                className="absolute inset-0"
              >
                {Graphic ? (
                  <Graphic
                    ref={(handle) => {
                      graphicRefs.current[i] = handle;
                    }}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
