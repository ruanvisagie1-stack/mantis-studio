import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { primaryServices, secondaryServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — MANTIS.STUDIO",
  description:
    "Web design, web development, product design, UI/UX design, and 3D renders, plus project management, QA/QC, and ISO client audits.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-background px-6 pt-40 pb-16 sm:px-10 sm:pt-48">
        <Reveal className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage">
            Services
          </p>
          <h1 className="mt-6 font-display text-4xl uppercase leading-tight tracking-tight text-cream [word-spacing:0.2em] sm:text-6xl">
            Design and development, run to spec.
          </h1>
        </Reveal>
      </section>

      <section className="bg-background px-6 pb-24 sm:px-10 sm:pb-32">
        <Reveal className="mx-auto max-w-4xl">
          <ol className="flex flex-col divide-y divide-cream/10 border-y border-cream/10">
            {primaryServices.map((service, index) => (
              <li
                key={service.title}
                className="flex flex-col gap-2 py-8 sm:flex-row sm:items-baseline sm:gap-10"
              >
                <span className="font-mono text-sm text-sage">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-3xl uppercase tracking-tight text-cream sm:w-72">
                  {service.title}
                </span>
                <span className="font-sans text-base text-cream/70">
                  {service.description}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="bg-panel px-6 py-24 sm:px-10 sm:py-32">
        <Reveal className="mx-auto max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
            Also Available
          </p>
          <p className="mt-4 max-w-2xl font-sans text-sm text-cream/70">
            Carried over from ten years running QA/QC on a fabrication
            floor: the same discipline applied to delivery, not just
            design. Read more on the{" "}
            <Link href="/about" className="text-sage hover:text-cream">
              About
            </Link>{" "}
            page.
          </p>

          <ul className="mt-10 grid gap-8 sm:grid-cols-3">
            {secondaryServices.map((service) => (
              <li key={service.title} className="flex flex-col gap-2">
                <span className="font-display text-xl uppercase tracking-tight text-cream">
                  {service.title}
                </span>
                <span className="font-sans text-sm text-cream/70">
                  {service.description}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-sage px-6 py-24 text-background sm:px-10 sm:py-32">
        <Reveal className="mx-auto flex max-w-4xl flex-col gap-6">
          <h2 className="font-display text-3xl uppercase leading-tight tracking-tight [word-spacing:0.2em] sm:text-5xl">
            Let&apos;s talk about your project.
          </h2>
          <Link
            href="/#contact"
            className="w-fit font-mono text-xs uppercase tracking-[0.15em] underline underline-offset-4"
          >
            Get in touch &rarr;
          </Link>
        </Reveal>
      </section>
    </>
  );
}
