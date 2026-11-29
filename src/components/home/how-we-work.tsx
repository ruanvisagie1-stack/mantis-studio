"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ScrollTrigger } from "@/lib/gsap";
import type { ProcessStep } from "@/lib/content";

// Align, Design, Build, Support after brilean.com's "How we work" (owner,
// 2026-11-29; was four boxes with isometric figures, backed up in
// backup/stack-hold-pills-2026-11-29/). Measured on their live page: the
// block stays on screen while the section scrolls about three screens; a
// vertical line fills down to the current step's number; the step names
// are set large, the current one in full ink, the rest dimmed; only the
// current one opens to show its line and a line drawing that draws itself
// in. The drawings here are Mantis's own, in Moss with a green accent.
//
// From lg only. Phones and tablets get the four steps open in a plain
// list, every drawing complete, since a pinned block that tall reads badly
// on a small screen.

// Redrawn 2026-11-29 (owner: "make the design look better"; previous
// drawings in backup/shapes-intro-howwework-2026-11-29/). After Refactoring
// UI: each drawing sits on a lighter panel with a faint dot grid ("decorate
// your backgrounds", lighter = closer), at the size it is drawn for; the
// strokes are 2px so the thin lines carry weight without a harsher colour;
// soft Moss tints give depth, and the green accent marks the one moment
// that matters in each step.

/** Draws a stroke in when its step opens (pathLength="1" on the shape). */
const DRAW =
  "[stroke-dasharray:1] [stroke-dashoffset:1] group-data-[active=true]:[stroke-dashoffset:0] max-lg:[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
/** Fades a detail in after the strokes. */
const SHOW =
  "opacity-0 group-data-[active=true]:opacity-100 max-lg:opacity-100 transition-opacity duration-500 motion-reduce:transition-none";
/** Moves a part into place from an offset the caller sets. */
const MOVE =
  "transition-[translate,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[active=true]:translate-x-0 group-data-[active=true]:translate-y-0 max-lg:translate-x-0 max-lg:translate-y-0 motion-reduce:transition-none";
const after = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` });

function Drawing({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[26rem] rounded-[20px] bg-box p-6 [background-image:radial-gradient(color-mix(in_srgb,var(--moss)_14%,transparent)_1px,transparent_1.5px)] [background-size:16px_16px]">
      <svg
        aria-hidden
        viewBox="0 0 320 200"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-auto w-full overflow-visible stroke-moss"
      >
        {children}
      </svg>
    </div>
  );
}

/** Align: your side and ours slide together; where they overlap, agreed. */
function AlignDrawing() {
  return (
    <Drawing>
      <path
        pathLength={1}
        className={DRAW}
        strokeDasharray="1 7"
        strokeOpacity={0.5}
        d="M24 168h272"
      />
      <circle
        cx={135}
        cy={96}
        r={46}
        className={`fill-moss/[0.06] -translate-x-[44px] ${MOVE}`}
        style={after(150)}
      />
      <circle
        cx={185}
        cy={96}
        r={46}
        className={`fill-moss/[0.06] translate-x-[44px] ${MOVE}`}
        style={after(150)}
      />
      {/* The overlap of the two circles, filled once they meet. */}
      <path
        className={`fill-brand/30 stroke-none ${SHOW}`}
        style={after(900)}
        d="M160 57.4A46 46 0 0 1 160 134.6A46 46 0 0 1 160 57.4z"
      />
      <path
        pathLength={1}
        className={`${DRAW} stroke-brand-ink`}
        style={after(1100)}
        strokeWidth={2.5}
        d="M150 97l7 7 13-14"
      />
      <circle
        cx={135}
        cy={168}
        r={4}
        className={`fill-moss stroke-none ${SHOW}`}
        style={after(600)}
      />
      <circle
        cx={185}
        cy={168}
        r={4}
        className={`fill-moss stroke-none ${SHOW}`}
        style={after(600)}
      />
    </Drawing>
  );
}

/** Design: a page wireframe drawn in, then the cursor picks the action. */
function DesignDrawing() {
  const text = ["M188 74h84", "M188 88h64", "M188 108h76", "M188 118h60"];
  return (
    <Drawing>
      <path
        pathLength={1}
        className={DRAW}
        d="M36 24h248a12 12 0 0 1 12 12v128a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12V36a12 12 0 0 1 12-12z"
      />
      <path
        pathLength={1}
        className={DRAW}
        style={after(200)}
        strokeOpacity={0.5}
        d="M24 48h272"
      />
      {[40, 52, 64].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={36}
          r={3}
          className={`fill-moss/40 stroke-none ${SHOW}`}
          style={after(400 + i * 60)}
        />
      ))}
      <rect
        x={40}
        y={64}
        width={132}
        height={96}
        rx={8}
        className={`fill-moss/[0.08] ${SHOW}`}
        style={after(450)}
        strokeOpacity={0.5}
      />
      <path
        pathLength={1}
        className={DRAW}
        style={after(600)}
        strokeOpacity={0.6}
        d="M56 140l28-30 20 18 14-12 38 24"
      />
      <circle
        cx={140}
        cy={88}
        r={8}
        className={`fill-moss/25 stroke-none ${SHOW}`}
        style={after(700)}
      />
      {text.map((d, i) => (
        <path
          key={d}
          pathLength={1}
          className={DRAW}
          style={after(500 + i * 120)}
          strokeWidth={i < 2 ? 4 : 2}
          strokeOpacity={i < 2 ? 1 : 0.5}
          d={d}
        />
      ))}
      <rect
        x={188}
        y={132}
        width={64}
        height={22}
        rx={11}
        className={`fill-brand stroke-none ${SHOW}`}
        style={after(1500)}
      />
      <rect
        x={188}
        y={132}
        width={64}
        height={22}
        rx={11}
        className={SHOW}
        style={after(900)}
        strokeOpacity={0.5}
      />
      {/* The cursor glides in and clicks the button. */}
      <path
        className={`fill-moss stroke-box translate-x-[48px] translate-y-[36px] ${MOVE}`}
        style={after(1000)}
        strokeWidth={1.5}
        d="M236 142v20l5-5 4 9 4-2-4-9h7z"
      />
    </Drawing>
  );
}

/** Build: working pieces dropped in and stacked, crowned by the release. */
function BuildDrawing() {
  const blocks = [
    [52, 132],
    [124, 132],
    [196, 132],
    [88, 92],
    [160, 92],
    [124, 52],
  ];
  return (
    <Drawing>
      <path pathLength={1} className={DRAW} d="M32 168h256" />
      {blocks.map(([x, y], i) => {
        const last = i === blocks.length - 1;
        return (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={72 - 6}
            height={40 - 6}
            rx={8}
            className={`${last ? "fill-brand stroke-brand-ink" : "fill-moss/[0.1]"} -translate-y-[28px] opacity-0 group-data-[active=true]:opacity-100 max-lg:opacity-100 ${MOVE}`}
            style={after(150 + i * 170)}
          />
        );
      })}
    </Drawing>
  );
}

/** Support: the site's pulse, and every day of uptime after launch. */
function SupportDrawing() {
  const bars = Array.from({ length: 22 }, (_, i) => i);
  return (
    <Drawing>
      <path
        pathLength={1}
        className={DRAW}
        d="M24 78h80l12-30 18 60 16-48 10 18h120"
      />
      <circle
        cx={280}
        cy={78}
        r={6}
        className={`fill-brand stroke-none ${SHOW}`}
        style={after(1000)}
      />
      <circle
        cx={280}
        cy={78}
        r={12}
        className={`stroke-brand ${SHOW} group-data-[active=true]:animate-ping max-lg:animate-ping motion-reduce:animate-none [transform-box:fill-box] [transform-origin:center]`}
        style={after(1000)}
      />
      {/* Uptime: one bar a day, rising in turn; today in green. */}
      {bars.map((i) => (
        <rect
          key={i}
          x={26 + i * 12.4}
          y={132}
          width={7}
          height={36}
          rx={3.5}
          className={`${i === bars.length - 1 ? "fill-brand" : "fill-moss/70"} stroke-none origin-bottom [transform-box:fill-box] scale-y-0 group-data-[active=true]:scale-y-100 max-lg:scale-y-100 transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
          style={after(300 + i * 35)}
        />
      ))}
      <path
        pathLength={1}
        className={DRAW}
        style={after(200)}
        strokeOpacity={0.35}
        d="M24 180h272"
      />
    </Drawing>
  );
}

const DRAWINGS = [AlignDrawing, DesignDrawing, BuildDrawing, SupportDrawing];

/** `aside` (the section's label and lead) sits in the left column, pinned
 *  with the steps from lg, as Brilean's "How we work" label is. */
export function HowWeWork({
  steps,
  aside,
}: {
  steps: ProcessStep[];
  aside?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    // The section's own scroll, end to end, split evenly across the steps.
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        setProgress(self.progress);
        setActive(
          Math.min(steps.length - 1, Math.floor(self.progress * steps.length)),
        );
      },
    });
    return () => trigger.kill();
  }, [steps.length]);

  return (
    <div ref={ref} className="relative lg:h-[340svh]">
      <div className="flex flex-col gap-16 lg:sticky lg:top-0 lg:grid lg:h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center lg:gap-12">
        {aside}
        <ol className="relative grid w-full gap-10 lg:gap-0">
          {/* The timeline: a hairline with a Moss fill down to the current step. */}
          <span
            aria-hidden
            className="absolute bottom-2 left-[4.6875rem] top-2 hidden w-px bg-foreground/15 lg:block"
          >
            <span
              className="absolute inset-x-0 top-0 bg-moss"
              style={{ height: `${Math.max(progress, 0.02) * 100}%` }}
            />
          </span>
          {steps.map((step, i) => {
            const Art = DRAWINGS[i % DRAWINGS.length];
            const isActive = i === active;
            return (
              <li
                key={step.title}
                data-active={isActive}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-6 lg:grid-cols-[2.5rem_2rem_minmax(0,1fr)]"
              >
                <span className="pt-4 font-sans text-sm tracking-[-0.01em] text-black-700 transition-colors group-data-[active=true]:text-foreground lg:pt-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="relative hidden lg:block">
                  <span className="absolute left-[0.6875rem] top-[1.875rem] size-[7px] -translate-x-1/2 rounded-full bg-foreground/25 transition-colors group-data-[active=true]:bg-brand" />
                </span>
                <div>
                  <h3 className="font-display text-5xl font-normal leading-[1.1] tracking-[-0.04em] text-foreground transition-colors duration-500 lg:text-[clamp(3.25rem,5.2vw,4.75rem)] lg:text-black-500 lg:group-data-[active=true]:text-foreground">
                    {step.title}
                  </h3>
                  {/* Opens on the current step (always open below lg). */}
                  <div className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:grid-rows-[0fr] lg:group-data-[active=true]:grid-rows-[1fr] motion-reduce:transition-none">
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-6 pb-4 pt-3 lg:pb-12">
                        <p className="max-w-md font-sans text-base leading-[1.4] text-foreground sm:text-lg">
                          {step.description}
                        </p>
                        <Art />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
