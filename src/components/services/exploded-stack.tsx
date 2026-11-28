"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";
import type { Service } from "@/lib/content";
import { ROUTER_STICKY_TOP } from "@/lib/cables/routers";
import {
  SERVICE_ACCENT,
  SERVICE_DISC,
  SERVICE_DISC_INK,
} from "@/lib/service-accents";
import { ServiceCard, serviceIcons } from "@/components/service-card";

// Services page "exploded view" (direction A, user's pick 2026-10-09):
// the core services drawn as an exploded technical diagram. Six octagon
// plates (the site's octagon icon shape) start packed
// into one block; scrolling pulls them apart, then steps through them one
// at a time. The layer in view lifts out of the stack, its leader line
// lights up and its label opens into the full service card.
//
// Why scroll and not hover (the old LayerStack): nothing is hidden behind
// a pointer, so every service is labelled at rest, it works on touch, and
// the reader never loses a card by moving the mouse. Each label is also a
// button that scrolls to its layer.
//
// Mechanics: a tall track with a sticky stage. One ScrollTrigger maps the
// scroll through the track to `explode` (0 packed .. 1 apart, over the
// first EXPLODE_VH) and then the active layer (one PER_LAYER_VH each).
// Speed pass (2026-10-09, "very slow"): the track was ~2.9 screens long
// and every plate eased its scroll position over 500ms, so the diagram
// trailed the scroll. Now it is ~1.4 screens, scroll-driven positions
// follow the scroll directly (Lenis already smooths it), and only the
// active layer's lift and highlight animate. State only updates when a
// visible value changes.
// Plates are flat SVG: each octagon is projected to an isometric plate
// (scaled to TILT vertically) with a thin slab edge, filled opaque so
// overlapping plates occlude cleanly instead of muddying.

type ExplodedStackProps = { services: Service[] };

const TILT = 0.36; // vertical squash of a flat plate seen from above (~cos 69deg), flat enough that exploded plates separate
const SLAB = 6; // plate thickness, px
const PACKED_STEP = 14; // gap between plates when packed, px
const MAX_STEP = 96; // gap when fully exploded, px (shrinks on short screens)
const MIN_STEP = 56;
const LIFT = 12; // how far the active plate rises out of the stack, px
const EXPLODE_VH = 0.25; // scroll spent exploding, share of viewport height
const PER_LAYER_VH = 0.19; // scroll spent on each layer
const STAGE_PAD = 48; // breathing room above and below the plates
const SM_QUERY = "(min-width: 640px)";
const XL_QUERY = "(min-width: 1280px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// Octagon with corners cut at the regular-octagon ratio, centred on the
// origin, then squashed to an isometric plate.
function platePoints(width: number): [number, number][] {
  const h = width / 2;
  const c = h * (1 - 1 / (1 + Math.SQRT2)); // (width - side) / 2
  const flat: [number, number][] = [
    [-h + c, -h],
    [h - c, -h],
    [h, -h + c],
    [h, h - c],
    [h - c, h],
    [-h + c, h],
    [-h, h - c],
    [-h, -h + c],
  ];
  return flat.map(([x, y]) => [x, y * TILT]);
}

const toPoints = (pts: [number, number][], dy = 0) =>
  pts.map(([x, y]) => `${x.toFixed(2)},${(y + dy).toFixed(2)}`).join(" ");

function useMedia(query: string, serverValue: boolean): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function ExplodedStack({ services }: ExplodedStackProps) {
  const count = services.length;
  const isWide = useMedia(SM_QUERY, true);
  const isXl = useMedia(XL_QUERY, true);
  const reducedMotion = useMedia(REDUCED_MOTION, false);
  const lenis = useLenis();
  const trackRef = useRef<HTMLDivElement>(null);
  const [viewportH, setViewportH] = useState(900);
  // Quantised scroll state: explode in 1% steps and the active index, so
  // scrolling within a layer doesn't re-render the diagram every frame.
  const [view, setView] = useState({ explode: 0, active: 0 });

  const plateW = isWide ? 240 : 120;
  const plateH = plateW * TILT;
  const fitStep =
    (viewportH - ROUTER_STICKY_TOP - plateH - SLAB - STAGE_PAD * 2) /
    (count - 1);
  const step = Math.round(Math.min(MAX_STEP, Math.max(MIN_STEP, fitStep)));
  const stageH = step * (count - 1) + plateH + SLAB + STAGE_PAD * 2;
  const explodeLen = viewportH * EXPLODE_VH;
  const perLayer = viewportH * PER_LAYER_VH;
  const scrollLen = explodeLen + perLayer * count;

  // Reduced motion: no packing animation, the diagram starts apart.
  const explode = reducedMotion ? 1 : view.explode;
  const active = view.active;
  const labelsIn = clamp01((explode - 0.6) / 0.4);
  const gap = PACKED_STEP + (step - PACKED_STEP) * explode;
  const mid = (count - 1) / 2;
  // Scroll-driven position (no transition: it tracks the scroll).
  const centreY = (i: number) => stageH / 2 + (i - mid) * gap;
  // The active layer's lift, animated separately on an inner element.
  const liftY = (i: number) => (i === active ? -LIFT * explode : 0);

  useEffect(() => {
    const update = () => setViewportH(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: `top top+=${ROUTER_STICKY_TOP}`,
      end: `+=${scrollLen}`,
      onUpdate: (self) => sync(self.progress * scrollLen),
      onRefresh: (self) => sync(self.progress * scrollLen),
    });
    function sync(scrolled: number) {
      const next = {
        explode: Math.round(clamp01(scrolled / explodeLen) * 100) / 100,
        active: Math.min(
          count - 1,
          Math.max(0, Math.floor((scrolled - explodeLen) / perLayer)),
        ),
      };
      setView((prev) =>
        prev.explode === next.explode && prev.active === next.active
          ? prev
          : next,
      );
    }
    return () => trigger.kill();
  }, [scrollLen, explodeLen, perLayer, count]);

  // Label buttons scroll to the middle of their layer's scroll span. The
  // start is measured live (images above can still shift the track after
  // the trigger was set up). A stopped Lenis ignores scrollTo, so then
  // the browser scrolls natively.
  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start =
      track.getBoundingClientRect().top + window.scrollY - ROUTER_STICKY_TOP;
    const top = start + explodeLen + perLayer * (i + 0.5);
    if (lenis && !lenis.isStopped) lenis.scrollTo(top, { duration: 1 });
    else window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const plate = platePoints(plateW);
  const half = plateW / 2;
  const lift =
    "transition-transform duration-300 ease-out motion-reduce:transition-none";

  return (
    // data-cable-avoid: the page cable is routed once against the static
    // layout, but the sticky stage travels down the whole track, so the
    // cable must keep clear of all of it (on phones it would otherwise
    // run through the plates).
    <div
      ref={trackRef}
      data-cable-avoid="hard"
      className="relative"
      style={{ height: stageH + scrollLen }}
    >
      {/* The diagram only shows one description at a time, so screen
          readers get every service here instead. */}
      <ul className="sr-only">
        {services.map((service) => (
          <li key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>
      <div
        className="sticky flex w-full items-start gap-2 sm:gap-4"
        style={{ top: ROUTER_STICKY_TOP, height: stageH }}
      >
        {/* The plates. Drawn bottom layer first so each plate's opaque
            face hides the one beneath it, as in an exploded drawing. */}
        <svg
          aria-hidden
          width={plateW + 8}
          height={stageH}
          viewBox={`${-half - 4} 0 ${plateW + 8} ${stageH}`}
          className="shrink-0 overflow-visible"
        >
          <defs>
            <radialGradient id="exploded-glow">
              <stop offset="0%" stopColor={SERVICE_ACCENT} stopOpacity="0.28" />
              <stop offset="100%" stopColor={SERVICE_ACCENT} stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse
            cx={0}
            cy={centreY(active) + liftY(active)}
            rx={half * 1.15}
            ry={plateH * 1.1}
            fill="url(#exploded-glow)"
            className="transition-[cy] duration-300 ease-out motion-reduce:transition-none"
            style={{ opacity: labelsIn }}
          />
          {services
            .map((service, i) => ({ service, i }))
            .reverse()
            .map(({ service, i }) => {
              const isActive = i === active && labelsIn > 0;
              const strokeOpacity = isActive ? 1 : 0.4 + 0.3 * (1 - explode);
              const leftEdge = plate[7];
              const rightEdge = plate[2];
              return (
                <g key={service.title} transform={`translate(0 ${centreY(i)})`}>
                  <g
                    className={lift}
                    style={{ transform: `translateY(${liftY(i)}px)` }}
                  >
                    {/* Slab: the plate's lower face and its side edges. */}
                    <polygon
                      points={toPoints(plate, SLAB)}
                      fill={SERVICE_DISC}
                      stroke={SERVICE_ACCENT}
                      strokeOpacity={strokeOpacity * 0.6}
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={`M${leftEdge[0]},${leftEdge[1]} v${SLAB} M${rightEdge[0]},${rightEdge[1]} v${SLAB} M${plate[3][0]},${plate[3][1]} v${SLAB} M${plate[6][0]},${plate[6][1]} v${SLAB}`}
                      stroke={SERVICE_ACCENT}
                      strokeOpacity={strokeOpacity * 0.6}
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Top face. */}
                    <polygon
                      points={toPoints(plate)}
                      fill={
                        isActive
                          ? `color-mix(in oklab, ${SERVICE_ACCENT} 9%, ${SERVICE_DISC})`
                          : SERVICE_DISC
                      }
                      stroke={SERVICE_ACCENT}
                      strokeOpacity={strokeOpacity}
                      strokeWidth={isActive ? 1.5 : 1}
                      vectorEffect="non-scaling-stroke"
                      className="transition-[fill,stroke-opacity] duration-300 motion-reduce:transition-none"
                    />
                    {/* Layer number engraved on the plate. */}
                    <text
                      x={0}
                      y={4}
                      textAnchor="middle"
                      className="font-mono"
                      fontSize={isWide ? 11 : 9}
                      letterSpacing="0.15em"
                      fill={SERVICE_ACCENT}
                      fillOpacity={(isActive ? 1 : 0.55) * labelsIn}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </text>
                  </g>
                </g>
              );
            })}
        </svg>

        {/* Leader lines and labels, each level with its plate. Every label
            is a button that scrolls to its layer; the active one opens
            into the service card. */}
        <ol
          aria-label="Jump to a layer"
          className="relative m-0 min-w-0 flex-1 list-none p-0"
          style={{ height: stageH }}
        >
          {services.map((service, i) => {
            const isActive = i === active && labelsIn > 0;
            // Below xl the open card is narrower, so long titles wrap and
            // it grows taller than a row: its neighbours' labels step aside.
            const crowded = !isXl && Math.abs(i - active) === 1;
            return (
              <li
                key={service.title}
                // Opacity via a variable, not inline: AI-search audits read an
                // inline opacity:0 with text as hidden text (geo audit, 2026-11-27).
                className="absolute inset-x-0 opacity-[var(--label-fade)] transition-opacity duration-200 motion-reduce:transition-none"
                style={{
                  top: 0,
                  transform: `translateY(${centreY(i) + liftY(i)}px) translateY(-50%)`,
                  "--label-fade": labelsIn * (crowded ? 0 : 1),
                  zIndex: isActive ? 2 : 1,
                } as CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  tabIndex={labelsIn > 0 ? 0 : -1}
                  aria-current={isActive ? "step" : undefined}
                  className="tap-target group relative flex w-full items-center gap-1.5 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-ring sm:gap-3"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full transition-[background,box-shadow] duration-300"
                    style={{
                      background: isActive
                        ? SERVICE_ACCENT
                        : `color-mix(in oklab, ${SERVICE_ACCENT} 35%, transparent)`,
                      boxShadow: isActive
                        ? `0 0 10px ${SERVICE_ACCENT}`
                        : "none",
                    }}
                  />
                  <span
                    className="h-px w-5 shrink-0 transition-[background] duration-300 sm:w-12 xl:w-16"
                    style={{
                      background: isActive
                        ? SERVICE_ACCENT
                        : `color-mix(in oklab, ${SERVICE_ACCENT} 30%, transparent)`,
                    }}
                  />
                  {isActive ? (
                    <span className="flex min-w-0 max-w-96 flex-1 flex-col sm:w-80 sm:flex-none xl:w-96">
                      <ServiceCard
                        title={service.title}
                        description={service.description}
                        icon={serviceIcons[i]}
                        disc={SERVICE_DISC}
                        ink={SERVICE_DISC_INK}
                        compact={!isWide}
                      />
                    </span>
                  ) : (
                    <span className="min-w-0 font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/75 transition-colors group-hover:text-brand-ink sm:text-xs">
                      <span className="text-brand-ink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="ml-2 sm:ml-3">{service.title}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
