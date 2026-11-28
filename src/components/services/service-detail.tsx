import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { LiquidImage } from "@/components/liquid-image";
import { ChapterIndex } from "@/components/services/chapter-index";
import { ServiceChapter, ServiceSteps, chapterId } from "@/components/services/service-chapter";
import { closingSectionClass, sectionKickerClass, sectionKickerDarkClass } from "@/lib/kicker";
import { ScrambleInText } from "@/components/scramble-in-text";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ContactCard } from "@/components/services/contact-card";
import type { Answer } from "@/lib/answers";
import { ProjectCard, type Project } from "@/components/services/project-card";
import type { GalleryItem } from "@/components/services/render-gallery";
import { RenderShowcase } from "@/components/services/render-showcase";
import { WorkGrid } from "@/components/work/work-grid";
import { RouterMachine } from "@/components/cables/router-machine";
import type { RouterId } from "@/lib/cables/routers";

const INTRO = "mt-6 max-w-2xl font-sans text-base text-foreground/80 sm:text-lg";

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
  /** Optional router machine in the title band, where the page cable
   *  starts (presets.ts). `side` is its side from lg; `className` sizes
   *  and aligns its column, so each page can place it differently. */
  router?: { id: RouterId; side: "left" | "right"; className: string };
  /** The closing contact card: only the Web Design page has it (owner,
   *  2026-11-27). */
  contact?: boolean;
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
    <section className="relative overflow-hidden bg-black pt-[90px] lg:min-h-[75svh] lg:pt-0">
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
  const [first, ...rest] = page.sections;
  const chapters = [...page.sections, ...(page.steps ? [page.steps] : [])].map(({ title }) => ({
    id: chapterId(title),
    title,
  }));
  return (
    <>
      {page.hero && <ServiceHero base={page.hero.base} alt={page.hero.alt} />}
      {/* With a hero above, the title band no longer has to clear the nav. */}
      <section className={`bg-hero px-gutter pb-16 ${page.hero ? "pt-16 sm:pt-20" : "pt-40 sm:pt-48"}`}>
        <div
          className={
            page.router
              ? `mx-auto flex max-w-6xl flex-col gap-10 lg:gap-16 ${page.router.side === "left" ? "lg:flex-row-reverse" : "lg:flex-row"}`
              : ""
          }
        >
          <Reveal className={`${page.router ? "min-w-0 flex-1" : "mx-auto"} max-w-3xl pr-8 sm:pr-0`}>
            {/* The boxed section label used on the other pages ("WHAT WE DO"),
              kept as the link back to Services. */}
            <Link href="/#services" className={`tap-target relative ${sectionKickerClass} transition-colors hover:bg-foreground/[0.12]`}>
              Services
            </Link>
            {/* Same entrance and scroll reveal as the home and Who We Are
              statements. */}
            <ScrambleInText
              as="h1"
              text={page.title}
              className="mt-6 block font-display font-normal text-4xl leading-tight tracking-[-0.03em] text-foreground sm:text-6xl"
            />
            {/* Without a hero the intro is in the first screen, where a scroll
              reveal would leave it dim until the visitor scrolls. */}
            {page.hero ? (
              <ScrollRevealText as="p" text={page.intro} className={INTRO} />
            ) : (
              <p className={INTRO}>{page.intro}</p>
            )}
          </Reveal>
          {page.router && (
            <div className={`shrink-0 ${page.router.className}`}>
              <RouterMachine id={page.router.id} className="w-full" />
            </div>
          )}
        </div>
      </section>

      {page.work && (
        <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
          {/* pr-8 below sm: the page cable's lane on phones, as below. */}
          <Reveal className="mx-auto max-w-6xl pr-8 sm:pr-0">
            <WorkGrid title={page.work.title} />
          </Reveal>
        </section>
      )}

      {page.gallery && (
        <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
          {/* pr-8 below sm: the page cable's lane on phones, as below. */}
          {/* 7xl, wider than the page's 6xl: the stack shares the row with
              its details panel and must stay at least as big as it was on
              its own (owner, 2026-11-28: "now too small"). */}
          <Reveal className="mx-auto max-w-7xl pr-8 sm:pr-0">
            <h2 className={`${sectionKickerDarkClass} mb-8`}>{page.gallery.title}</h2>
            <RenderShowcase items={page.gallery.items} />
          </Reveal>
        </section>
      )}

      {/* The text runs on the off-white body, like Home and Services; black
          is kept for the showcase bands above and the closing contact and
          footer (owner, 2026-11-27). From lg a sticky chapter index runs
          beside it (owner's pick, 2026-11-28). */}
      <section className="bg-background px-gutter py-24 text-foreground sm:py-32">
        {/* pr-8 below sm: a free lane for the page cable on phones. */}
        <div className="mx-auto max-w-6xl pr-8 sm:pr-0 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
          <ChapterIndex chapters={chapters} />
          <div className="mx-auto flex max-w-3xl flex-col gap-20 lg:mx-0 lg:max-w-none">
            {/* What the service is, then the proof (projects and the
                portfolio link), then the practical answers. */}
            {page.overview}
            {first && <ServiceChapter answer={first} number={1} />}

            {page.feature && (
              // From sm it breaks out of the text column to the page's 6xl
              // width; from lg it widens left over the index, covering it
              // while it passes.
              <div className="relative sm:left-1/2 sm:w-[calc(100vw-2*var(--gutter))] sm:max-w-6xl sm:-translate-x-1/2 lg:left-0 lg:z-10 lg:-ml-[18rem] lg:w-auto lg:max-w-none lg:translate-x-0 lg:bg-background">
                {page.feature}
              </div>
            )}

            {page.projects && (
              <Reveal className="flex flex-col gap-6">
                <h2 className="font-display font-medium text-2xl tracking-[-0.01em] text-foreground sm:text-3xl">
                  {page.projects.title}
                </h2>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {page.projects.items.map((project, i) => (
                    <ProjectCard key={project.name} project={project} index={i + 1} />
                  ))}
                </ul>
              </Reveal>
            )}

            {page.link && (
              <a
                href={page.link.href}
                {...(page.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="-mt-12 w-fit font-sans text-base text-foreground underline underline-offset-4 hover:text-brand-ink sm:text-lg"
              >
                {page.link.label}
              </a>
            )}

            {rest.map((section, i) => (
              <ServiceChapter key={section.title} answer={section} number={i + 2} />
            ))}

            {page.steps && (
              <ServiceSteps title={page.steps.title} items={page.steps.items} number={page.sections.length + 1} />
            )}
          </div>
        </div>
      </section>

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
}
