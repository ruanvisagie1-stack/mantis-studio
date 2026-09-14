import { Reveal } from "@/components/reveal";
import { TypewriterHeading } from "@/components/typewriter-heading";

export function Positioning() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage">
          The Approach
        </p>
        <TypewriterHeading
          as="p"
          text="A decade auditing fabrication floors taught one thing: good work survives inspection. That standard now applies to interfaces instead of steel."
          className="mt-6 font-display text-3xl uppercase leading-tight tracking-tight text-cream [word-spacing:0.25em] sm:text-4xl"
        />
      </Reveal>
    </section>
  );
}
