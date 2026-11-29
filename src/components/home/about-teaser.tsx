import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ScrambleInText } from "@/components/scramble-in-text";
import { closingSectionClass, sectionKickerDarkClass } from "@/lib/kicker";

// Who We Are, the home page's closing section, cut down to the quote and a
// link (owner, 2026-11-29): the roles live on Who We Are's Toolkit & Roles
// lightbox, and the contact form goes in the footer just below. The green
// role lightbox it replaces is kept in role-lightbox.tsx (and
// backup/teaser-to-about-2026-11-29/about-teaser.tsx).

const QUOTE =
  "“Product design, web builds, agentic experiences, and 3D renders: one studio, every discipline the work actually needs.”";

export function AboutTeaser() {
  return (
    <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-8">
        <ScrambleInText as="h2" text="Who We Are" className={sectionKickerDarkClass} />
        <blockquote className="max-w-3xl font-sans text-2xl leading-snug text-background text-pretty sm:text-3xl lg:text-4xl lg:leading-[1.25]">
          {QUOTE}
        </blockquote>
        <Link
          href="/about"
          className="tap-target relative w-fit font-sans text-sm tracking-[-0.01em] text-background transition-colors duration-200 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Read the full story &rarr;
        </Link>
      </Reveal>
    </section>
  );
}
