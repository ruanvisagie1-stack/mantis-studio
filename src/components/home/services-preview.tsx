import { ScrambleInText } from "@/components/scramble-in-text";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ServicesStack } from "@/components/home/services-stack";
import { customizedCard, primaryServices } from "@/lib/content";
import { sectionKickerClass } from "@/lib/kicker";

export function ServicesPreview() {
  return (
    // id: where the old /services URL and every "Services" link now land
    // (next.config.ts redirect, 2026-11-28).
    <section id="services" className="scroll-mt-16 bg-background px-gutter py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <ScrambleInText as="h2" text="What We Do" className={sectionKickerClass} />
          {/* Was "Full breakdown" to the removed Services page; now the
              main service page, so the home page still links into one. */}
          <Link
            href="/services/web-design-and-development"
            className="tap-target relative font-sans text-sm tracking-[-0.01em] text-foreground hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ring"
          >
            Web Design &amp; Development &rarr;
          </Link>
        </Reveal>

        <ServicesStack services={primaryServices} customized={customizedCard} />

        {/* The closing statement and "Also available" line moved to the
            Saapro-style scope track below the section (scope-track.tsx). */}
      </div>
    </section>
  );
}
