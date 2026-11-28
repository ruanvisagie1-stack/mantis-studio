import { FieldCard } from "@/components/services/field-card";
import { fieldGraphics } from "@/components/services/field-graphics";
import { secondaryServices } from "@/lib/content";

/** The three "Also Available" field cards (Project Management, QA/QC,
 *  Client Audits), shared by the Services page and the Quality & Delivery
 *  page, where they sit above the written detail (owner, 2026-11-28). */
export function AlsoAvailableCards({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-3 md:grid-cols-3 ${className}`}>
      {secondaryServices.map((service, index) => (
        <FieldCard
          key={service.title}
          index={index + 1}
          service={service}
          Graphic={fieldGraphics[index % fieldGraphics.length]}
        />
      ))}
    </ul>
  );
}
