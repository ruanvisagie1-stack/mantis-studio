import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ScrambleInText } from "@/components/scramble-in-text";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { positioningTags } from "@/lib/content";

export function AboutTeaser() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-start gap-8">
        <ScrambleInText
          as="p"
          text="Who We Are"
          className="font-mono text-xs uppercase tracking-[0.15em] text-foreground"
        />
        <ScrollRevealText
          as="blockquote"
          text="“Ten years reading fabrication drawings for a living changes how you look at a design file. Nothing ships until it holds up under inspection.”"
          className="font-display font-semibold text-3xl uppercase leading-tight tracking-tight text-foreground sm:text-4xl"
          granularity="char"
          scramble
        />

        <div className="flex flex-wrap gap-3">
          {positioningTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-foreground/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-foreground/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href="/about"
          className="font-mono text-xs uppercase tracking-[0.15em] text-foreground hover:text-teal"
        >
          Read the full story &rarr;
        </Link>
      </Reveal>
    </section>
  );
}
