"use client";

import Link from "next/link";
import { useRef, type MouseEventHandler } from "react";
import { gsap } from "@/lib/gsap";

type ScrambleLinkProps = {
  href: string;
  label: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Render a plain downloadable <a> instead of a Next.js <Link> — for file downloads, not page navigation. */
  download?: boolean | string;
};

// Scrambles to random characters then decodes back to the real label —
// the interaction pattern from tux.co's nav, built on GSAP's own
// ScrambleTextPlugin (registered in src/lib/gsap.ts) rather than
// hand-rolled character cycling.
export function ScrambleLink({
  href,
  label,
  className,
  onClick,
  download,
}: ScrambleLinkProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  const scramble = () => {
    const el = textRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(el, {
      duration: 0.6,
      ease: "none",
      scrambleText: {
        text: label,
        chars: "upperCase",
        revealDelay: 0.2,
        speed: 0.4,
      },
      overwrite: true,
    });
  };

  if (download) {
    return (
      <a
        href={href}
        download={download}
        className={className}
        onClick={onClick}
        onMouseEnter={scramble}
        onFocus={scramble}
      >
        <span ref={textRef}>{label}</span>
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={onClick}
      onMouseEnter={scramble}
      onFocus={scramble}
    >
      <span ref={textRef}>{label}</span>
    </Link>
  );
}
