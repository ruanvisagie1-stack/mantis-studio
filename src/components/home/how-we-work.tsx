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
} from "@/components/home/process-graphics-3d";

type HowWeWorkProps = {
  steps: ProcessStep[];
};

const ACTIVE_TITLE_COLOR = "#192021";
const INACTIVE_TITLE_COLOR = "rgba(25,32,33,0.4)";

// Fixed order matching processSteps in content.ts (Align/Design/Build/Support).
const graphicComponents = [AlignGraphic, DesignGraphic, BuildGraphic, SupportGraphic];

export function HowWeWork({ steps }: HowWeWorkProps) {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const bodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const graphicRefs = useRef<(ProcessGraphicHandle | null)[]>([]);

  useEffect(() => {
    const stepEls = stepRefs.current.filter((s): s is HTMLDivElement => !!s);
    const dots = dotRefs.current.filter((d): d is HTMLSpanElement => !!d);
    const titles = titleRefs.current.filter((t): t is HTMLHeadingElement => !!t);
    const bodies = bodyRefs.current.filter((b): b is HTMLDivElement => !!b);
    const inners = innerRefs.current.filter((el): el is HTMLDivElement => !!el);
    const graphics = graphicRefs.current;
    if (
      stepEls.length < 2 ||
      dots.length !== stepEls.length ||
      titles.length !== stepEls.length ||
      bodies.length !== stepEls.length ||
      inners.length !== stepEls.length
    ) {
      return;
    }

    // Brilean's real "How We Work" (read straight off its live DOM/CSS, not
    // guessed) is a single centered column, not a text/graphic split: every
    // step sits collapsed to just its title until it's the one nearest the
    // middle of the viewport, then expands in place — `transition: flex
    // 0.8s ease-in-out` on their tab element — to reveal its description
    // and graphic stacked directly below the title. No GSAP pin or scrub
    // drives that expansion, just a class toggle on scroll, so this
    // reproduces it the same way: plain ScrollTrigger onEnter/onEnterBack
    // triggers (nothing pinned or scrubbed left to misbehave) flip the
    // active index, and a GSAP height tween per row does the expand/
    // collapse. The existing body-resize ResizeObserver in smooth-scroll.tsx
    // already calls ScrollTrigger.refresh() whenever this changes the
    // document's height, so later rows' trigger positions stay accurate as
    // earlier ones expand/collapse.
    //
    // Each trigger's dwell window is computed from its OWN row's height, and
    // a collapsed row is only ~80-96px tall (title only) — at that height
    // the window is a thin ~150-200px scroll band, which a single
    // Lenis-smoothed scroll gesture blows straight through, firing several
    // steps in one motion no matter how slow any one tween is. Brilean's own
    // section is ~3600px for 4 steps (~900px/step, close to a full
    // viewport) despite equally compact accordion rows, so the real fix
    // lives in the row wrapper's `min-h` below (generous, fixed dwell space
    // independent of collapsed/expanded height) — not in tween duration.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heightDuration = prefersReducedMotion ? 0 : 1.1;
    const fadeDuration = prefersReducedMotion ? 0 : 0.6;
    const stateDuration = prefersReducedMotion ? 0 : 0.45;

    // Measure each row's natural expanded height once, while everything is
    // still in normal flow — scrollHeight always reflects the true content
    // height even while a row is currently collapsed (scrollHeight measures
    // the content, not the clipped visible area), so this can be
    // recomputed later too without needing to uncollapse anything first.
    let expandedHeights = bodies.map((body) => body.scrollHeight);
    let activeIndex = 0;

    const setActive = (active: number) => {
      activeIndex = active;
      titles.forEach((t, idx) =>
        gsap.to(t, {
          color: idx === active ? ACTIVE_TITLE_COLOR : INACTIVE_TITLE_COLOR,
          duration: stateDuration,
          ease: "power1.inOut",
        })
      );
      dots.forEach((d, idx) =>
        gsap.to(d, { opacity: idx === active ? 1 : 0.35, duration: stateDuration, ease: "power1.inOut" })
      );
      bodies.forEach((body, idx) =>
        gsap.to(body, {
          height: idx === active ? expandedHeights[idx] : 0,
          duration: heightDuration,
          ease: "power3.inOut",
        })
      );
      inners.forEach((el, idx) =>
        gsap.to(el, {
          opacity: idx === active ? 1 : 0,
          duration: fadeDuration,
          ease: "none",
          delay: idx === active ? heightDuration * 0.4 : 0,
        })
      );
      graphics[active]?.play();
    };

    gsap.set(bodies, { height: (i: number) => (i === 0 ? expandedHeights[i] : 0), overflow: "hidden" });
    gsap.set(inners, { opacity: (i: number) => (i === 0 ? 1 : 0) });
    gsap.set(titles, { color: (i: number) => (i === 0 ? ACTIVE_TITLE_COLOR : INACTIVE_TITLE_COLOR) });
    gsap.set(dots, { opacity: (i: number) => (i === 0 ? 1 : 0.35) });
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

    // The graphic panel is now sized fluidly (vw-based) to stay responsive
    // like Brilean's own, rather than jumping between two fixed sizes at a
    // single breakpoint — so a row's natural height can change on resize,
    // not just once at mount. Re-measure and re-apply the active row's
    // height (no animation, just keeping it correct) whenever that happens.
    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        // scrollHeight on a row that already has an explicit inline height
        // (from the last expand/collapse) reports max(that height, natural
        // content height) — it won't shrink to reveal a smaller natural
        // height on its own, so clear to auto first to get a true
        // remeasurement at the new viewport width, then restore in the
        // same frame (no visible flash, since nothing is painted between
        // the two writes).
        gsap.set(bodies, { height: "auto" });
        expandedHeights = bodies.map((body) => body.scrollHeight);
        gsap.set(bodies, { height: (i: number) => (i === activeIndex ? expandedHeights[i] : 0) });
      });
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(resizeRaf);
      triggers.forEach((st) => st.kill());
      gsap.set(bodies, { clearProps: "height,overflow" });
      gsap.set(inners, { clearProps: "opacity" });
      gsap.set(titles, { clearProps: "color" });
      gsap.set(dots, { clearProps: "opacity" });
    };
  }, [steps.length]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col">
      {steps.map((step, i) => {
        const Graphic = graphicComponents[i];
        return (
          <div
            key={step.title}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className="flex min-h-[42vh] flex-col items-center justify-center border-t border-foreground/10 py-8 first:border-t-0 md:min-h-[70vh]"
          >
            <div className="flex items-center justify-center gap-4">
              <span
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal"
              />
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                ref={(el) => {
                  titleRefs.current[i] = el;
                }}
                className="font-display font-semibold text-3xl uppercase tracking-tight text-foreground sm:text-4xl"
              >
                {step.title}
              </h3>
            </div>

            <div
              ref={(el) => {
                bodyRefs.current[i] = el;
              }}
              className="overflow-hidden"
            >
              <div
                ref={(el) => {
                  innerRefs.current[i] = el;
                }}
                className="flex flex-col items-center gap-6 pt-6 text-center"
              >
                <p className="max-w-md font-sans text-sm text-foreground/70 sm:text-base">{step.description}</p>
                <div className="aspect-square w-[clamp(6.5rem,34vw,12.5rem)]">
                  {Graphic ? (
                    <Graphic
                      ref={(handle) => {
                        graphicRefs.current[i] = handle;
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
