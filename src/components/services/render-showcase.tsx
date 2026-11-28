"use client";

import { useState } from "react";
import { RenderGallery, type GalleryItem } from "@/components/services/render-gallery";

// The 3D page's work as a browsable showcase (owner's pick A + C,
// 2026-11-28): filter tabs over the card stack, and beside it a details
// panel (number, title, one-line description, type) that follows the front
// card, centred beside the stack (list of titles removed, owner 2026-11-28).
// "Made with" is the owner's own list (2026-11-28).

const LABEL = "font-mono text-xs uppercase tracking-[0.2em]";

/** Grouped by the existing `kind` labels, so the tabs never claim more than the cards do. */
const FILTERS: { label: string; kinds?: string[] }[] = [
  { label: "All" },
  { label: "Interiors", kinds: ["Interior render", "Styling detail"] },
  { label: "AI visuals", kinds: ["AI video", "AI visual", "Product still"] },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function RenderShowcase({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState(0);
  const [active, setActive] = useState(0);
  const kinds = FILTERS[filter].kinds;
  const shown = kinds ? items.filter((item) => kinds.includes(item.kind)) : items;
  const current = shown[active] ?? shown[0];

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {/* One row on phones that scrolls sideways, instead of wrapping to three. */}
      <div
        role="group"
        aria-label="Filter the work"
        className="-mr-8 flex gap-2 overflow-x-auto pr-8 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0"
      >
        {FILTERS.map((f, i) => {
          const count = f.kinds ? items.filter((item) => f.kinds?.includes(item.kind)).length : items.length;
          const on = i === filter;
          return (
            <button
              key={f.label}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setFilter(i);
                setActive(0);
              }}
              className={`${LABEL} flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                on
                  ? "border-background bg-background text-foreground"
                  : "border-background/20 text-background/70 hover:border-background/50 hover:text-background"
              }`}
            >
              {f.label}
              <span className={on ? "text-foreground/50" : "text-background/40"}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-8 2xl:grid-cols-[minmax(0,1fr)_18rem] 2xl:gap-10">
        {/* Remounts per filter, so the stack restarts on its first card. */}
        <RenderGallery key={filter} items={shown} active={active} setActive={setActive} />

        <aside aria-live="polite" className="flex flex-col gap-4 text-background lg:self-center">
            <p className={`${LABEL} flex items-center gap-2 text-background/60`}>
              <span aria-hidden className="size-1.5 bg-brand" />
              {pad(active + 1)} / {pad(shown.length)}
            </p>
            <h3 className="font-display text-3xl font-normal leading-[1.1] tracking-[-0.03em] sm:text-4xl">
              {current.title}
            </h3>
            <p className="font-sans text-base leading-relaxed text-background/70">{current.description}</p>
            <dl className="mt-2 border-y border-background/15">
              <div className="grid grid-cols-[5rem_1fr] gap-3 py-3">
                <dt className={`${LABEL} text-xs sm:text-[0.7rem] text-background/55`}>Type</dt>
                <dd className={`${LABEL} text-xs sm:text-[0.7rem] text-background`}>{current.kind}</dd>
              </div>
              <div className="flex flex-col gap-3 border-t border-background/15 py-3">
                <dt className={`${LABEL} text-xs sm:text-[0.7rem] text-background/55`}>Made with</dt>
                <dd className="flex flex-col gap-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {current.made.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-background/20 px-3 py-1 font-sans text-xs text-background"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <p className="font-sans text-sm leading-relaxed text-background/60">{current.made.how}</p>
                </dd>
              </div>
            </dl>
        </aside>
      </div>
    </div>
  );
}
