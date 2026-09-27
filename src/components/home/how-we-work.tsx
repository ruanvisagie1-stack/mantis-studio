import { Reveal } from "@/components/reveal";
import { ProcessShape, type ProcessShapeVariant } from "@/components/home/process-shape";
import type { ProcessStep } from "@/lib/content";
import { GLASS_LIGHT } from "@/lib/glass";

type HowWeWorkProps = {
  steps: ProcessStep[];
};

// Fixed order matching processSteps in content.ts (Align/Design/Build/Support).
const shapeVariants: ProcessShapeVariant[] = ["fan", "rotate", "cascade", "spiral"];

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

          <ProcessShape variant={shapeVariants[i]} className="max-w-[8rem] sm:max-w-[9rem]" />

          <h3 className="font-display font-medium text-xl tracking-[-0.01em] text-foreground sm:text-2xl">
            {step.title}
          </h3>
          <p className="max-w-[16rem] font-sans text-sm text-foreground/70">{step.description}</p>
        </Reveal>
      ))}
    </div>
  );
}
