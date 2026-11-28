import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { PALETTE } from "@/lib/palette";
import { closingSectionClass, sectionKickerClass } from "@/lib/kicker";
import { Reveal } from "@/components/reveal";
import { ExplodedStack } from "@/components/services/exploded-stack";
import { RouterMachine } from "@/components/cables/router-machine";
import { FieldCard } from "@/components/services/field-card";
import { fieldGraphics } from "@/components/services/field-graphics";
import { SwitchOn } from "@/components/services/switch-on";
import { primaryServices, secondaryServices } from "@/lib/content";
import { LiquidImage } from "@/components/liquid-image";
import { AnswerBlock } from "@/components/answer-block";
import { costAnswer, whereAnswer, whoAnswer } from "@/lib/answers";
import { faqJsonLd } from "@/lib/faq-json-ld";
import { WebPageJsonLd } from "@/components/web-page-json-ld";

// The three answers shown below, as FAQ markup for AI search (geo audit, 2026-11-27).
const servicesFaq = faqJsonLd([
  { question: costAnswer.title, answer: costAnswer },
  { question: "Where does Mantis Studio work?", answer: whereAnswer },
  { question: "Who does Mantis Studio work with?", answer: whoAnswer },
]);

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services | Mantis Studio",
  description:
    "Web design, web development, product design, UI/UX design, AI agents and automation, and 3D, AI visuals and renders, plus project management, QA/QC, and ISO client audits.",
};

// The page opens on a black hero, so the mobile status bar matches it.
export const viewport: Viewport = { themeColor: PALETTE.black };


export default function ServicesPage() {
  return (
    <>
      <WebPageJsonLd path="/services" name="Services" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: servicesFaq }} />
      {/* Hero: a 21:9 still (docs/services-hero-prompt.md): a lightbox
          pavilion in a dark hall, the green mantis on its black end panel
          and "Mantis Studio Services" along its side. From lg it covers
          the 75svh band, weighted slightly left of centre. Below lg a
          cover crop would cut away the mantis and the headline, so the
          whole 21:9 image shows at full width under the nav instead. It is the
          page's first paint, so it loads eagerly at high priority. The
          lettering is part of the image, so the h1 stays for screen
          readers and search, and the alt text carries the scene. */}
      <section className="relative overflow-hidden bg-black pt-[90px] lg:min-h-[75svh] lg:pt-0">
        <h1 className="sr-only">Services</h1>
        {/* Greyscale until the pointer paints the colour back in
            (components/liquid-image.tsx). */}
        <LiquidImage
          src="/services/hero-1440.webp"
          srcSet="/services/hero-900.webp 900w, /services/hero-1440.webp 1440w, /services/hero-2560.webp 2560w"
          // Reason: from lg, when the band is narrower than 21:9 the image
          // is scaled to its height, so it renders wider than the
          // viewport: ~177vh (75vh x 2.36) rather than 100vw.
          sizes="(min-width: 1024px) and (max-aspect-ratio: 2357/1000) 177vh, 100vw"
          alt="A glowing lightbox pavilion in a dark industrial hall. Its black end panel shows a large green praying mantis with raised orange-red forelegs beside a small Mantis.Studio wordmark; its long white side reads Mantis Studio Services in bold black type."
          fetchPriority="high"
          decoding="async"
          className="relative block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[40%_50%]"
        />
      </section>

      <section id="core-services" className="bg-background px-gutter py-16 sm:py-20">
        {/* Wider than the other sections on this page (max-w-6xl, not
            max-w-4xl): the router, the stack and its brief rail share the
            row. */}
        {/* Router 2 on the left, the exploded services diagram and its
            labels on the right: the page's cable starts at the router
            (presets.ts). On phones the router sits above the diagram. The router is kept out of the Reveal: a
            transformed ancestor would move it under its own cable tail. */}
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          {/* The exploded diagram is a tall scroll track, so from lg the
              router rides alongside it (sticky) and stays level with the
              pinned plates. */}
          <RouterMachine id="router-2" sticky className="mx-auto w-[78%] max-w-sm lg:w-full lg:max-w-md lg:self-stretch" />
          <Reveal className="mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-none">
            {/* The section's heading for screen readers and page outlines
                (h1 Services > h2 Core services > h3 per layer); the stack
                itself is the visual heading. */}
            <h2 className="sr-only">Core services</h2>
            <p className="text-left font-mono text-xs uppercase tracking-[0.15em] text-foreground/70">
              Scroll through each layer
            </p>
            <ExplodedStack services={primaryServices} />
          </Reveal>
        </div>
      </section>

      {/* Off-white, so the black field cards read as objects on the page
          (the reference's dark-on-light), and the page still ends in one
          black field: closing section, then footer. A hairline at the
          content width separates it from the layer stack above. */}
      <section id="also-available" className="relative bg-background px-gutter pb-24 text-foreground sm:pb-32">
        <Reveal className="relative mx-auto max-w-6xl border-t border-foreground/10 pt-16 sm:pt-20">
          <h2 className={sectionKickerClass}>Also Available</h2>
          {/* Reason: from md the intro runs to the middle card's right
              edge (two of three columns plus one gap-3) so the section
              reads balanced without breaking the page's left alignment. */}
          <p className="mt-6 max-w-2xl font-sans text-sm text-foreground/70 sm:text-base md:max-w-[calc((200%-0.75rem)/3)]">
            Carried over from 14 years running QA/QC on a fabrication
            floor: the same discipline applied to delivery, not just
            design. Read more on the{" "}
            <Link href="/about" className="text-foreground underline underline-offset-4 hover:text-brand-ink">
              About
            </Link>{" "}
            page.
          </p>

          <ul className="mt-12 grid gap-3 md:grid-cols-3">
            {secondaryServices.map((service, index) => (
              <FieldCard
                key={service.title}
                index={index + 1}
                service={service}
                Graphic={fieldGraphics[index % fieldGraphics.length]}
              />
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Plain answers to the cost and area questions customers ask Google
          (lib/answers.ts, approved copy C3 and C5). Same off-white and
          hairline as Also Available, so it reads as part of that band. */}
      <section className="bg-background px-gutter pb-24 text-foreground sm:pb-32">
        {/* pr-8 below sm: leaves the page cable a free lane at the right
            edge on phones, so it doesn't cut through the headings. */}
        <Reveal className="mx-auto grid max-w-6xl gap-12 border-t border-foreground/10 pr-8 pt-16 sm:pr-0 sm:pt-20 md:grid-cols-3">
          <AnswerBlock answer={costAnswer} />
          <AnswerBlock answer={whereAnswer} />
          <AnswerBlock answer={whoAnswer} />
          {/* The web design and development page, linked by name so people
              and Google can find it (it has no other way in but the menu). */}
          <p className="font-sans text-base text-foreground md:col-span-3 sm:text-lg">
            Everything on prices, timelines and how a website project runs:{" "}
            <Link
              href="/services/web-design-and-development"
              className="underline underline-offset-4 hover:text-brand-ink"
            >
              Web Design and Development in Johannesburg →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* "Switch it on": the robot mantis's eyes light on the visitor's
          press, leading into the closing CTA. Black, so the eyes' glow has
          somewhere to spread and the page's black field begins here. The
          video runs full bleed (no side padding here); SwitchOn puts its
          pill and statement back on the page's content column. */}
      {/* No top padding: the video meets the off-white section above
          directly. overflow-hidden clips the eyes' glow at that edge, so it
          only spreads into the black below. Not in a Reveal: its slide-up
          would open a black strip above the video while it plays in. */}
      <section className={`${closingSectionClass} overflow-hidden`}>
        <SwitchOn />
      </section>

      {/* The closing contact card now lives only on the Web Design page
          (owner, 2026-11-27). */}
    </>
  );
}
