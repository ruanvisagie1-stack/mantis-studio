import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { studio } from "@/lib/content";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="bg-background px-6 py-24 text-foreground sm:px-10 sm:py-32"
    >
      <Reveal className="mx-auto flex max-w-4xl flex-col gap-10">
        <ScrollRevealText
          as="h2"
          text="Have a project worth building to spec?"
          className="max-w-2xl font-display font-semibold text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl"
          granularity="char"
          scramble
        />

        <div className="flex flex-col gap-4 font-sans text-lg sm:flex-row sm:items-center sm:gap-8">
          <a
            href={`mailto:${studio.email}`}
            className="font-medium underline underline-offset-4"
          >
            {studio.email}
          </a>
          <a
            href={`tel:${studio.phoneHref}`}
            className="font-medium underline underline-offset-4"
          >
            {studio.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
