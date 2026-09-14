import { Reveal } from "@/components/reveal";
import { HowWeWork } from "@/components/home/how-we-work";
import { processSteps } from "@/lib/content";

export function HowWeWorkPreview() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex flex-col gap-6">
          <h2 className="font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl">
            How We Work
          </h2>
          <p className="max-w-xl font-sans text-sm text-cream/60 sm:text-base">
            A four-step process built on the same instinct as a fabrication
            floor: nothing moves to the next stage until it holds up under
            inspection.
          </p>
        </Reveal>

        <HowWeWork steps={processSteps} />
      </div>
    </section>
  );
}
