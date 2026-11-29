"use client";

import { useId, useState } from "react";
import { LottieIcon } from "@/components/about/lottie-icon";

type Value = {
  title: string;
  description: string;
};

type ValuesListProps = {
  values: Value[];
};

// Our Values as a centred list, after the user's reference (brilean.com
// "Our values", measured live 2026-09-27): each value is a centred heading
// between thin rules, on the site's off-white. Hovering a row (or
// focusing / tapping its heading) opens it: the heading, its icon and the
// rule above it take a deep terracotta (--terracotta, #B0492A, 4.9:1 on
// the off-white; chosen by the user over the brand greens, and used only
// here; their orange) and the rule reaches wider, it gains height, the value's icon
// fades in on the left and a short brief slides open on the right. One
// row is open at a time. Timings are the reference's: colour 0.4s,
// opening 0.6s on cubic-bezier(0.645, 0.045, 0.355, 1).
//
// The icons are the existing animated Lottie glyphs (LottieIcon, variant
// by position), shown bare in the same terracotta: no tile behind them. Widths animate with
// the grid 0fr -> 1fr trick, so nothing needs measuring; on phones the
// icon and brief open downward instead (rows, not columns).
//
// Accessibility: the heading is a button with aria-expanded controlling
// its brief, so keyboard and touch users open rows too; reduced motion
// drops the transitions.

// Emil's ease-out (2026-11-29 audit): a hover answer starts at once; 600ms in-out felt laggy.
const EASE = "ease-[cubic-bezier(0.23,1,0.32,1)]";
// A slot that opens from nothing. Closed it collapses to zero in both
// directions, so closed rows stay as tight as the reference's; from sm it
// also opens sideways (the icon left of the heading, the brief right).
const SLOT = `grid min-h-0 min-w-0 grid-rows-[0fr] opacity-0 transition-[grid-template-rows,grid-template-columns,opacity] duration-[350ms] ${EASE} group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100 sm:grid-cols-[0fr] sm:group-data-[open=true]:grid-cols-[1fr] motion-reduce:transition-none`;

export function ValuesList({ values }: ValuesListProps) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <ul className="mt-14 flex flex-col" onMouseLeave={() => setOpen(null)}>
      {values.map((value, index) => {
        const isOpen = open === index;
        const briefId = `${id}-brief-${index}`;
        return (
          <li
            key={value.title}
            data-open={isOpen}
            onMouseEnter={() => setOpen(index)}
            className={`group relative list-none border-t border-foreground/15 py-8 transition-[color,border-color,padding,margin] duration-[350ms] ${EASE} data-[open=true]:-mx-4 data-[open=true]:border-terracotta data-[open=true]:py-12 data-[open=true]:text-terracotta sm:data-[open=true]:-mx-10 motion-reduce:transition-none`}
          >
            <div className="flex flex-col items-start justify-center sm:flex-row sm:items-center">
              <span aria-hidden className={SLOT}>
                <span className="overflow-hidden">
                  <LottieIcon variant={(index % 3) as 0 | 1 | 2} className="mb-5 h-14 w-14 sm:mb-0 sm:mr-8" />
                </span>
              </span>

              <h3 className="sm:text-center">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={briefId}
                  // Opens, never toggles: with a mouse the hover has already
                  // opened it, so a toggle would close it on the click.
                  onClick={() => setOpen(index)}
                  onFocus={() => setOpen(index)}
                  className="tap-target relative max-w-[16rem] text-left font-display sm:text-center text-2xl font-normal leading-tight tracking-[-0.01em] outline-none transition-colors duration-200 focus-visible:underline focus-visible:decoration-terracotta focus-visible:underline-offset-8 sm:max-w-[18rem] sm:text-3xl"
                >
                  {value.title}
                </button>
              </h3>

              <span id={briefId} className={SLOT}>
                <span className="overflow-hidden">
                  <p className="mt-5 w-[min(24rem,80vw)] text-left font-sans text-base leading-relaxed text-black-700 sm:ml-10 sm:mt-0">
                    {value.description}
                  </p>
                </span>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
