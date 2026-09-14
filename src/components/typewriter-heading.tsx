"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "@/lib/gsap";

type TypewriterHeadingProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Roughly how many characters get typed per second. */
  charsPerSecond?: number;
  /** Tailwind background color class for the blinking cursor — pick one with contrast against this instance's section background. */
  cursorClassName?: string;
};

// Types the heading in character-by-character once it scrolls into view —
// the visual language borrowed from typewritertext.framer.website, adapted
// to our own sage accent instead of their salmon. Deliberately not used on
// the hero (excluded per brief) — reserved for below-the-fold headlines.
//
// Accessibility: the visible typing is purely decorative (aria-hidden) —
// the wrapping element carries the full text via aria-label at all times,
// so screen readers never encounter a blank heading mid-animation.
export function TypewriterHeading({
  text,
  as: Tag = "p",
  className,
  charsPerSecond = 24,
  cursorClassName = "bg-sage",
}: TypewriterHeadingProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    const cursor = cursorRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      el.textContent = text;
      if (cursor) cursor.style.display = "none";
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      el.textContent = "";
      const duration = gsap.utils.clamp(1, 5.5, text.length / charsPerSecond);

      gsap.to(el, {
        duration,
        ease: "none",
        text: { value: text, delimiter: "" },
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        onComplete: () => {
          if (cursor) {
            gsap.to(cursor, { opacity: 0, duration: 0.4, delay: 0.3 });
          }
        },
      });
    });

    return () => mm.revert();
  }, [text, charsPerSecond]);

  const Component = Tag as ElementType;

  return (
    <Component className={className} aria-label={text}>
      <span ref={textRef} aria-hidden="true" />
      <span
        ref={cursorRef}
        aria-hidden="true"
        className={`typewriter-cursor ${cursorClassName}`}
      />
    </Component>
  );
}
