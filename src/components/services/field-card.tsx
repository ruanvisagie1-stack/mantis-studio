import type { ComponentType } from "react";
import type { Service } from "@/lib/content";

type FieldCardProps = {
  /** 1-based position in the "Also Available" row, shown as "A — n". */
  index: number;
  service: Service;
  Graphic: ComponentType;
};

// An "Also Available" service as a tall black field card: the index at the
// top, a thin-line graphic for the service (field-graphics.tsx) bleeding to
// the card's edges, and the title as a small label over its one-line
// description at the foot. Hovering the card sets its graphic moving.
export function FieldCard({ index, service, Graphic }: FieldCardProps) {
  return (
    <li className="group relative flex aspect-[5/7] list-none flex-col overflow-hidden rounded-2xl bg-foreground p-6 text-background transition-colors duration-500 ease-out hover:bg-[color-mix(in_oklab,var(--foreground)_94%,var(--background))] motion-reduce:transition-none sm:p-7">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-background/60">
        A &mdash; {index}
      </span>

      <div className="pointer-events-none absolute inset-x-0 top-14">
        <Graphic />
      </div>

      <div className="relative mt-auto">
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-background/80">
          <span aria-hidden className="size-1 shrink-0 bg-brand" />
          {service.title}
        </h3>
        {/* Reason: reserve three lines so every card's label sits at the
            same height whether its description wraps to two or three. */}
        <p className="mt-3 min-h-[3lh] max-w-[26ch] text-balance font-sans text-lg leading-snug text-background sm:text-xl">
          {service.description}
        </p>
      </div>
    </li>
  );
}
