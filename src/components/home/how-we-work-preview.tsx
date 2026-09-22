import { Reveal } from "@/components/reveal";
import { HowWeWork } from "@/components/home/how-we-work";
import { processSteps } from "@/lib/content";

export function HowWeWorkPreview() {
  return (
    <section className="bg-background px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="font-display font-semibold text-4xl uppercase tracking-tight text-foreground sm:text-5xl">
            How We Work
          </h2>
          <p className="font-sans text-sm text-foreground/60 sm:text-base">
            A four-step process: understood before it&apos;s designed,
            structured before it&apos;s styled, shipped in verified pieces,
            and proven under real use.
          </p>
        </Reveal>

        <HowWeWork steps={processSteps} />
      </div>
    </section>
  );
}
