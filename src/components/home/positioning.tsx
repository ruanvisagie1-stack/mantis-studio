import { Reveal } from "@/components/reveal";
import { ScrambleInText } from "@/components/scramble-in-text";
import { ScrollRevealText } from "@/components/scroll-reveal-text";

export function Positioning() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <ScrambleInText
          as="p"
          text="The Approach"
          className="font-mono text-xs uppercase tracking-[0.15em] text-foreground"
        />
        <ScrollRevealText
          as="p"
          text="Fewer hands, fewer handoffs: one person who understands the whole idea, from first sketch to what actually ships."
          className="mt-6 font-sans text-2xl leading-snug text-foreground sm:text-3xl"
          granularity="char"
          scramble
        />
      </Reveal>
    </section>
  );
}
