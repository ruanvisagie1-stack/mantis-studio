"use client";

import { createContext, Fragment, useContext, useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

type ScrambleInTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
};

// Every page's main heading (h1) uses this; see the text motion rule in
// scroll-reveal-text.tsx.
//
// Word/letter materialize-in entrance — sharplink.com's hero heading effect,
// confirmed live off its DOM: every heading is `.text-reveal > span.word >
// span.letter`, each letter with its own opacity, fading in on scroll-into-
// view (or immediately, if already in view on mount) at a *randomized*
// stagger order rather than strict left-to-right, so the text looks like
// it's assembling itself out of order instead of typing out. GSAP's own
// `stagger: { from: "random" }` gives that randomized order directly, no
// manual shuffle needed (contrast ScrollRevealText's char mode, which does
// need a manual shuffle since its reveal is continuously scroll-scrubbed
// rather than a one-shot stagger).
//
// One-shot, not scrubbed: unlike ScrollRevealText, this plays once via
// ScrollTrigger's `once: true` and doesn't reverse on scroll-up — matching
// how sharplink.com's own hero plays its decode once on load and doesn't
// re-trigger per scroll direction.
// Inside <StillText>, headings render as plain text with no entrance: the
// Web Design page keeps one text effect only, its title's scroll wipe
// (owner, 2026-11-29).
const StillTextContext = createContext(false);

export function StillText({ children }: { children: ReactNode }) {
  return <StillTextContext.Provider value>{children}</StillTextContext.Provider>;
}

export function ScrambleInText({
  text,
  as: Tag = "span",
  className,
}: ScrambleInTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(" ");
  const letterCount = words.reduce((sum, word) => sum + word.length, 0);
  const still = useContext(StillTextContext);

  useEffect(() => {
    const container = containerRef.current;
    const letterEls = letterRefs.current.filter(
      (l): l is HTMLSpanElement => !!l,
    );
    if (!container || letterEls.length !== letterCount) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(letterEls, { opacity: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(letterEls, { opacity: 0 });
      const tween = gsap.to(letterEls, {
        opacity: 1,
        duration: 0.5,
        ease: "power1.out",
        stagger: { each: 0.03, from: "random" },
        scrollTrigger: {
          trigger: container,
          start: "top 90%",
          once: true,
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, [letterCount]);

  // No letter spans when still, so the effect above finds none and bails.
  if (still) return <Tag className={className}>{text}</Tag>;

  let index = 0;

  // JSX (not createElement) so the ref is passed as a prop, which the
  // react-hooks/refs lint rule accepts; same element, same output.
  return (
    <Tag ref={containerRef} className={className}>
      {/* The whole sentence as plain text, for screen readers and search
          crawlers that read the letter spans as "F e w e r" (search report,
          2026-11-27). aria-label is not read on a <p>, so it was dropped. */}
      <span className="sr-only">{text}</span>
      {words.map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {/* See scroll-reveal-text.tsx: adjacent inline-block spans are still
            valid line-break points with no whitespace between them, so this
            wrapper keeps each char-split word atomic. */}
          <span className="inline-block">
            {word.split("").map((letter) => {
              const i = index++;
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  ref={(el) => {
                    letterRefs.current[i] = el;
                  }}
                  className="inline-block"
                >
                  {letter}
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
