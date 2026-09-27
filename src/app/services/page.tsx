import Link from "next/link";
import type { Metadata } from "next";
import { closingSectionClass, sectionKickerClass } from "@/lib/kicker";
import { Reveal } from "@/components/reveal";
import { LayerStack } from "@/components/services/layer-stack";
import { RouterMachine } from "@/components/cables/router-machine";
import { FieldCard } from "@/components/services/field-card";
import { fieldGraphics } from "@/components/services/field-graphics";
import { SwitchOn } from "@/components/services/switch-on";
import { ContactCard } from "@/components/services/contact-card";
import { primaryServices, secondaryServices } from "@/lib/content";
import { LiquidImage } from "@/components/liquid-image";

export const metadata: Metadata = {
  title: "Services | Mantis Studio",
  description:
    "Web design, web development, product design, UI/UX design, agentic experience design, and 3D renders, plus project management, QA/QC, and ISO client audits.",
};


export default function ServicesPage() {
  return (
    <>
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
          src="/services/hero-1440.jpg"
          srcSet="/services/hero-900.jpg 900w, /services/hero-1440.jpg 1440w, /services/hero-2560.jpg 2560w"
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

      <section className="bg-background px-6 py-16 sm:px-10 sm:py-20">
        {/* Wider than the other sections on this page (max-w-6xl, not
            max-w-4xl): the router, the stack and its brief rail share the
            row. */}
        {/* Router 2 on the left, the layer stack and its brief rail on the
            right: the page's cable starts at the router (presets.ts). The
            stack keeps its briefs in the right-hand rail at every width
            (`rail`) so none lands on the router. On phones the router sits
            above the stack. The router is kept out of the Reveal: a
            transformed ancestor would move it under its own cable tail. */}
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          {/* lg:self-center overrides the router's default self-start so
              it sits level with the stack instead of riding above it. */}
          <RouterMachine id="router-2" className="mx-auto w-[78%] max-w-sm lg:w-full lg:max-w-md lg:self-center" />
          <Reveal className="mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-none">
            {/* The section's heading for screen readers and page outlines
                (h1 Services > h2 Core services > h3 per layer); the stack
                itself is the visual heading. */}
            <h2 className="sr-only">Core services</h2>
            {/* Reason: from lg the hint is centred on the stack's own axis
                (300px = FULL_W in layer-stack.tsx); flex centring lets the
                slightly wider line overhang both sides evenly. */}
            <p className="text-left font-mono text-xs uppercase tracking-[0.15em] text-foreground/70 lg:flex lg:w-[300px] lg:justify-center lg:whitespace-nowrap">
              Explore each layer
            </p>
            <LayerStack services={primaryServices} rail />
          </Reveal>
        </div>
      </section>

      {/* Off-white, so the black field cards read as objects on the page
          (the reference's dark-on-light), and the page still ends in one
          black field: closing section, then footer. A hairline at the
          content width separates it from the layer stack above. */}
      <section className="relative bg-background px-6 pb-24 text-foreground sm:px-10 sm:pb-32">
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

      {/* Closing CTA as a white card in the "Also Available" card
          language (components/services/contact-card.tsx), on the black
          that runs on into the footer. */}
      <section className={`${closingSectionClass} px-6 py-24 sm:px-10 sm:py-32`}>
        <Reveal className="mx-auto max-w-6xl">
          <ContactCard />
        </Reveal>
      </section>
    </>
  );
}
