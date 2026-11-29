import { StackShape } from "@/components/services/stack-shapes";
import { secondaryServices } from "@/lib/content";

/** The three Quality & Delivery services (Project Management, QA/QC, Client
 *  Audits) above the page's written detail. Redesigned 2026-11-29 (owner:
 *  smaller, and no longer the tall black line-art cards, which are in
 *  field-card.tsx, now unused): light boxes in the stacked boxes' style,
 *  a flat Moss shape on top, the title and its line below. */
export function AlsoAvailableCards({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-3 md:grid-cols-3 ${className}`}>
      {secondaryServices.map((service, i) => (
        <li
          key={service.title}
          className="flex flex-col gap-10 rounded-[20px] bg-box p-6 sm:p-8"
        >
          {/* No index: the numbered boxes below carry 001, 002... Shapes
              after the ones the page's first boxes use. */}
          {/* Softer than the boxes' marks: a solid 56px shape over a 24px title
              outweighs the title (Refactoring UI, "balance weight and contrast"). */}
          <StackShape index={i + 8} tone="text-moss/70" className="size-14" />
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-2xl font-normal leading-tight tracking-[-0.03em] text-foreground">
              {service.title}
            </h3>
            <p className="max-w-[30ch] font-sans text-base leading-[1.5] text-black-700">
              {service.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
