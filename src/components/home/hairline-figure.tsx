"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { HL } from "@/lib/hairline/kernel";
import dials from "@/lib/hairline/figures/dials";
import drafting from "@/lib/hairline/figures/drafting";
import gate from "@/lib/hairline/figures/gate";
import monitor from "@/lib/hairline/figures/monitor";

// Mounts one Hairline figure (src/lib/hairline/figures) on a div, the way
// the package's own wrapper does: the engine's stylesheet, a 400 x 320 svg,
// and the figure's mount/destroy. The figures were built and checked with
// the hairline-create skill (2026-10-21); their pages live outside the repo
// in hairline-figures/.
//
// Palette (2026-10-21, the user's call: "use the green brand colour"): the
// engine's five colours are CSS variables, so the figures take the brand
// green the old octagon icons used. --brand-ink for the one highlight (5.9:1
// on Off-white, readable as a thin line) and the same green mixed toward the
// page for the engine's dimmer weights; plates fill with the page background.

type Mounted = { set: (value: number) => void; destroy: () => void };
type HairlineFigureDef = {
  name: string;
  means: string;
  range: readonly number[];
  mount: (ctx: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } }, value: number) => Mounted;
};

// Looked up here, on the client: a figure carries functions, so a server
// component (How We Work) can only name it.
const FIGURES = { dials, drafting, gate, monitor } as Record<string, HairlineFigureDef>;
export type HairlineFigureName = "dials" | "drafting" | "gate" | "monitor";

const PALETTE = {
  "--hairline-plate": "var(--background)",
  "--hairline-hi": "var(--brand-ink)",
  "--hairline-edge": "color-mix(in srgb, var(--brand-ink) 62%, var(--background))",
  "--hairline-mid": "color-mix(in srgb, var(--brand-ink) 40%, var(--background))",
  "--hairline-lo": "color-mix(in srgb, var(--brand-ink) 22%, var(--background))",
  "--hairline-stroke": "1.1",
} as CSSProperties;

type HairlineFigureProps = {
  name: HairlineFigureName;
  className?: string;
};

export function HairlineFigure({ name, className = "" }: HairlineFigureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const figure = FIGURES[name];

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    HL.inject(document);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage) as SVGSVGElement;
    // The cards carry their own titles, so the figure's caption is kept, not shown.
    const read = { textContent: "rest" };
    const handle = figure.mount({ stage, svg, read }, figure.range[1]);
    return () => {
      handle.destroy();
      svg.remove();
    };
  }, [figure]);

  return (
    <div
      ref={ref}
      data-hairline={figure.name}
      role="img"
      aria-label={figure.means}
      className={`w-full ${className}`}
      style={PALETTE}
    />
  );
}
