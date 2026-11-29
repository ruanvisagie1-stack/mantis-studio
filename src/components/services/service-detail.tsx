import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { LiquidImage } from "@/components/liquid-image";
import { StackHold } from "@/components/services/stack-box";
import {
  ServiceChapter,
  ServiceSteps,
  chapterId,
} from "@/components/services/service-chapter";
import { closingSectionClass, sectionKickerClass } from "@/lib/kicker";
import { ScrambleInText, StillText } from "@/components/scramble-in-text";
import { ScrollWipeText } from "@/components/scroll-wipe-text";
import { ContactCard } from "@/components/services/contact-card";
import type { Answer } from "@/lib/answers";
import { ProjectCard, type Project } from "@/components/services/project-card";
import type { GalleryItem } from "@/components/services/render-gallery";
import { RenderShowcase } from "@/components/services/render-showcase";
import { WorkGrid } from "@/components/work/work-grid";
import { OtherServices } from "@/components/services/other-services";

// The intro sits in the boxes' copy column (stack-box.tsx: index, copy,
// shape) so it starts on the same line as every box title and copy below
// (measured: x=456 at 1440px, all three); it is not centred.
// One text style for both paragraphs (owner, 2026-11-29: no lead in a
// second size and grey): 18px on phones, 20px from sm, full ink, 1.55
// line-height, a ~60-character measure, and 24px between paragraphs, a
// line and a bit, so they read as one block. Spacing after Refactoring UI:
// 96px under the statement, 160px to the next section, so it belongs to
// the statement ("avoid ambiguous spacing").
const INTRO_ROW =
  "mt-16 flex flex-col gap-6 sm:mt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)_9rem] lg:items-baseline lg:gap-x-10 lg:gap-y-6 lg:px-8";
// The intro's label (owner, 2026-11-29): the left column was empty beside
// the intro, so it read as floating or centred. "Overview" sits there in
// the box numbers' type, on the intro's first baseline, so the intro is
// anchored to the same grid as the boxes below. Desktop only: on phones
// the intro already starts on the page's left edge.
const INTRO_LABEL =
  "hidden font-sans text-sm tracking-[-0.01em] text-foreground lg:col-start-1 lg:row-start-1 lg:block";
const INTRO =
  "max-w-[36rem] text-pretty font-sans text-lg leading-[1.55] tracking-[-0.01em] text-foreground sm:text-xl lg:col-start-2";

/** The intro's first sentence and the rest. */
function splitIntro(intro: string): [string, string] {
  const end = intro.indexOf(". ");
  return end < 0
    ? [intro, ""]
    : [intro.slice(0, end + 1), intro.slice(end + 2)];
}

export type ServiceDetail = {
  title: string;
  intro: string;
  sections: Answer[];
  /** Optional numbered steps, shown after the sections. */
  steps?: { title: string; items: string[] };
  /** Optional project cards, shown after the first section with `link`. */
  projects?: { title: string; items: Project[] };
  /** Optional case study grid (work-grid.tsx), its own wide black band
   *  under the title. */
  work?: { title: string };
  /** Optional image gallery, its own wide black band under the title. */
  gallery?: { title: string; items: GalleryItem[] };
  /** Optional link after the sections, e.g. a portfolio PDF. */
  link?: { href: string; label: string; external?: boolean };
  /** Optional 21:9 hero still: `base` + "-900/-1440/-2560.webp" (the .jpg
   *  sources sit beside them; WebP is about a third of the size). */
  hero?: { base: string; alt: string };
  /** The closing contact card: only the Web Design page has it (owner,
   *  2026-11-27). */
  contact?: boolean;
  /** Title of a section to move to the very end, after the steps (owner,
   *  2026-11-29: Web Design's long "Where we work" broke the stack's
   *  rhythm mid-page). */
  lastChapter?: string;
  /** First shape (stack-shapes.tsx) of the page's boxes; Quality has its own. */
  shapeStart?: number;
  /** Optional piece above the first section, e.g. the Quality page's
   *  "Also Available" cards (also-available-cards.tsx). */
  overview?: ReactNode;
  /** Optional wide interactive piece after the first section, e.g. the AI
   *  page's agent flow (agent-flow.tsx). */
  feature?: ReactNode;
};

/** The page's 21:9 hero, laid out like the Services and Who We Are heroes:
 *  from lg it covers a 75svh band, below lg the whole image shows at full
 *  width under the nav. First paint, so it loads eagerly. */
function ServiceHero({ base, alt }: { base: string; alt: string }) {
  return (
    <section className="relative overflow-hidden bg-moss pt-[90px] lg:min-h-[75svh] lg:pt-0">
      {/* Greyscale until the pointer paints the colour back in. */}
      <LiquidImage
        src={`${base}-1440.webp`}
        srcSet={`${base}-900.webp 900w, ${base}-1440.webp 1440w, ${base}-2560.webp 2560w`}
        // Reason: from lg the band is scaled to its height when narrower
        // than 21:9, so it renders ~177vh wide (75vh x 2.36), as on Services.
        sizes="(min-width: 1024px) and (max-aspect-ratio: 2357/1000) 177vh, 100vw"
        alt={alt}
        fetchPriority="high"
        decoding="async"
        // The screen sits left of centre in the still, so the crop leans left.
        className="relative block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[40%_50%]"
      />
    </section>
  );
}

/** A plain text service page (Web Design, Web Development), laid out like
 *  the Privacy Policy: a light title band, then the detail on black running
 *  into the footer. Text first, so Google and its AI answers can read it. */
export function ServiceDetailPage({ page }: { page: ServiceDetail }) {
  const tail = page.sections.find(
    (section) => section.title === page.lastChapter,
  );
  const sections = page.sections.filter((section) => section !== tail);
  const [first, ...rest] = sections;
  const chapters = [
    ...sections,
    ...(page.steps ? [page.steps] : []),
    ...(tail ? [tail] : []),
  ].map(({ title }) => ({
    id: chapterId(title),
    title,
  }));
  // Every service page: chapters as Saapro-style boxes that stack as you
  // scroll (owner, 2026-11-29: first the Web Design page, then all).
  const stack = { total: chapters.length, shapeStart: page.shapeStart };
  const [introLead, introRest] = splitIntro(page.intro);
  // A wide piece after the first box ends its pile (stack-box.tsx).
  const split = Boolean(page.feature || page.projects);
  const content = (
    <>
      {page.hero && <ServiceHero base={page.hero.base} alt={page.hero.alt} />}
      {/* With a hero above, the title band no longer has to clear the nav. */}
      <section
        className={`bg-hero px-gutter pb-24 sm:pb-32 lg:pb-40 ${page.hero ? "pt-16 sm:pt-20" : "pt-40 sm:pt-48"}`}
      >
        <Reveal className="mx-auto max-w-6xl">
          {/* The boxed section label used on the other pages ("WHAT WE DO"),
              kept as the link back to Services. */}
          <Link
            href="/#services"
            className={`tap-target relative ${sectionKickerClass} transition-colors hover:bg-foreground/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ring`}
          >
            Services
          </Link>
          {/* The opening statement (owner, 2026-11-29: one per service,
                Johannesburg on Web Design only) is the page's one text
                effect, Saapro's statement wipe; the intro under it is plain. */}
          <ScrollWipeText
            as="h1"
            text={page.title}
            maskClassName="bg-hero"
            className="mt-6 max-w-5xl text-pretty font-display text-[2rem] font-normal leading-[1.1] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[clamp(3.25rem,4.2vw,4.5rem)]"
          />
          <div className={INTRO_ROW}>
            <p aria-hidden className={INTRO_LABEL}>Overview</p>
            <p className={`${INTRO} lg:row-start-1`}>{introLead}</p>
            {introRest && <p className={INTRO}>{introRest}</p>}
          </div>
        </Reveal>
      </section>

      {page.work && (
        <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
          <Reveal className="mx-auto max-w-6xl">
            <WorkGrid title={page.work.title} />
          </Reveal>
        </section>
      )}

      {page.gallery && (
        <section className="bg-background pt-24 text-foreground sm:pt-32">
          {/* On the off-white like the other service pages (owner, 2026-11-29: was black).
              The heading keeps the page column; the showcase's stage runs edge to edge. */}
          <div className="px-gutter">
            <Reveal className="mx-auto max-w-7xl">
              <ScrambleInText
                as="h2"
                text={page.gallery.title}
                className={`${sectionKickerClass} mb-8`}
              />
            </Reveal>
          </div>
          <RenderShowcase items={page.gallery.items} />
        </section>
      )}

      {/* The text runs on the off-white body, like Home and Services; black
          is kept for the showcase bands above and the closing contact and
          footer (owner, 2026-11-27). From lg a sticky chapter index runs
          beside it (owner's pick, 2026-11-28). */}
      <section className="bg-background px-gutter py-24 text-foreground sm:py-32">
        {/* Stacked chapters run the page's full width as Saapro's long
            boxes, without the chapter marker (owner, 2026-11-29). */}
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5">
            {/* What the service is, then the proof (projects and the
                portfolio link), then the practical answers. */}
            {page.overview}
            {split && first && (
              <div className="flex flex-col gap-5">
                <ServiceChapter answer={first} number={1} stack={stack} />
              </div>
            )}

            {page.feature && (
              // From sm it breaks out of the text column to the page's 6xl
              // width; from lg it widens left over the index, covering it
              // while it passes.
              <div className="relative my-16">{page.feature}</div>
            )}

            {page.projects && (
              <Reveal className="flex flex-col gap-6">
                <ScrambleInText
                  as="h2"
                  text={page.projects.title}
                  className="font-display text-3xl font-normal tracking-[-0.02em] text-foreground sm:text-4xl"
                />
                <ul className="grid gap-3 sm:grid-cols-3">
                  {page.projects.items.map((project, i) => (
                    <ProjectCard
                      key={project.name}
                      project={project}
                      index={i + 1}
                    />
                  ))}
                </ul>
              </Reveal>
            )}

            <div className="flex flex-col gap-5">
              {!split && first && (
                <ServiceChapter answer={first} number={1} stack={stack} />
              )}
              {rest.map((section, i) => (
                <ServiceChapter
                  key={section.title}
                  answer={section}
                  number={i + 2}
                  stack={stack}
                />
              ))}
              {page.steps && (
                <ServiceSteps
                  title={page.steps.title}
                  items={page.steps.items}
                  number={sections.length + 1}
                  stack={stack}
                />
              )}
              {tail && (
                <ServiceChapter
                  answer={tail}
                  number={chapters.length}
                  stack={stack}
                />
              )}
              <StackHold />
            </div>
            {page.link && (
              <a
                href={page.link.href}
                {...(page.link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-12 w-fit font-sans text-base text-foreground underline underline-offset-4 hover:text-brand-ink sm:text-lg"
              >
                {page.link.label}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Every service page ends with the others (owner, 2026-11-29). */}
      <OtherServices />

      {/* The page's one contact block: the Services closing card (email and
          WhatsApp), on the black that runs on into the footer. */}
      {page.contact && (
        <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
          <Reveal className="mx-auto max-w-6xl">
            <ContactCard />
          </Reveal>
        </section>
      )}
    </>
  );
  // One text effect per page, its title; every other heading is still.
  return <StillText>{content}</StillText>;
}
