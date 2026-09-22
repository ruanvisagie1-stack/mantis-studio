"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ScrambleLink } from "@/components/scramble-link";

const links = [
  { href: "/portfolio.pdf", label: "Portfolio", download: true },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Who We Are" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();
  // Below this scroll offset the nav always stays put: the height of each
  // page's own leading section (Hero on the homepage, the equivalent intro
  // section elsewhere), measured live rather than guessed, so the nav only
  // starts hiding once that section has fully scrolled past — not at some
  // arbitrary fixed pixel count.
  const hideThresholdRef = useRef(0);

  useEffect(() => {
    const leadingSection = document.querySelector("main")?.firstElementChild;
    if (!leadingSection) return;

    const measure = () => {
      hideThresholdRef.current = leadingSection.getBoundingClientRect().height;
    };
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(leadingSection);
    return () => resizeObserver.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;

    const onScroll = (instance: { scroll: number; direction: 1 | -1 | 0 }) => {
      if (instance.scroll < hideThresholdRef.current) {
        setHidden(false);
      } else if (instance.direction === 1) {
        setHidden(true);
      } else if (instance.direction === -1) {
        setHidden(false);
      }
    };

    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis]);

  // The open mobile menu is a child of this same header — never hide it
  // out from under someone mid-navigation, regardless of scroll direction.
  const translatedAway = hidden && !open;

  return (
    <header
      className={`fixed inset-x-0 top-[15px] z-50 flex justify-center px-4 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
        translatedAway ? "pointer-events-none -translate-y-24 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="relative inline-flex items-center gap-6 rounded-[10px] border border-foreground/10 bg-background/40 px-5 py-3 backdrop-blur-[30px] sm:gap-10 sm:px-6">
        <nav className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <ScrambleLink
              key={link.href}
              href={link.href}
              label={link.label}
              download={link.download}
              className="font-mono-nav text-xs uppercase tracking-[0.1em] text-foreground/80 transition-colors hover:text-foreground"
            />
          ))}
        </nav>

        <Link
          href="#contact"
          className="hidden rounded-full bg-panel px-4 py-2 font-sans text-sm font-medium text-foreground transition-opacity hover:opacity-90 sm:inline-block"
        >
          Let&apos;s talk
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-11 items-center justify-center rounded-full border border-foreground/20 px-4 text-foreground sm:hidden"
        >
          <span className="font-mono-nav text-xs uppercase">{open ? "Close" : "Menu"}</span>
        </button>

        {open ? (
          <nav className="absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-[10px] border border-foreground/10 bg-background/70 px-5 py-4 backdrop-blur-[30px] sm:hidden">
            {links.map((link) =>
              link.download ? (
                <a
                  key={link.href}
                  href={link.href}
                  download={link.download}
                  onClick={() => setOpen(false)}
                  className="py-2 font-mono-nav text-sm uppercase tracking-[0.1em] text-foreground"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2 font-mono-nav text-sm uppercase tracking-[0.1em] text-foreground"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 w-fit rounded-full bg-panel px-4 py-2 font-sans text-sm font-medium text-foreground"
            >
              Let&apos;s talk
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
