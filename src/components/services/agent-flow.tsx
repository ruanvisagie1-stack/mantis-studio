"use client";

import { ScrambleInText } from "@/components/scramble-in-text";
import { useEffect, useRef, useState } from "react";

// The AI Agents page's "how a request flows" canvas (owner's references,
// 2026-11-27: grid paper, dark nodes, dashed connectors, one lit path).
// Pick a scenario and the path lights step by step: what came in, what the
// assistant understood, what it checked, and whether it finished on its own
// or handed over to a person. Scenarios only cover the four things the page
// says the studio builds.

type Outcome = "self" | "person";

type Scenario = {
  label: string;
  trigger: string;
  understands: string;
  tools: Tool[];
  outcome: Outcome;
  result: string;
};

const TOOLS = ["Your information", "Calendar", "Price list", "Your procedures"] as const;
type Tool = (typeof TOOLS)[number];

const SCENARIOS: Scenario[] = [
  {
    label: "Website chat",
    trigger: "A visitor asks a question on your website at 22:00.",
    understands: "Reads the question and checks it is one it may answer.",
    tools: ["Your information"],
    outcome: "self",
    result: "Answers straight away from your own information.",
  },
  {
    label: "WhatsApp enquiry",
    trigger: "A new enquiry arrives on WhatsApp.",
    understands: "Works out what they need and shares what it can.",
    tools: ["Your information"],
    outcome: "person",
    result: "Hands the chat to a person, with a short summary, when it needs judgement.",
  },
  {
    label: "Booking or quote",
    trigger: "Someone wants to book a slot or get a quote.",
    understands: "Asks for the details it needs, one at a time.",
    tools: ["Calendar", "Price list"],
    outcome: "person",
    result: "Books the slot or prepares the quote, and sends it to the right person.",
  },
  {
    label: "Internal task",
    trigger: "A routine admin task comes in from your team.",
    understands: "Matches it to the procedure your business already uses.",
    tools: ["Your procedures"],
    outcome: "self",
    result: "Follows the same steps every time, so nothing is skipped.",
  },
];

const OUTCOMES: { id: Outcome; title: string }[] = [
  { id: "self", title: "Done on its own" },
  { id: "person", title: "Handed to a person" },
];

const LAST_STEP = 3;
const STEP_MS = 1100;
const LABEL = "font-sans text-sm tracking-[-0.01em]";
const EASE = "transition-[background-color,color,box-shadow,opacity,border-color] duration-300 motion-reduce:transition-none";

/** A node on the canvas: white until the path reaches it, then dark. */
function nodeClass(lit: boolean, used = true) {
  if (!used) return `bg-background/70 text-black-500 ${EASE}`;
  return lit
    ? `bg-foreground text-background ring-1 ring-foreground shadow-raise ${EASE}`
    : `bg-background text-foreground ring-1 ring-foreground/15 ${EASE}`;
}

function Dot({ lit }: { lit: boolean }) {
  return <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${EASE} ${lit ? "bg-brand" : "bg-foreground/25"}`} />;
}

/** Dashed link between two columns: across from xl, down below it. */
function Connector({ lit }: { lit: boolean }) {
  return (
    <div aria-hidden className="flex shrink-0 items-center justify-center py-1 xl:px-1 xl:py-0">
      <span
        className={`block h-8 w-0 border-l-2 xl:h-0 xl:w-10 xl:border-l-0 xl:border-t-2 ${EASE} ${
          lit ? "border-solid border-brand" : "border-dashed border-foreground/25"
        }`}
      />
    </div>
  );
}

function StepNode({ step, title, text, lit }: { step: number; title: string; text: string; lit: boolean }) {
  return (
    <div className={`flex flex-col gap-2 rounded-[20px] p-4 xl:w-48 ${nodeClass(lit)}`}>
      <p className={`${LABEL} flex items-center gap-2 ${lit ? "text-on-moss-700" : "text-black-700"}`}>
        <Dot lit={lit} />
        0{step + 1} {title}
      </p>
      <p className="font-sans text-sm leading-normal">{text}</p>
    </div>
  );
}

export function AgentFlow() {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  // null until the canvas is first in view; then whether motion is reduced.
  const [reduced, setReduced] = useState<boolean | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[active];

  // Start lighting the path the first time the canvas scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Walk the path one step at a time; with reduced motion it shows whole.
  useEffect(() => {
    if (reduced !== false) return;
    const id = window.setInterval(() => setTick((t) => Math.min(t + 1, LAST_STEP)), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduced, active]);

  const step = reduced === null ? -1 : reduced ? LAST_STEP : tick;
  const lit = (i: number) => step >= i;
  const choose = (i: number) => {
    setActive(i);
    setTick(0);
  };

  return (
    <div ref={root} className="flex flex-col gap-8">
      <header className="flex max-w-2xl flex-col gap-3">
        {/* Same size and weight as the other section headings (work grid, projects), 2026-11-29. */}
        <ScrambleInText as="h2" text="How a request flows" className="font-display text-3xl font-normal tracking-[-0.02em] text-foreground sm:text-4xl" />
        <p className="font-sans text-lg leading-relaxed text-black-700">
          Pick a request to see the path an assistant takes, and where a person stays in the loop.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => choose(i)}
            className={`rounded-full px-4 py-2.5 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              i === active ? "bg-brand text-black" : "bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.12]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Grid paper, as in the owner's reference. */}
      <div
        // A white sheet with a hairline, so it lifts off the off-white page.
        className="rounded-[20px] bg-box p-4 text-foreground sm:p-8"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,30,30,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,30,30,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-center">
          <StepNode step={0} title="Comes in" text={scenario.trigger} lit={lit(0)} />
          <Connector lit={lit(1)} />

          {/* The assistant's part of the path sits in one dashed frame. */}
          <div className="relative flex flex-col rounded-[20px] border-2 border-dashed border-foreground/20 p-3 pt-8 sm:p-4 sm:pt-9 xl:flex-row xl:items-center">
            <p className={`${LABEL} absolute left-4 top-3 flex items-center gap-2 text-black-700`}>
              <span aria-hidden className="size-2 rounded-sm bg-brand" />
              AI assistant
            </p>
            <StepNode step={1} title="Understands" text={scenario.understands} lit={lit(1)} />
            <Connector lit={lit(2)} />

            <div className="flex flex-col gap-2 xl:w-44">
              <p className={`${LABEL} flex items-center gap-2 text-black-700`}>
                <Dot lit={lit(2)} />
                03 Checks
              </p>
              <ul className="flex flex-wrap gap-2 xl:flex-col">
                {TOOLS.map((tool) => {
                  const used = scenario.tools.includes(tool);
                  return (
                    <li key={tool} className={`rounded-[12px] px-3 py-2 font-sans text-sm ${nodeClass(used && lit(2), used)}`}>
                      {tool}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <Connector lit={lit(3)} />
          <div className="flex flex-col gap-2 xl:w-52">
            <p className={`${LABEL} flex items-center gap-2 text-black-700`}>
              <Dot lit={lit(3)} />
              04 Ends
            </p>
            {OUTCOMES.map((o) => {
              const chosen = o.id === scenario.outcome;
              return (
                <div key={o.id} className={`flex flex-col gap-1 rounded-[20px] p-4 ${nodeClass(chosen && lit(3), chosen)}`}>
                  <p className="font-display text-base tracking-[-0.01em]">{o.title}</p>
                  {chosen && <p className="font-sans text-sm leading-normal opacity-80">{scenario.result}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* The animation is decoration; this is the same path in words. */}
      <p className="sr-only" aria-live="polite">
        {scenario.label}: {scenario.trigger} {scenario.understands} It checks {scenario.tools.join(" and ")}.{" "}
        {scenario.result}
      </p>
    </div>
  );
}
