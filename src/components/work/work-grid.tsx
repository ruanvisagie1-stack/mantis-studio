"use client";

import { ScrambleInText } from "@/components/scramble-in-text";
import Link from "next/link";
import { useId, useState } from "react";
import { caseStudyHref, getCaseStudy } from "@/lib/case-studies";

// The Product & UX page's projects as expanding cards, after the owner's
// Framer reference (2026-11-27, second pass): one card is open at a time,
// left to right starting with the first. Clicking another card widens it
// and narrows the rest. Unlike the first try (backup/before-project-cards/),
// every screen stays whole: each sits contained on a light panel and simply
// grows with its card, so nothing is ever cropped. The big-card grid it
// replaces is in backup/before-expand-v2/.

type WorkItem = {
  href: string;
  category: string;
  name: string;
  blurb: string;
  cover: { src: string; alt: string; width: number; height: number };
  /** Device mockups float on the panel; flat screens get a frame. */
  framed: boolean;
  /** Client and timeline, from the case study's own facts. */
  meta: string[];
};

const study = (slug: string): WorkItem => {
  const s = getCaseStudy(slug);
  if (!s) throw new Error(`No case study "${slug}"`);
  const fact = (label: string) => s.facts.find((f) => f.label === label)?.value;
  return {
    href: caseStudyHref(slug),
    category: s.category,
    name: s.name,
    blurb: s.blurb,
    cover: s.cover,
    framed: !s.cover.bare,
    meta: [fact("Client"), fact("Timeline")].filter((v): v is string => Boolean(v)),
  };
};

const ITEMS: WorkItem[] = [
  study("crm-platform"),
  study("cult-fitness"),
  study("clarityhr"),
  study("recurring-invoices"),
  {
    // The Web Design hero is a better thumbnail than a page capture.
    ...study("mantis-studio"),
    cover: {
      src: "/services/web-design-and-development/hero-1440.jpg",
      alt: "The Mantis Studio website hero.",
      width: 1440,
      height: 611,
    },
    framed: true,
  },
];

const EASE = "duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";
const LABEL = "font-sans text-sm tracking-[-0.01em]";

function ToggleIcon({ open }: { open: boolean }) {
  // A plus that turns 45° into a cross when its card is open.
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-3.5 transition-transform ${EASE} ${open ? "rotate-45" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 2v12M2 8h12" />
    </svg>
  );
}

type CardProps = { item: WorkItem; index: number; open: boolean; onToggle: () => void; panelId: string };

function Card({ item, index, open, onToggle, panelId }: CardProps) {
  return (
    <li
      // Grows wide (lg row) or tall (stack below lg) when open.
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[20px] bg-background text-foreground transition-[flex-grow,height] ${EASE} lg:h-auto lg:basis-0 ${
        open ? "h-[34rem] lg:grow-[5]" : "h-24 cursor-pointer lg:grow"
      }`}
      // A closed card opens from anywhere on it; the button is the keyboard
      // and screen reader control.
      onClick={open ? undefined : onToggle}
    >
      <div className="flex items-start justify-between gap-3 p-5">
        <p className={`${LABEL} truncate pt-2 text-black-700`}>
          {String(index + 1).padStart(2, "0")}
          {/* Closed strips in the lg row are too narrow for the category. */}
          <span className={open ? "" : "lg:hidden"}> / {item.category}</span>
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? "Close" : "Open"} ${item.name}`}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ToggleIcon open={open} />
        </button>
      </div>

      {/* The screen, always whole: contained, and it grows with its card. */}
      <div className={`flex min-h-0 flex-1 items-center justify-center transition-[padding] ${EASE} ${open ? "px-6 sm:px-10" : "px-3"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.cover.src}
          alt={open ? item.cover.alt : ""}
          width={item.cover.width}
          height={item.cover.height}
          loading="lazy"
          decoding="async"
          className={`h-auto max-h-full w-auto max-w-full object-contain transition-[filter,opacity] ${EASE} ${
            item.framed ? "rounded-[12px] shadow-raise ring-1 ring-black/10" : ""
          } ${open ? "" : "opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0"}`}
        />
      </div>

      <div className="p-5 sm:p-6">
        <h3
          className={`font-display font-normal leading-[1.05] tracking-[-0.03em] transition-[font-size] ${EASE} ${
            open ? "text-3xl sm:text-4xl" : "text-xl lg:text-base"
          }`}
        >
          {item.name}.
        </h3>
        {/* Kept in the DOM (out of the tab order while closed) so the open
            card's text fades in rather than popping. */}
        <div
          id={panelId}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] ${EASE} ${
            open ? "grid-rows-[1fr] opacity-100 delay-150" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            {/* Overview only (owner, 2026-11-28): one plain summary, then
                client and timeline on a hairline, in the case study
                header's mono style. Figures live in the case study. */}
            <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-black-700 sm:mt-4 sm:text-lg">
              {item.blurb}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
              <p className={`${LABEL} text-black-700`}>{item.meta.join(" · ")}</p>
              <Link
                href={item.href}
                className="inline-flex items-center gap-3 rounded-full bg-foreground py-2.5 pl-5 pr-4 font-sans text-sm font-medium text-background transition-colors hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                View case study
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function WorkGrid({ title }: { title: string }) {
  const [active, setActive] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="flex flex-col gap-10">
      <ScrambleInText as="h2" text={title} className="font-display text-3xl font-normal tracking-[-0.02em] text-background sm:text-4xl" />
      <ul className="flex flex-col gap-3 lg:h-[38rem] lg:flex-row">
        {ITEMS.map((item, i) => (
          <Card
            key={item.href}
            item={item}
            index={i}
            open={active === i}
            onToggle={() => setActive(active === i ? null : i)}
            panelId={`${id}-work-${i}`}
          />
        ))}
      </ul>
    </div>
  );
}
