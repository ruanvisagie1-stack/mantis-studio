"use client";

import Link from "next/link";
import { useState } from "react";
import { ScrambleLink } from "@/components/scramble-link";

const links = [
  { href: "/portfolio.pdf", label: "Portfolio", download: true },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-[15px] z-50 flex justify-center px-4">
      <div className="relative inline-flex items-center gap-6 rounded-[10px] border border-cream/10 bg-background/40 px-5 py-3 backdrop-blur-[30px] sm:gap-10 sm:px-6">
        <Link
          href="/"
          className="font-display text-base uppercase tracking-tight text-cream"
          onClick={() => setOpen(false)}
        >
          Mantis<span className="text-sage">.</span>Studio
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <ScrambleLink
              key={link.href}
              href={link.href}
              label={link.label}
              download={link.download}
              className="font-mono text-xs uppercase tracking-[0.1em] text-cream/80 transition-colors hover:text-cream"
            />
          ))}
        </nav>

        <Link
          href="#contact"
          className="hidden rounded-full bg-sage px-4 py-2 font-sans text-sm font-medium text-sage-foreground transition-opacity hover:opacity-90 sm:inline-block"
        >
          Let&apos;s talk
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-11 items-center justify-center rounded-full border border-cream/20 px-4 text-cream sm:hidden"
        >
          <span className="font-mono text-xs uppercase">{open ? "Close" : "Menu"}</span>
        </button>

        {open ? (
          <nav className="absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-[10px] border border-cream/10 bg-background/70 px-5 py-4 backdrop-blur-[30px] sm:hidden">
            {links.map((link) =>
              link.download ? (
                <a
                  key={link.href}
                  href={link.href}
                  download={link.download}
                  onClick={() => setOpen(false)}
                  className="py-2 font-mono text-sm uppercase tracking-[0.1em] text-cream"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2 font-mono text-sm uppercase tracking-[0.1em] text-cream"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 w-fit rounded-full bg-sage px-4 py-2 font-sans text-sm font-medium text-sage-foreground"
            >
              Let&apos;s talk
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
