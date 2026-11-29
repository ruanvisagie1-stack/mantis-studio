"use client";

import { useCallback, useState } from "react";
import type { GalleryItem } from "@/components/services/render-gallery";
import { RenderLightbox } from "@/components/services/render-lightbox";
import { RenderStage } from "@/components/services/render-stage";

// The 3D page's work as a browsable showcase: filter tabs over a full-width
// film stage (render-stage.tsx, owner's CineFlow reference, 2026-11-29).
// The active thumb opens the piece full size with how it was made
// (render-lightbox.tsx). "Made with" is the owner's own list (2026-11-28).

const LABEL = "font-sans text-sm tracking-[-0.01em]";

/** Grouped by the existing `kind` labels, so the tabs never claim more than the cards do. */
const FILTERS: { label: string; kinds?: string[] }[] = [
  { label: "All" },
  { label: "Interiors", kinds: ["Interior render", "Styling detail"] },
  { label: "AI visuals", kinds: ["AI video", "AI visual", "Product still"] },
];

export function RenderShowcase({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const kinds = FILTERS[filter].kinds;
  const shown = kinds
    ? items.filter((item) => kinds.includes(item.kind))
    : items;
  const count = shown.length;
  const step = useCallback(
    (by: 1 | -1) => setOpen((i) => (i === null ? i : (i + by + count) % count)),
    [count],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      {/* The filters keep the page's column; the stage runs edge to edge. */}
      <div className="px-gutter">
        <div className="mx-auto max-w-7xl pr-8 sm:pr-0">
          {/* One row on phones that scrolls sideways, instead of wrapping to three. */}
          <div
            role="group"
            aria-label="Filter the work"
            className="-mr-8 flex gap-2 overflow-x-auto pr-8 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0"
          >
            {FILTERS.map((f, i) => {
              const total = f.kinds
                ? items.filter((item) => f.kinds?.includes(item.kind)).length
                : items.length;
              const on = i === filter;
              return (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(i)}
                  className={`${LABEL} flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/20 text-black-700 hover:border-foreground/50 hover:text-foreground"
                  }`}
                >
                  {f.label}
                  <span
                    className={on ? "text-on-moss-500" : "text-black-500"}
                  >
                    {total}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Remounts per filter, so the stage restarts on the first piece. */}
      <RenderStage key={filter} items={shown} onOpen={setOpen} />

      {open !== null && (
        <RenderLightbox
          items={shown}
          index={open}
          onClose={close}
          onStep={step}
        />
      )}
    </div>
  );
}
