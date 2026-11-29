import { ScrambleInText } from "@/components/scramble-in-text";
import { ContactIcons } from "@/components/contact-icons";
import { ContactForm } from "@/components/contact-form";
import { SignalRings } from "@/components/services/field-graphics";

// The Services closing CTA in the same card language as the "Also
// Available" field cards (field-card.tsx), inverted for the black closing
// section: a pure white card (#FFFFFF, since the `white` token is the
// off-white), a small tag at the top, a thin-line graphic (rings spreading
// from one point) bleeding off the right edge, and a bullet label over the
// headline and the Email / WhatsApp buttons.
export function ContactCard() {
  return (
    <div className="group relative flex min-h-[26rem] flex-col overflow-hidden rounded-[20px] bg-box p-6 text-foreground sm:min-h-[24rem] sm:p-10">
      <span className="relative font-sans text-sm tracking-[-0.01em] text-black-700">
        Next step
      </span>

      {/* Phones: a band under the tag. From sm: the right-hand 55%, full
          height, so the rings sit beside the copy rather than behind it. */}
      <div className="pointer-events-none absolute inset-x-0 top-12 h-44 text-foreground sm:inset-y-0 sm:left-auto sm:top-0 sm:h-auto sm:w-[55%]">
        <SignalRings />
      </div>

      <div className="relative mt-auto pt-52 sm:pt-0">
        <p className="flex items-center gap-2 font-sans text-sm tracking-[-0.01em] text-black-700">
          <span aria-hidden className="size-1 shrink-0 bg-brand" />
          Contact
        </p>
        <ScrambleInText
          as="h2"
          text="Let’s talk about your project."
          className="mt-4 block max-w-xl font-display text-3xl font-normal leading-tight tracking-[-0.03em] sm:text-5xl"
        />
        <ContactForm tone="light" className="mt-8" />
        <ContactIcons tone="light" className="mt-8" />
      </div>
    </div>
  );
}
