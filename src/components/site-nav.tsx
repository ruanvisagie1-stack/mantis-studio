"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrambleLink } from "@/components/scramble-link";

// Matched to the user's reference, tux.co, from its live computed styles
// (2026-09-26): one centred bar, fixed 15px from the top and always
// visible while scrolling; 59px tall, 15px padding, 10px radius, a dark
// translucent fill with a 30px backdrop blur; about 47.5% of the viewport
// wide on large screens, near full width below that. Type: white, 14px
// uppercase mono, -1.12px tracking (the reference's NB Akademie Mono is
// unlicensed here; the site mono, Fragment Mono, stands in). Links sit 10px
// apart with 5px padding; hovering one fades in a 26px black pill (45%)
// behind it, scaling up from 90% over 0.2s. At the far right, the
// reference's four-square icon, here linking home: its squares pull toward
// the centre on hover, over the same pill.
//
// The brand is the reference's too (re-measured 2026-09-27): the studio
// name as plain text in the same mono type, 5px above and below, flush
// left, with no hover pill (only the links on the right get one).
//
// Fill: the reference's neutral grey, rgba(61,61,61), with its 30px blur.
// Its 0.4 opacity sits over dark footage; over this site's off-white
// sections that turns light grey and white text drops to ~2:1, so the same
// grey is more opaque here (0.72): white text holds about 4.7:1 over the
// lightest section and more over the dark ones.

type NavLink = { href: string; label: string; download?: boolean };

const links: NavLink[] = [
  { href: "/portfolio.pdf", label: "Portfolio", download: true },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Who We Are" },
];

// Class strings are written out in full (not built from fragments) so
// Tailwind can find every one of them. Colours are literal: this site's
// `white` / `black` tokens are its off-white and near-black, while the
// reference uses pure #fff text and a pure black pill.
const TYPE = "font-mono-nav text-[14px] uppercase leading-[18.9px] tracking-[-0.08em] text-white";
// The hover/focus pill: drawn behind the label inside an isolated link.
const PILL =
  "before:absolute before:-z-10 before:rounded-[5px] before:bg-[rgba(0,0,0,0.45)] before:opacity-0 before:scale-90 before:transition-[opacity,transform] before:duration-200 before:ease-[cubic-bezier(0.645,0.045,0.355,1)] hover:before:scale-100 hover:before:opacity-100 focus-visible:before:scale-100 focus-visible:before:opacity-100 motion-reduce:before:transition-none";
const FOCUS = "rounded-[5px] outline-none focus-visible:ring-1 focus-visible:ring-[rgba(255,255,255,0.6)]";
// A text link's pill spans the link, 26px tall, centred on the label.
const TEXT_PILL = "relative isolate before:inset-x-0 before:top-1/2 before:-mt-[13px] before:h-[26px]";
const LINK = `${TYPE} ${PILL} ${TEXT_PILL} ${FOCUS} tap-target p-[5px]`;
// The studio name: same type, no pill, flush with the bar's left edge.
const BRAND = `${TYPE} ${FOCUS} tap-target relative shrink-0 whitespace-nowrap px-0 py-[5px]`;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  // While the phone menu is open: focus its first link, close it on
  // Escape (handing focus back to the toggle) or on a tap outside the bar.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed left-1/2 top-[15px] z-50 w-[calc(100%-2rem)] -translate-x-1/2 lg:w-[max(47.5vw,40rem)]">
      <div className="relative flex h-[59px] items-center justify-between rounded-[10px] bg-[rgba(61,61,61,0.72)] p-[15px] backdrop-blur-[30px]">
        <Link href="/" onClick={close} className={BRAND}>
          Mantis Studio
        </Link>

        <div className="flex items-center gap-[10px]">
          <nav aria-label="Main" className="hidden items-center gap-[10px] sm:flex">
            {links.map((link) => (
              <ScrambleLink key={link.href} href={link.href} label={link.label} download={link.download} className={LINK} />
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${LINK} sm:hidden`}
          >
            {open ? "Close" : "Menu"}
          </button>

          <HomeGrid onClick={close} />
        </div>

        {open ? (
          <nav
            ref={menuRef}
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-[10px] bg-[rgba(61,61,61,0.85)] p-[15px] backdrop-blur-[30px] sm:hidden"
          >
            {links.map((link) =>
              link.download ? (
                <a key={link.href} href={link.href} download onClick={close} className={`${LINK} w-fit py-3`}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href} onClick={close} className={`${LINK} w-fit py-3`}>
                  {link.label}
                </Link>
              ),
            )}
          </nav>
        ) : null}
      </div>
    </header>
  );
}

// Offsets that pull each corner square 25% toward the centre on hover.
const SQUARES = [
  "left-0 top-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:translate-y-1/4",
  "right-0 top-0 group-hover:-translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:translate-y-1/4",
  "bottom-0 left-0 group-hover:translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:-translate-y-1/4",
  "bottom-0 right-0 group-hover:-translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:-translate-y-1/4",
];

/** The reference's four-square icon (24px button, 12px glyph of four 4px
 *  squares), linking home. Icon-only, so it carries an accessible name. */
function HomeGrid({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href="/"
      aria-label="Home"
      onClick={onClick}
      className={`tap-target group relative isolate flex h-6 w-6 shrink-0 items-center justify-center text-white ${FOCUS} ${PILL} before:left-1/2 before:top-1/2 before:-ml-[13px] before:-mt-[13px] before:h-[26px] before:w-[26px]`}
    >
      <span aria-hidden className="relative h-3 w-3">
        {SQUARES.map((position, i) => (
          <span
            key={i}
            className={`absolute h-1 w-1 bg-current transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none ${position}`}
          />
        ))}
      </span>
    </Link>
  );
}
