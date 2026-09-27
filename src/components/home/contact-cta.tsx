import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ContactIcons } from "@/components/contact-icons";

export function ContactCta() {
  return (
    <section
      id="contact"
      // Rendered at the top of the footer band on the home page (SiteFooter
      // passes it to MachineBay as `lead`), so it shares the band's black
      // and the server rises beside it. Short bottom padding so the footer
      // content follows the buttons closely.
      className="relative px-6 pb-8 pt-24 text-background sm:px-10 sm:pb-10 sm:pt-32"
    >
      {/* Heading and buttons sit on the page's content column (px-6 /
          sm:px-10 gutter, max-w-6xl), the same as the footer content below
          (FooterContent in cables/machine-bay.tsx), so the two line up. */}
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative flex max-w-4xl flex-col gap-10">
          <ScrollRevealText
            as="h2"
            text="Have a project worth building to spec?"
            className="max-w-2xl font-display font-normal text-4xl leading-[0.95] tracking-[-0.03em] sm:text-6xl"
          />

          <ContactIcons />
        </Reveal>
      </div>
    </section>
  );
}
