import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { TypewriterHeading } from "@/components/typewriter-heading";
import { positioningTags, skills, tools } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — MANTIS.STUDIO",
  description:
    "Ruan Visagie: from ISO-audited fabrication floors to independent UX consulting.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-background px-6 pt-40 pb-16 sm:px-10 sm:pt-48">
        <Reveal className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage">
            About
          </p>
          <TypewriterHeading
            as="h1"
            text="Ten years on a fabrication floor, now spent on interfaces."
            className="mt-6 font-display text-4xl uppercase leading-tight tracking-tight text-cream [word-spacing:0.2em] sm:text-6xl"
          />
        </Reveal>
      </section>

      <section className="bg-background px-6 pb-24 sm:px-10 sm:pb-32">
        <Reveal className="mx-auto grid max-w-4xl gap-12 border-t border-cream/10 pt-12 sm:grid-cols-3">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
              Background
            </p>
            <p className="font-sans text-sm text-cream/80">
              QA/QC Manager at Eduardo Construction (2013–2020), Energy &amp;
              Mining sector. Wrote test plans and process documentation, and
              ran ISO 9001 and ISO 3834-2 audits on a fabrication floor.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
              Foundation
            </p>
            <p className="font-sans text-sm text-cream/80">
              That work builds a specific instinct: nothing ships until it
              holds up under inspection. It turned out to transfer directly
              to design and interface work.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
              Today
            </p>
            <p className="font-sans text-sm text-cream/80">
              Independent UX consulting since 2020, designing fluent in
              Figma, Framer, and Claude Code.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-panel px-6 py-24 sm:px-10 sm:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
            Skills &amp; Expertise
          </p>
          <p className="mt-4 font-sans text-sm text-cream/50">
            Self-rated, for reference: not a third-party benchmark.
          </p>

          <ul className="mt-10 flex flex-col gap-5">
            {skills.map((skill) => (
              <li key={skill.label} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.1em] text-cream/70">
                  <span>{skill.label}</span>
                  <span className="text-sage">{skill.value}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-cream/10">
                  <div
                    className="h-full rounded-full bg-sage"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
        <Reveal className="mx-auto flex max-w-3xl flex-col gap-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
              Tools
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-cream/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-cream/70"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sage">
              Positioning
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {positioningTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cream/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-cream/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href="/portfolio.pdf"
            download
            className="w-fit font-mono text-xs uppercase tracking-[0.15em] text-sage hover:text-cream"
          >
            Download the portfolio &rarr;
          </a>
        </Reveal>
      </section>
    </>
  );
}
