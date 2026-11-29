import { ScrambleInText } from "@/components/scramble-in-text";
import { Reveal } from "@/components/reveal";
import { HowWeWork } from "@/components/home/how-we-work";
import { processSteps } from "@/lib/content";
import { sectionKickerClass } from "@/lib/kicker";
import Link from "next/link";

export function HowWeWorkPreview() {
  return (
    <section className="bg-background px-gutter py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        {/* The label and lead ride in the steps' left column, pinned with
            them from lg (brilean.com layout, owner 2026-11-29). */}
        <HowWeWork
          steps={processSteps}
          aside={
            <Reveal className="flex max-w-3xl flex-col items-start gap-6 lg:self-start lg:pt-28">
              <ScrambleInText
                as="h2"
                text="How We Work"
                className={sectionKickerClass}
              />
              <p className="text-balance font-sans text-xl leading-[1.45] text-black-700 sm:text-2xl lg:text-xl">
                A four-step process: understood before it’s designed, structured
                before it’s styled, shipped in verified pieces, and proven under
                real use.
              </p>
            </Reveal>
          }
        />

        {/* The timeline answer moved to the Web Design page (owner,
            2026-11-28: it repeated that page word for word); this line
            links straight to its chapter there. */}
        <Reveal>
          <p className="font-sans text-base text-foreground sm:text-lg">
            Timelines, prices and how a project runs:{" "}
            <Link
              href="/services/web-design-and-development#how-long-it-takes"
              className="underline underline-offset-4 hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ring"
            >
              Web Design &amp; Development &rarr;
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
