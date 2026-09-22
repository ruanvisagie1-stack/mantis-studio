import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ServicesStack } from "@/components/home/services-stack";
import { customizedCard, primaryServices, secondaryServices } from "@/lib/content";

export function ServicesPreview() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="font-display font-semibold text-4xl uppercase tracking-tight text-foreground sm:text-5xl">
            Services
          </h2>
          <Link
            href="/services"
            className="font-mono text-xs uppercase tracking-[0.15em] text-foreground hover:text-teal"
          >
            Full breakdown &rarr;
          </Link>
        </Reveal>

        <ServicesStack services={primaryServices} customized={customizedCard} />

        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display font-semibold text-2xl uppercase leading-snug tracking-tight text-foreground sm:text-3xl">
            {customizedCard.closingStatement}
          </p>
        </Reveal>

        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-lg text-foreground/60 sm:text-xl">
            Also available, drawing on 10+ years of QA/QC management across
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
