import { Reveal } from "@/components/reveal";
import { ScrambleInText } from "@/components/scramble-in-text";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { sectionKickerDarkClass } from "@/lib/kicker";

// The Approach as a big statement after saapro.ae (owner, 2026-11-29):
// Sprout on Moss, regular weight, tight leading and tracking, full content
// width, the words lighting up left to right as you scroll. The hero's
// mantis head wipe ends in Moss, so this band picks up where it leaves off
// (-mt-px hides the hairline a fractional hero height can leave).
export function Positioning() {
  return (
    <section className="relative -mt-px bg-moss px-gutter py-24 sm:py-32">
      <Reveal className="mx-auto max-w-6xl">
        {/* The section's only heading, so an h2 that assembles in like the other section pills. */}
        <ScrambleInText as="h2" text="The Approach" className={sectionKickerDarkClass} />
        <ScrollRevealText
          as="p"
          granularity="word"
          scramble={false}
          dimOpacity={0.25}
          text="Fewer hands, fewer handoffs: one person who understands the whole idea, from first sketch to what actually ships."
          className="mt-8 font-sans text-[2.125rem] font-normal leading-[1.1] tracking-[-0.04em] text-sprout sm:text-5xl lg:text-[3.8rem]"
        />
      </Reveal>
    </section>
  );
}
