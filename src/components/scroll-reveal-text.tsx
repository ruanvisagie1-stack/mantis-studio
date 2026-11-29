"use client";

import { Fragment, useEffect, useRef, type ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollRevealTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Opacity each unit starts at before it's scrolled into brightness. */
  dimOpacity?: number;
  /** Split into whole words (default) or individual characters for a finer-grained reveal. */
  granularity?: "word" | "char";
  /**
   * Reveal units in scroll order (default) or a shuffled order, so brightness
   * scrambles across the text instead of sweeping strictly left-to-right —
   * sharplink.com's paragraph effect, confirmed live: sampling character
   * opacity mid-scroll on their site returns out-of-sequence values
   * (0.70, 0, 0, 0.84, 0.91, 0.77...) rather than a monotonic ramp.
   */
  scramble?: boolean;
};

// Text motion rule, the one direction for the whole site (owner's pick,
// 2026-11-29: "Headings + one key line"):
//   1. Headings assemble in, letter by letter, once, as they scroll into
//      view (ScrambleInText): every page's h1 and every visible section
//      heading (h2, including the boxed section labels used as h2). The home
//      hero keeps its own intro rise; small item labels stay static.
//   2. Exactly one key line per page gets this scroll reveal: the home
//      Approach statement, the first sentence of the Who We Are bio, the
//      first sentence of each service page intro, each case study's
//      subtitle. Legal and utility pages (privacy, 404) have none.
//   3. Everything else is static inside its section's fade-up (Reveal).
//
// Word-by-word scroll-scrubbed reveal. Restored 2026-09-27
// at the user's request after a scroll-started typewriter (after
// typewritertext.framer.website) briefly replaced it; the user preferred
// this reveal. One change on restore: start/end are clamp()ed to the
// page's scroll range, so text near the page end (the home contact
// heading) still reaches full brightness when the page can't scroll far
// enough, the problem that led to the typewriter experiment.
//
// Default look (user's pick, 2026-09-27): letter by letter in a shuffled
// order (granularity "char" + scramble), sharplink.com's paragraph
// effect, on all five blocks. It was the Who We Are bio's look before the
// typewriter; the word sweep described below is still available with
// granularity="word" scramble={false}.
//
// Matches brilean.com's own homepage paragraph ("We partner with
// founders and companies...") and the reference
// https://text-reveal-scroll.framer.ai/ in its "Words" mode, both
// confirmed live rather than guessed: every word starts dim and brightens
// to full opacity as the text's own natural scroll position crosses a
// fixed band in the viewport — continuously tied to scroll position via
// ScrollTrigger's `scrub`, not a one-shot timed animation. Nothing is
// pinned; the block scrolls normally while each word's opacity tracks how
// far it's moved through that band, with each word's own transition
// overlapping the next for a soft gradient wave rather than a hard
// one-word-at-a-time cutoff (matches the multiple-simultaneous-partial-
// brightness look measured on brilean.com's live page).
//
// Brilean's own dim state, read directly off `getComputedStyle` on its
// live `.gsap_split_word` spans (confirming they build this with GSAP
// SplitText, the same library this project already uses elsewhere): the
// unrevealed opacity is exactly 0.3, same color as revealed, no color
// swap — and `transitionDuration: 0s` on the word itself, meaning GSAP's
// own scrub interpolation is the only smoothing, with no separate CSS
// transition layered on top. `scrub: true` here (not a numeric eased
// value) matches that zero-lag behavior exactly.
//
// Word gaps: a real space character living as its own text node *between*
// two word spans, not inside either one. The first version put a trailing
// space right before a span's closing tag, which the browser collapsed —
// the same rule that trims trailing whitespace at a line's end applies
// right at the edge of an inline-block box — so the words rendered jammed
// together with no visible gap until this was caught live and fixed once
// (with `margin-right`, which fixed the visual gap but broke the DOM's own
// text content: a plain-text extraction pass on the built page showed
// literal "Fewerhands,fewerhandoffs…", with the visual-only spacing
// invisible to it). A space *between* two sibling inline-block boxes,
// rather than trailing inside one, isn't subject to that collapsing rule
// at all, so this version fixes the visual gap and keeps the real text
// content — and therefore copy/paste and plain-text/SEO extraction —
// correctly spaced, with no margin hack needed.
//
// Opacity only, no color swap: this runs on both dark sections (foreground
// text) and the sage CTA section (near-black text), and a plain opacity
// dip on top of the element's own inherited color adapts to either
// automatically instead of needing a hardcoded "dim" color per context.
//
// Accessibility: the container also carries the original `text` as
// `aria-label`, with every word span `aria-hidden="true"` — belt and
// suspenders on top of the real spaces above: it makes screen readers
// announce one clean sentence instead of many small individually-focused
// spans, the same problem the old TypewriterHeading solved differently
// (its own text started empty mid-type, not fragmented like this).
// prefers-reduced-motion renders full opacity immediately either way.
export function ScrollRevealText({
  text,
  as: Tag = "p",
  className,
  dimOpacity = 0.3,
  granularity = "char",
  scramble = true,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const unitRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(" ");
  // Each word stays grouped so a real space (not a margin hack, see below)
  // still lands between words when splitting further into characters —
  // consecutive char spans within a word have no space between them, so
  // the browser's line-breaking never wraps mid-word.
  const unitsPerWord = words.map((word) =>
    granularity === "char" ? word.split("") : [word],
  );
  const unitCount = unitsPerWord.reduce((sum, units) => sum + units.length, 0);

  useEffect(() => {
    const container = containerRef.current;
    const unitEls = unitRefs.current.filter((u): u is HTMLSpanElement => !!u);
    if (!container || unitEls.length !== unitCount) return;

    // Reveal rank per unit: identity order by default (left-to-right sweep),
    // or a Fisher-Yates shuffle when `scramble` is on. The per-unit reveal
    // formula below already normalizes against unit count (see the original
    // word-mode comment math), so swapping in a shuffled rank is the only
    // change needed to scramble the reveal order rather than sweep it.
    const order = unitEls.map((_, i) => i);
    if (scramble) {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(unitEls, { opacity: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(unitEls, { opacity: dimOpacity });

      const count = unitEls.length;
      const reveal = (progress: number) => {
        unitEls.forEach((unit, i) => {
          const unitProgress = gsap.utils.clamp(0, 1, progress * count - order[i] * 0.6);
          gsap.set(unit, { opacity: gsap.utils.interpolate(dimOpacity, 1, unitProgress) });
        });
      };

      // A key line already on the first screen (a service intro, a case
      // study subtitle) has no scroll to scrub against and would sit dim, so
      // it plays the same reveal once over time instead.
      const top = container.getBoundingClientRect().top + window.scrollY;
      if (top < window.innerHeight * 0.8) {
        const proxy = { progress: 0 };
        const tween = gsap.to(proxy, {
          progress: 1,
          duration: 1.6,
          delay: 0.3,
          ease: "power1.out",
          onUpdate: () => reveal(proxy.progress),
        });
        return () => tween.kill();
      }

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "clamp(top 80%)",
        end: "clamp(top 35%)",
        scrub: true,
        onUpdate: (self) => reveal(self.progress),
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [unitCount, dimOpacity, scramble]);

  let index = 0;

  // JSX (not createElement) so the ref is passed as a prop, which the
  // react-hooks/refs lint rule accepts; same element, same output.
  return (
    <Tag ref={containerRef} className={className}>
      {/* The whole sentence as plain text, for screen readers and search
          crawlers that read the letter spans as "F e w e r" (search report,
          2026-11-27). aria-label is not read on a <p>, so it was dropped. */}
      <span className="sr-only">{text}</span>
      {unitsPerWord.map((units, wordIndex) => (
        <Fragment key={wordIndex}>
          {/* Adjacent inline-block spans are still valid line-break points even
            with no whitespace between them (the reason GSAP's own SplitText
            wraps each word the same way) — this wrapper keeps a char-split
            word atomic so it can't break mid-word. A no-op for word mode,
            where `units` already holds a single whole-word string. */}
          <span className="inline-block">
            {units.map((unit) => {
              const i = index++;
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  ref={(el) => {
                    unitRefs.current[i] = el;
                  }}
                  className="inline-block"
                >
                  {unit}
                </span>
              );
            })}
          </span>
          {wordIndex < unitsPerWord.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
