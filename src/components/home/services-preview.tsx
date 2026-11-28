import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ServicesStack } from "@/components/home/services-stack";
import { RouterMachine } from "@/components/cables/router-machine";
import { customizedCard, primaryServices, secondaryServices } from "@/lib/content";
import { sectionKickerClass } from "@/lib/kicker";

export function ServicesPreview() {
  return (
    // id: where the old /services URL and every "Services" link now land
    // (next.config.ts redirect, 2026-11-28).
    <section id="services" className="scroll-mt-16 bg-background px-gutter py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className={sectionKickerClass}>What We Do</h2>
          {/* Was "Full breakdown" to the removed Services page; now the
              main service page, so the home page still links into one. */}
          <Link
            href="/services/web-design-and-development"
            className="tap-target relative font-mono text-xs uppercase tracking-[0.15em] text-foreground hover:text-brand-ink"
          >
            Web Design &amp; Development &rarr;
          </Link>
        </Reveal>

        {/* Cards on the left, the first router machine on the right: the
            home page's cable starts there (presets.ts). On large screens
            the router sticks at the cards' pin height and rides beside
            them until Customized settles (ServicesStack sizes its column);
            it is sized to fit the viewport. On phones it sits above the
            cards. */}
        <ServicesStack
          services={primaryServices}
          customized={customizedCard}
          aside={
            <RouterMachine
              id="router-1"
              sticky
              className="mx-auto w-[64%] max-w-xs lg:ml-auto lg:mr-0 lg:w-[min(100%,calc((100vh-10rem)*var(--router-aspect)))] lg:max-w-none"
            />
          }
        />

        <Reveal className="mx-auto max-w-2xl text-center">
          {/* Same scroll-scrubbed scramble reveal as The Approach and the
              Who We Are quote. */}
          <ScrollRevealText
            as="p"
            text={customizedCard.closingStatement}
            className="font-sans text-2xl leading-snug text-foreground sm:text-3xl"
          />
        </Reveal>

        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-lg text-foreground/70 sm:text-xl">
            Also available, drawing on 14 years of QA/QC management across
            the mining, energy, and fabrication sectors:{" "}
            {secondaryServices.map((service, index) => (
              <span key={service.title}>
                <span className="font-semibold text-foreground">
                  {service.title}
                  {service.title === "Client Audits" ? " (ISO 9001 & ISO 3834)" : ""}
                </span>
                {index < secondaryServices.length - 2
                  ? ", "
                  : index === secondaryServices.length - 2
                    ? ", and "
                    : "."}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
