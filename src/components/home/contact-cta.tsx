import { ScrambleInText } from "@/components/scramble-in-text";
import { Reveal } from "@/components/reveal";
import { ContactIcons } from "@/components/contact-icons";
import { ContactForm } from "@/components/contact-form";

export function ContactCta() {
  return (
    <section
      id="contact"
      // Rendered at the top of the footer band on the home page (SiteFooter
      // passes it to FooterBand as `lead`), so it shares the band's Moss.
      // Short bottom padding so the footer content follows the buttons closely.
      className="relative px-gutter pb-8 pt-24 text-background sm:pb-10 sm:pt-32"
    >
      {/* Heading and buttons sit on the page's content column
          (px-gutter, max-w-6xl), the same as the footer content below
          (footer-band.tsx), so the two line up. */}
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative flex max-w-4xl flex-col gap-10">
          <ScrambleInText
            as="h2"
            text="Have a project worth building to spec?"
            className="max-w-2xl font-display font-normal text-4xl leading-[0.95] tracking-[-0.03em] sm:text-6xl"
          />

          {/* The form first; email and WhatsApp stay for those who prefer them. */}
          <ContactForm tone="dark" />
          <ContactIcons />
        </Reveal>
      </div>
    </section>
  );
}
