import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ValuesList } from "@/components/about/values-list";
import { positioningTags, tools } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who We Are | MANTIS.STUDIO",
  description:
    "Ruan Visagie: from ISO audited fabrication floors to independent UX consulting.",
};

// Three values, each a literal read of a piece of copy already established
// elsewhere on the site — not concepts borrowed from anywhere else — so the
// "Who We Are" page reinforces the same story instead of introducing a new
// one: "Held to Spec" is the hero tagline and the Align/Design half of How
// We Work, "One Set of Hands" is the homepage Approach statement, "Still
// Watching After Launch" is the Support step. Icons match the thin
// single-weight line style already established in services-stack.tsx
// (stroke-only, viewBox 0 0 24 24), not the bold solid glyphs used in
// process-graphics.tsx, so they read as this page's own supporting detail
// rather than another full-size icon in that system.
const VALUE_ICON_STROKE = 1.6;

const values = [
  {
    title: "Held to Spec",
    description:
      "Nothing ships until it holds up under inspection: an instinct carried over from a decade of ISO 9001 and ISO 3834 audits on a fabrication floor, now applied to interfaces instead of steel.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="4"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          fill="none"
        />
        <path
          d="M8,12.3 11,15.3 16,9.3"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    title: "One Set of Hands",
    description:
      "Fewer hands, fewer handoffs. One person carries every project from first sketch to shipped code, so nothing gets diluted in a handoff that never happens.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <circle
          cx="12"
          cy="8.5"
          r="3.2"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          fill="none"
        />
        <path
          d="M5,20 C5,15.3 8,13 12,13 16,13 19,15.3 19,20"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    title: "Still Watching After Launch",
    description:
      "Live doesn't mean done. QA, fixes, and small iterations continue for as long as a project needs someone actually paying attention to it.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          d="M3,12 Q12,5.5 21,12 Q12,18.5 3,12 Z"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx="12"
          cy="12"
          r="2.6"
          stroke="currentColor"
          strokeWidth={VALUE_ICON_STROKE}
          fill="none"
        />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-hero px-6 pt-40 pb-16 sm:px-10 sm:pt-48">
        <Reveal className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-foreground">
            Who We Are
          </p>
          <ScrollRevealText
            as="h1"
            text="Ten years on a fabrication floor, now spent on interfaces."
            className="mt-6 font-display font-semibold text-4xl uppercase leading-tight tracking-tight text-foreground sm:text-6xl"
          />
        </Reveal>
      </section>

      <section className="bg-background px-6 pb-24 sm:px-10 sm:pb-32">
        <Reveal className="mx-auto max-w-3xl border-t border-foreground/10 pt-12">
          <p className="font-sans text-lg leading-relaxed text-foreground/80 sm:text-xl">
            MANTIS.STUDIO is a one person practice run by Ruan Visagie, based
            in Johannesburg, South Africa. Before interfaces, Ruan spent
            2013–2020 as QA/QC Manager at Eduardo Construction in the energy
            and mining sector, writing test plans and running ISO 9001 and
            ISO 3834-2 audits on a fabrication floor. That work builds a
            specific instinct: nothing ships until it holds up under
            inspection. Independent UX consulting since 2020, the studio
            applies that same standard to web design, product design, and
            UI/UX, working fluent in Figma, Framer, and Claude Code.
          </p>
        </Reveal>
      </section>

      <section className="bg-background px-6 pb-24 sm:px-10 sm:pb-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display font-semibold text-4xl uppercase tracking-tight text-foreground sm:text-5xl">
            Our Values
          </h2>
          <ValuesList values={values} />
        </Reveal>
      </section>

      <section className="bg-background px-6 pb-24 sm:px-10 sm:pb-32">
        <Reveal className="mx-auto flex max-w-4xl flex-col gap-10 border-t border-foreground/10 pt-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-foreground">
              Tools
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-foreground/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-foreground/70"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-foreground">
              Positioning
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {positioningTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-foreground/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-foreground/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href="/portfolio.pdf"
            download
            className="w-fit font-mono text-xs uppercase tracking-[0.15em] text-foreground hover:text-teal"
          >
            Download the portfolio &rarr;
          </a>
        </Reveal>
      </section>
    </>
  );
}
