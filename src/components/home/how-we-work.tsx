import { Reveal } from "@/components/reveal";
import { HairlineFigure, type HairlineFigureName } from "@/components/home/hairline-figure";
import type { ProcessStep } from "@/lib/content";
import { GLASS_LIGHT } from "@/lib/glass";

type HowWeWorkProps = {
  steps: ProcessStep[];
};

// Fixed order matching processSteps in content.ts (Align/Design/Build/Support).
// Each step's figure (2026-10-21, replacing the flat octagon icons of
// process-shape.tsx) is an isometric line drawing that answers the pointer:
// knobs that turn to agree, a parallel rule drawing the next line, slices
// riding through a checking gate, a monitor watching a heartbeat.
const FIGURES: HairlineFigureName[] = ["dials", "drafting", "gate", "monitor"];

// Each step sits on a frosted glass card (lib/glass.ts), so the page
// cables running behind this section soften into a blur under the copy
// and shapes instead of crossing them sharply.
const GLASS_CARD = `h-full rounded-[14px] px-4 py-8 sm:px-5 ${GLASS_LIGHT}`;

export function HowWeWork({ steps }: HowWeWorkProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
      {steps.map((step, i) => (
        <Reveal
          key={step.title}
          className={`flex flex-col items-center gap-6 text-center ${GLASS_CARD}`}
          delay={i * 0.08}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-ink" />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-foreground/70">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          <HairlineFigure name={FIGURES[i]} className="max-w-[15rem]" />

          <h3 className="font-display font-medium text-xl tracking-[-0.01em] text-foreground sm:text-2xl">
            {step.title}
          </h3>
          <p className="max-w-[16rem] font-sans text-sm text-foreground/70">{step.description}</p>
        </Reveal>
      ))}
    </div>
  );
}
