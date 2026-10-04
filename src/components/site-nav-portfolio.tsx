"use client";

import type { Ref } from "react";
import { FOCUS, PILL, TYPE } from "@/components/nav-styles";
import { PORTFOLIOS } from "@/lib/content";

// The bar's Portfolio dropdown (2026-10-04): the two portfolio PDFs, short
// first, each with its length on a second line. Same panel as the site
// menu (site-nav-menu.tsx): the bar's grey at 96%, 8px under the bar,
// right-aligned and 320px wide. Each option is one link (label and detail
// both clickable) with the bar's hover pill behind the whole block; the
// PDFs open in a new tab to read.

// Pill spans the whole two-line block, not just the 26px text band.
const BLOCK = "group relative isolate flex flex-col gap-1 p-[5px] before:inset-0";
const DETAIL = "font-mono-nav text-[12px] leading-4 tracking-[-0.04em]";

// Each option lights up in its own colour (2026-10-04, the user's call):
// Selected work gets the bar's black pill, Full portfolio a Confianca
// green pill with near-black text (about 7:1), so the two read apart.
const GREEN_PILL = PILL.replace("before:bg-[rgba(0,0,0,0.45)]", "before:bg-brand");
const TONES = [
  { option: `${PILL} ${FOCUS} ${BLOCK}`, label: TYPE, detail: `${DETAIL} text-white/60` },
  {
    option: `${GREEN_PILL} ${FOCUS} ${BLOCK}`,
    label: `${TYPE} transition-colors duration-200 group-hover:text-near-black group-focus-visible:text-near-black`,
    detail: `${DETAIL} text-white/60 transition-colors duration-200 group-hover:text-near-black/75 group-focus-visible:text-near-black/75`,
  },
];

type PortfolioMenuProps = {
  id: string;
  menuRef: Ref<HTMLElement>;
  onNavigate: () => void;
};

export function PortfolioMenu({ id, menuRef, onNavigate }: PortfolioMenuProps) {
  return (
    <nav
      ref={menuRef}
      id={id}
      aria-label="Portfolio"
      className="nav-drop absolute right-0 top-[calc(100%+8px)] flex w-80 max-w-full flex-col gap-1 rounded-[10px] bg-[rgba(52,52,52,0.96)] p-[10px] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-[30px]"
    >
      {PORTFOLIOS.map((portfolio, i) => {
        const tone = TONES[i % TONES.length];
        return (
          <a
            key={portfolio.href}
            href={portfolio.href}
            target="_blank"
            rel="noreferrer"
            onClick={onNavigate}
            className={tone.option}
          >
            <span className={tone.label}>{portfolio.label}</span>
            <span className={tone.detail}>{portfolio.detail}</span>
          </a>
        );
      })}
    </nav>
  );
}
