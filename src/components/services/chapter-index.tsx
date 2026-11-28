"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";

export type Chapter = { id: string; title: string };

/** Where a chapter counts as "being read": its top crossing mid-screen. */
const READ_LINE = "top 50%";
/** Clears the fixed nav when jumping to a chapter. */
const JUMP_OFFSET = -128;

const pad = (n: number) => String(n).padStart(2, "0");

/** A service page's sticky chapter marker (lg and up, owner's pick A,
 *  2026-11-28). It replaced a full list of titles, which repeated every
 *  chapter heading beside the text: now each title shows once. A large
 *  number rolls up to the chapter being read, its title under it, and a
 *  row of ticks shows how far through the page the reader is; each tick
 *  jumps to its chapter. On phones the chapters' own headings show instead. */
export function ChapterIndex({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const ids = chapters.map((c) => c.id).join("|");

  useEffect(() => {
    const targets = ids.split("|").map((id) => document.getElementById(id));
    if (targets.some((t) => !t)) return;
    // Scroll-tied, not timed, so it stays on under reduced motion.
    const triggers = targets.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: READ_LINE,
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [ids]);

  const current = chapters[active];
  if (!current) return null;

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <div className="sticky top-32 flex flex-col gap-5">
        {/* Keyed, so each change replays the roll (globals.css chapter-roll). */}
        <p aria-hidden className="flex items-baseline gap-2 overflow-hidden font-mono leading-none">
          <span key={active} className="chapter-roll text-[88px] tracking-[-0.06em] text-foreground">
            {pad(active + 1)}
          </span>
          <span className="text-sm text-foreground/40">/ {pad(chapters.length)}</span>
        </p>
        {/* The live region stays mounted; only its keyed child replays. */}
        <div aria-live="polite" className="overflow-hidden">
          <p key={current.id} className="chapter-roll font-sans text-lg leading-snug text-brand-ink">
            {current.title}
          </p>
        </div>
        <ol className="flex gap-1.5">
          {chapters.map((chapter, i) => (
            <li key={chapter.id} className="flex-1">
              <a
                href={`#${chapter.id}`}
                aria-label={chapter.title}
                aria-current={i === active ? "location" : undefined}
                title={chapter.title}
                onClick={(e) => {
                  if (!lenis) return;
                  e.preventDefault();
                  lenis.scrollTo(`#${chapter.id}`, { offset: JUMP_OFFSET });
                }}
                // Tall hit area around a 2px tick.
                className="group flex h-6 cursor-pointer items-center focus-visible:outline-none"
              >
                <span
                  className={`h-0.5 w-full transition-colors duration-500 group-hover:bg-foreground/50 group-focus-visible:bg-brand ${
                    i <= active ? "bg-brand" : "bg-foreground/15"
                  }`}
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
