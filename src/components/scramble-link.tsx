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
  /** Off-site link: plain <a> opening in a new tab (mailto: links are plain <a> too). */
  external?: boolean;
  /** Marks the link as the current page (aria-current="page"). */
  current?: boolean;
};

// Scrambles to random characters then decodes back to the real label —
// the interaction pattern from tux.co's nav, built on GSAP's own
// ScrambleTextPlugin (registered in src/lib/gsap.ts) rather than
// hand-rolled character cycling.
//
// Shared with the nav bar's Portfolio button (site-nav.tsx), which is a
// <button> opening a dropdown rather than a link, so its label scrambles
// exactly like the links beside it: put `textRef` on the label's span and
// call `scramble` on mouse enter and focus.
export function useScramble(label: string) {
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

  return { textRef, scramble };
}

export function ScrambleLink({
  href,
  label,
  className,
  onClick,
  download,
  external,
  current,
}: ScrambleLinkProps) {
  const { textRef, scramble } = useScramble(label);

  if (download || external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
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
      aria-current={current ? "page" : undefined}
      className={className}
      onClick={onClick}
      onMouseEnter={scramble}
      onFocus={scramble}
    >
      <span ref={textRef}>{label}</span>
    </Link>
  );
}
