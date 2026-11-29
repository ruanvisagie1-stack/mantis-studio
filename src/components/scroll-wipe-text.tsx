"use client";

import { Fragment, useEffect, useRef, type ElementType } from "react";
import { gsap } from "@/lib/gsap";

// saapro.ae's statement effect, measured on their live page (2026-11-29):
// the text is always full colour; each word carries a block in the
// section's own colour at 0.8 opacity, anchored to the word's right edge
// and a little wider than it (about 105%). Scrolling shrinks the blocks'
// width to 0, word after word, so the colour is uncovered left to right,
// letter by letter, scrubbed to the scroll position. Unread words show at
// about a fifth of their colour through the block.
//
// The block runs a little past the word top, bottom and right, so
// descenders and the last letter (which overhangs its box under the tight
// tracking) stay covered.
//
// `maskClassName` must paint the colour of the section behind the text.

/** The block's width before a word is read, as on Saapro. */
const COVER = 105;
const DIM = 0.8;
/** Seconds the colour takes to catch up with the scroll. */
const SMOOTH = 0.6;

type ScrollWipeTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** The section's background, e.g. "bg-hero". */
  maskClassName?: string;
};

export function ScrollWipeText({ text, as: Tag = "p", className, maskClassName = "bg-background" }: ScrollWipeTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const masks = Array.from(container.querySelectorAll<HTMLElement>("[data-wipe]"));
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(masks, { scaleX: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const count = masks.length;
      // A tween on a plain number, scrubbed with a short catch-up, so the
      // colour glides after the scroll instead of jumping with each wheel
      // step (owner, 2026-11-29: Saapro's reads smoother than ours did with
      // `scrub: true`). Each mask's scaleX is drawn on the compositor; the
      // mask is anchored right, so shrinking it uncovers the word left to
      // right, as Saapro's shrinking width does.
      const state = { progress: 0 };
      const render = () => {
        masks.forEach((mask, i) => {
          const read = gsap.utils.clamp(0, 1, state.progress * count - i);
          mask.style.transform = `scaleX(${1 - read})`;
        });
      };
      const tween = gsap.to(state, {
        progress: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: container,
          // clamp(): a title already on the first screen starts at scroll 0.
          start: "clamp(top 85%)",
          end: "clamp(bottom 25%)",
          scrub: SMOOTH,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, [text]);

  return (
    <Tag ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span aria-hidden className="relative inline-block">
            {word}
            <span
              data-wipe
              className={`pointer-events-none absolute -inset-y-[0.08em] -right-[0.06em] z-[2] origin-right ${maskClassName}`}
              style={{ width: `${COVER}%`, opacity: DIM }}
            />
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
