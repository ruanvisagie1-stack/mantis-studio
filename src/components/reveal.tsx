"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Distance (px) the element rises as it fades in. */
  y?: number;
  /** Stagger delay (seconds) for entrances timed alongside siblings. */
  delay?: number;
};

export function Reveal({ children, className, y = 16, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Each condition below only runs its callback while that query matches
    // (gsap.matchMedia is built for this, not for reading a boolean once) —
    // so reduced motion and full motion are two separate registrations.
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el, { opacity: 1, y: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          // 0.6s over 16px (UI/UX audit, 2026-11-29): 0.8s over 24px read as floaty.
          duration: 0.6,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [y, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
