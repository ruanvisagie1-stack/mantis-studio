import { ScrollRevealText } from "@/components/scroll-reveal-text";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { closingSectionClass, sectionKickerClass } from "@/lib/kicker";
import { ScrambleInText } from "@/components/scramble-in-text";
import { CASE_STUDIES, CLIENT_LOGOS, caseStudyHref, type CaseStudy } from "@/lib/case-studies";
import { CaseSectionBlock, FRAME, ShotImage } from "./case-sections";

// One Product & UX case study, laid out like a project brief: a full-width
// header (name, client, facts, then goal / challenge / outcome side by
// side), the cover, then the visuals, then the next project on black. The brief used to be pinned beside the visuals,
// but it was taller than most screens and hid its own outcome (owner,
// 2026-11-27); the old layout is in backup/before-case-header/.

const LABEL = "font-sans text-sm tracking-[-0.01em]";

function ClientChip({ study }: { study: CaseStudy }) {
  const client = study.facts.find((fact) => fact.label === "Client")?.value;
  const logo = client ? CLIENT_LOGOS[client] : undefined;
  if (!client || !logo) return null;
  return (
    // Even inset on both ends (pl-5 / pr-6) keeps wide wordmarks clear of the pill's curve.
    <p className="flex w-fit items-center gap-4 rounded-full bg-foreground py-2.5 pl-5 pr-6 text-background">
      {/* The logos are white marks, so they sit on the dark chip. */}
      {/* A tall stacked mark (Mantis) needs more height than a wordmark to stay legible. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        className={`w-auto ${logo.height > logo.width ? "-my-1 h-10" : "h-7"}`}
      />
      <span aria-hidden className="h-8 w-px bg-background/15" />
      <span className="flex flex-col">
        <span className={`${LABEL} text-xs text-on-moss-700`}>Client</span>
        <span className="font-sans text-sm">{client}</span>
      </span>
    </p>
  );
}

function Header({ study }: { study: CaseStudy }) {
  const brief = [
    { label: "Goal", text: study.goal },
    { label: "Challenge", text: study.challenge },
    { label: "Outcome", text: study.outcome },
  ];
  return (
    <header className="flex flex-col gap-14">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-20">
        <div className="flex flex-col gap-6">
          <Link
            href="/services/product-and-ux-design"
            className={`tap-target relative ${sectionKickerClass} transition-colors hover:bg-foreground/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ring`}
          >
            ← Product &amp; UX Design
          </Link>
          <ScrambleInText
            as="h1"
            text={study.name}
            className="font-display text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl"
          />
          {/* The page's one key line (text motion rule, scroll-reveal-text.tsx). */}
          <ScrollRevealText as="p" text={study.title} className="max-w-xl font-sans text-xl leading-[1.45] text-black-700 sm:text-2xl" />
          <ClientChip study={study} />
        </div>

        <dl className="flex flex-col self-end border-b border-foreground/10">
          {study.facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-foreground/10 py-3">
              <dt className={`${LABEL} text-xs text-black-700`}>{fact.label}</dt>
              <dd className={`${LABEL} text-xs leading-relaxed text-foreground`}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid gap-10 border-t border-foreground/10 pt-10 md:grid-cols-3 md:gap-8">
        {brief.map((item, i) => (
          <div key={item.label} className="flex flex-col gap-3">
            <h2 className={`${LABEL} flex items-center gap-2 text-black-700`}>
              <span aria-hidden className="size-1.5 bg-brand" />
              0{i + 1} {item.label}
            </h2>
            <p className="font-sans text-base leading-relaxed text-black-700">{item.text}</p>
          </div>
        ))}
      </div>
    </header>
  );
}

function Cover({ study }: { study: CaseStudy }) {
  // Device mockups (bare) float on a white panel; a flat screen gets the frame.
  const mockup = study.cover.bare;
  return (
    <div className="flex flex-col gap-3">
      {study.note && (
        <p className={`${LABEL} w-fit rounded-full bg-foreground px-3.5 py-1.5 text-background`}>{study.note}</p>
      )}
      {mockup ? (
        <div className="flex items-center justify-center rounded-[20px] bg-box px-6 py-10 sm:px-12 sm:py-16">
          <ShotImage shot={study.cover} className="max-h-[36rem] w-auto max-w-full object-contain" />
        </div>
      ) : (
        <div className={FRAME}>
          <ShotImage shot={study.cover} />
        </div>
      )}
    </div>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const at = CASE_STUDIES.indexOf(study);
  const next = CASE_STUDIES[(at + 1) % CASE_STUDIES.length];
  return (
    <>
      <section className="bg-hero px-gutter pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className="mx-auto flex max-w-6xl flex-col gap-24 sm:gap-32">
          <Header study={study} />
          <Reveal>
            <Cover study={study} />
          </Reveal>
          {study.sections.map((section, i) => (
            <Reveal key={section.kind + i}>
              <CaseSectionBlock section={section} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-24">
          <Link href={caseStudyHref(next.slug)} className="group flex flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand">
            <span className={`${LABEL} text-on-moss-500`}>Next project</span>
            <span className="flex flex-wrap items-baseline justify-between gap-4 border-b border-background/20 pb-8">
              <span className="font-display text-4xl tracking-[-0.03em] transition-colors group-hover:text-brand sm:text-7xl">
                {next.name}
              </span>
              <span className="font-sans text-base text-on-moss-700 sm:text-lg">
                {next.title}{" "}
                <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
