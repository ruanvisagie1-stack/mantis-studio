import { Reveal } from "@/components/reveal";
import { HowWeWork } from "@/components/home/how-we-work";
import { processSteps } from "@/lib/content";
import { sectionKickerClass } from "@/lib/kicker";
import Link from "next/link";

export function HowWeWorkPreview() {
  return (
    <section className="bg-background px-gutter py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        {/* A lead line one step under the page's 24-30px statements (The
            Approach, Who We Are), so the four step cards stay the focus;
            80% ink holds ~9:1 on the off-white, and 3xl keeps the 24px line
            near 70 characters, balanced over two lines. */}
        <Reveal className="flex max-w-3xl flex-col items-start gap-6">
          <h2 className={sectionKickerClass}>How We Work</h2>
          <p className="text-balance font-sans text-xl leading-snug text-foreground/80 sm:text-2xl">
            A four-step process: understood before it’s designed,
            structured before it’s styled, shipped in verified pieces,
            and proven under real use.
          </p>
        </Reveal>

        <HowWeWork steps={processSteps} />

        {/* The timeline answer moved to the Web Design page (owner,
            2026-11-28: it repeated that page word for word); this line
            links straight to its chapter there. */}
        <Reveal>
          <p className="font-sans text-base text-foreground sm:text-lg">
            Timelines, prices and how a project runs:{" "}
            <Link
              href="/services/web-design-and-development#how-long-it-takes"
              className="underline underline-offset-4 hover:text-brand-ink"
            >
              Web Design &amp; Development &rarr;
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
