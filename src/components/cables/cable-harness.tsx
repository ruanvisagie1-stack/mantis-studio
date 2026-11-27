"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import {
  along,
  APPROACH_PX,
  DOWN,
  routeAll,
  smooth,
  toPath,
  type Obstacle,
  type Point,
  type Rect,
  type RouteRequest,
} from "@/lib/cables/route";
import { CABLE_PRESETS, presetFor, slugPattern, type CableSpec } from "@/lib/cables/presets";
import { REMEASURE_EVENT } from "@/lib/cables/machines";
import {
  CableDrawing,
  CableFades,
  CableShadow,
  lipPath,
  type Cable,
  type CableStyle,
  type Fade,
  type Opening,
  type Pulse,
} from "./cable-drawing";
import { ROUTER_SIGNAL_EVENT, type RouterSignal } from "@/lib/cables/pulse";
import { PALETTE } from "@/lib/palette";

// Page cable system. Each cable starts at a router machine's port (or, on
// pages without routers yet, drops in at the top of the page) and finds
// its own way down to the machine at the bottom, routing around text and
// slipping *behind* cards and images (route.ts does the pathfinding).
// They are always fully drawn (no scroll reveal): a moving reveal edge
// read as the cables being cut off mid-page.
//
// Layering: every "host" (each top-level <section>, the footer, and any
// [data-cable-host]) gets its own absolutely positioned SVG at z-index -10
// inside an isolated stacking context, so cables sit above the host's
// background but beneath all of its content. All hosts <use> one shared
// cable drawing held in a hidden <defs>, offset to their own position, so
// the geometry exists once. Light hosts use the plain cable style, dark
// hosts the glowing one (detected from the real background colour), and a
// light machine render ([data-cable-photo]) the photographic one with a
// soft cast shadow, so the cables sit inside the footage.

const CELL = 20;
const TEXT_SELECTOR = "h1,h2,h3,h4,h5,h6,p,blockquote,a,button,label,input,textarea,span";
const SOFT_SELECTOR = "img,video,li,[data-cable-avoid]";
const TEXT_COST = 90;
const TEXT_PAD = 14;
const SOFT_COST = 8;
const HARD_COST = 400;
const DARK_LUMINANCE = 0.3;
const MOBILE_WIDTH = 640;
const BEAD_SPACING = 70;
/** No clip within this distance (px) of a cable's plugged-in ends: keeps
 *  them off the straight drop into a socket (route.ts APPROACH, 56 px) and
 *  the hand-over under a router's tail. */
const BEAD_CLEARANCE = 72;
/** Straight drop (px) from a router's cable anchor before the cable
 *  routes, so it continues the router's vertical tail instead of kinking. */
const ANCHOR_DROP = 56;
/** Padding of the dimming mask around text, so cables fade just before it. */
const MASK_PAD = 6;
/** Clip colours, from the brand palette. */
const BEAD_COLORS = [PALETTE.brand, PALETTE.nearBlack, "#DEDED9", PALETTE.brandRing];
const WIRE_LIGHT = PALETTE.nearBlack;

const STYLES: CableStyle[] = ["light", "dark", "photo"];
const HOST_SVG = "pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden";
/** Photo-style shadow offset (px): down and to the right of each cable. */
const SHADOW_X = 5;
const SHADOW_Y = 9;

type Host = { el: HTMLElement; x: number; y: number; style: CableStyle };
/** How a cable meets its port: dropping in from above, or coming in from
 *  the right to join a cable in the render end to end (machines.ts). */
type Approach = "top" | "right";
/** `dir`: heading a joining cable travels at the port (along the render's
 *  own cable there); only set on "right" ports. */
type Port = Point & { opening?: Opening; approach: Approach; dir?: Point };

/** Heading into a "right" port whose render cable rises toward the right
 *  at `angle` degrees: the site cable comes down from the upper right,
 *  heading left, and carries straight on into it. */
function joinDir(angle: number): Point {
  const rad = (angle * Math.PI) / 180;
  return { x: -Math.cos(rad), y: Math.sin(rad) };
}
/** Side-entry risers: extra spacing (px) between their vertical runs, so
 *  risers into ports at the same x don't draw over each other. */
const RISER_SPREAD = 16;
/** Closest a riser's vertical run comes to the page's right edge, px. */
const RISER_EDGE = 8;
/** Parallel risers are re-smoothed through every Nth offset point. */
const RISER_KEY_STRIDE = 3;
type Layout = { width: number; height: number; cables: Cable[]; hosts: Host[]; textRects: Rect[] };

let probe: CanvasRenderingContext2D | null = null;

// Resolve any CSS colour (oklab, color-mix) to pixels by painting it.
function isDark(color: string): boolean {
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe) return false;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  if (a < 128) return false;
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) < DARK_LUMINANCE;
}

/** A span counts as text only if it holds text itself (not just wraps other elements). */
const hasOwnText = (el: Element) =>
  el.tagName !== "SPAN" ||
  [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());

function collectObstacles(wrapper: HTMLElement, box: DOMRect): { routing: Obstacle[]; text: Rect[] } {
  const toRect = (el: Element, pad: number, cost: number): Obstacle | null => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    return {
      x: r.left - box.left - pad,
      y: r.top - box.top - pad,
      width: r.width + pad * 2,
      height: r.height + pad * 2,
      cost,
    };
  };
  const textEls = [...wrapper.querySelectorAll(TEXT_SELECTOR)].filter(hasOwnText);
  const isRect = (o: Obstacle | null): o is Obstacle => o !== null;
  // Hidden-until-hover UI (e.g. the Services layer briefs) is marked
  // [data-cable-ignore]: it neither walls off empty space for routing nor
  // dims cables while hidden. When it appears it is a solid card drawn
  // over the cables, so it needs no mask. (Not a visibility check:
  // scroll-reveal content also starts at opacity 0 and must still count.)
  const isShown = (el: Element) => !el.closest("[data-cable-ignore]");
  const shownText = textEls.filter(isShown);
  const text = shownText.map((el) => toRect(el, TEXT_PAD, TEXT_COST)).filter(isRect);
  const soft = [...wrapper.querySelectorAll<HTMLElement>(SOFT_SELECTOR)]
    .filter(isShown)
    .map((el) => toRect(el, 6, el.dataset.cableAvoid === "hard" ? HARD_COST : SOFT_COST))
    .filter(isRect);
  const mask = shownText.map((el) => toRect(el, MASK_PAD, 0)).filter(isRect);
  return { routing: [...text, ...soft], text: mask };
}

/** One cable to draw: its spec (look), liquid pattern, and either a route
 *  to find or a fixed path (outbound risers). */
type Run = {
  spec: CableSpec;
  pattern: number[];
  request?: RouteRequest;
  points?: Point[];
  end: Port;
  fromRouter: boolean;
  fade?: Fade;
};

/** Outbound risers: how high above its port each one rises before it has
 *  faded out, px, and how they fan out: a base lean away from the page's
 *  own cable plus a share of the port's distance from it. */
const RISER_HEIGHT = 230;
const RISER_LEAN = 18;
const RISER_FAN = 0.5;
/** Share of the riser, from its top, over which it fades in. */
const RISER_FADE = 0.7;

/** A riser into a "right" port drawn as a parallel of the page's own cable
 *  (`own`, into `ownPort`) over the last RISER_HEIGHT above the port.
 *  Reason: the ports are stacked vertically and share one final heading,
 *  so each riser runs beside the page's cable at its port's distance
 *  across that heading: a lower port lands on the outside of the bend, a
 *  higher one inside, and parallel curves never cross, whichever port
 *  the page's own cable uses. Null when the own route is too short. */
function parallelRiser(
  own: Point[],
  ownPort: Port,
  port: Port,
  maxX: number,
): { top: Point; points: Point[] } | null {
  // Left of the direction of travel (down -> left, so + is the inside).
  const normalOf = (a: Point, b: Point): Point => {
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: -(b.y - a.y) / len, y: (b.x - a.x) / len };
  };
  const last = own.length - 1;
  const endNormal = normalOf(own[last - 1], own[last]);
  const shift = (port.x - ownPort.x) * endNormal.x + (port.y - ownPort.y) * endNormal.y;
  const topY = port.y - RISER_HEIGHT;
  let start = last;
  while (start > 0 && own[start - 1].y >= topY) start--;
  if (last - start < 3) return null;
  const offset = own.slice(start, last).map((p, k) => {
    const i = start + k;
    const n = normalOf(own[Math.max(i - 1, 0)], own[i + 1]);
    // Travel direction at this point: n rotated back.
    const along = { x: n.y, y: -n.x };
    return { p: { x: Math.min(p.x + n.x * shift, maxX), y: p.y + n.y * shift }, along };
  });
  // Reason: inside a bend tighter than the shift, the offset folds back
  // on itself into a small knot. Keep only points that still move forward
  // along the page cable's heading, then re-smooth through them.
  const forward = offset
    .filter(({ p, along }, k) => {
      if (k === 0) return true;
      const prev = offset[k - 1].p;
      return (p.x - prev.x) * along.x + (p.y - prev.y) * along.y > 0;
    })
    .map(({ p }) => p);
  if (forward.length < 3) return null;
  const keys = forward.filter((_, k) => k % RISER_KEY_STRIDE === 0 || k === forward.length - 1);
  const startDir = offset[0].along;
  const points = smooth(keys, startDir, ownPort.dir ?? joinDir(0));
  return { top: points[0], points: [...points, port] };
}

// The server has one port per page's router cable (presets.ts). On each
// page, the ports that page's own cable doesn't use still get their cable:
// it plugs in and rises straight up out of the port beside the others,
// leaning slightly outward, and fades away above the server, as if it runs
// on up to its router on another page. Each is drawn exactly like that
// cable on its own page (liquid colour and slug pattern), so it reads as
// the same tube. Risers don't route: three parallel verticals never cross
// each other, the page's own cable or the footer copy.
function outboundCables(
  pathname: string,
  ports: { left: Port[]; right: Port[] },
  used: Set<Port>,
  ownRoutes: { port: Port; points: Point[] }[],
  maxX: number,
): Run[] {
  const all = [...ports.left, ...ports.right];
  const portOf = (c: CableSpec) => {
    const side = ports[c.port.side];
    return side[Math.min(c.port.index, side.length - 1)];
  };
  // Lean away from the page's own cable (or the middle when there is none).
  const ownX = used.size ? [...used][0].x : all.reduce((sum, p) => sum + p.x, 0) / Math.max(all.length, 1);
  const ownRight = ownRoutes.find((r) => r.port.approach === "right");
  // A port entered from the right: the riser comes down beside the frame
  // and curves in along the render's cable, like the page's own cable.
  const riserShape = (port: Port, order: number): { top: Point; points: Point[] } => {
    if (port.approach === "right") {
      const parallel = ownRight && parallelRiser(ownRight.points, ownRight.port, port, maxX);
      if (parallel) return parallel;
      const dir = port.dir ?? joinDir(0);
      const approach = { x: port.x - dir.x * APPROACH_PX, y: port.y - dir.y * APPROACH_PX };
      const top = { x: Math.min(approach.x + RISER_SPREAD * (order + 1), maxX), y: port.y - RISER_HEIGHT };
      return { top, points: [...smooth([top, approach], DOWN, dir), port] };
    }
    const away = port.x - ownX;
    const lean = Math.sign(away || 1) * RISER_LEAN + away * RISER_FAN;
    const top = { x: port.x + lean, y: port.y - RISER_HEIGHT };
    const approach = { x: port.x, y: port.y - APPROACH_PX };
    return { top, points: [...smooth([top, approach], DOWN, DOWN), port] };
  };
  return all
    .filter((p) => !used.has(p))
    .flatMap((port, order): Run[] => {
      for (const [path, other] of Object.entries(CABLE_PRESETS)) {
        if (path === pathname) continue;
        const index = other.cables.findIndex((c) => typeof c.start !== "number" && portOf(c) === port);
        if (index < 0) continue;
        const { top, points } = riserShape(port, order);
        return [
          {
            spec: other.cables[index],
            pattern: slugPattern(other.seed, index),
            points,
            end: port,
            fromRouter: false,
            fade: { x: top.x, from: top.y, to: top.y + RISER_HEIGHT * RISER_FADE },
          },
        ];
      }
      return [];
    });
}

function measure(wrapper: HTMLElement, pathname: string): Layout | null {
  const preset = presetFor(pathname);
  if (!preset) return null;

  const box = wrapper.getBoundingClientRect();
  const width = wrapper.clientWidth;
  const height = wrapper.scrollHeight;

  const hostEls = [
    ...wrapper.querySelectorAll<HTMLElement>("main > section, footer, [data-cable-host]"),
  ];
  const hosts = hostEls.map((el): Host => {
    const r = el.getBoundingClientRect();
    const dark = isDark(getComputedStyle(el).backgroundColor);
    // A light machine render gets the photographic style (see cable-drawing).
    const style = dark ? "dark" : el.hasAttribute("data-cable-photo") ? "photo" : "light";
    return { el, x: r.left - box.left, y: r.top - box.top, style };
  });

  // A port is either a point (the cable tip lands on it) or, marked
  // [data-cable-opening], the bounding box of a real socket opening: the
  // cable then runs down to the opening's front lip and the lip mask hides
  // its end, so it reads as plugged into the hole.
  const ports = { left: [] as Port[], right: [] as Port[] };
  wrapper.querySelectorAll<HTMLElement>("[data-cable-port]").forEach((el) => {
    const side = el.dataset.cablePort === "right" ? "right" : "left";
    const r = el.getBoundingClientRect();
    const x = r.left - box.left + r.width / 2;
    const top = r.top - box.top;
    if (el.dataset.cableOpening === undefined) {
      const approach: Approach = el.dataset.cableApproach === "right" ? "right" : "top";
      const angle = Number(el.dataset.cableAngle ?? 0);
      ports[side].push({ x, y: top, approach, dir: approach === "right" ? joinDir(angle) : undefined });
      return;
    }
    const opening = { cx: x, cy: top + r.height / 2, rx: r.width / 2, ry: r.height / 2 };
    ports[side].push({ x, y: top + r.height, opening, approach: "top" });
  });
  // Boot index counts from each crossarm's outer end inward.
  ports.left.sort((a, b) => a.x - b.x);
  ports.right.sort((a, b) => b.x - a.x);

  // Router anchors, keyed by router: where each router's own tail (plug
  // and hanging tube, router-machine.tsx) hands over to its page cable.
  const sources = new Map<string, Point>();
  wrapper.querySelectorAll<HTMLElement>("[data-cable-source]").forEach((el) => {
    const r = el.getBoundingClientRect();
    sources.set(el.dataset.cableSource ?? "", { x: r.left - box.left + r.width / 2, y: r.top - box.top });
  });

  type Spec = (typeof preset.cables)[number];
  const specs = width < MOBILE_WIDTH ? preset.cables.slice(0, preset.mobileCables) : preset.cables;
  // Clamp to the boots the current machine render actually has.
  const portFor = (c: Spec) => {
    const side = ports[c.port.side];
    return side[Math.min(c.port.index, side.length - 1)];
  };
  const sourceFor = (c: Spec) => (typeof c.start === "number" ? undefined : sources.get(c.start.router));
  // A router cable needs its router on the page (e.g. not yet placed).
  const usable = specs.filter((c) => portFor(c) && (typeof c.start === "number" || sourceFor(c)));

  // Every cable to route: this page's own, then one outbound cable into
  // each server port this page leaves empty (see outboundCables).
  const own: Run[] = usable.map((spec, i) => {
    const source = sourceFor(spec);
    return {
      spec,
      pattern: slugPattern(preset.seed, preset.cables.indexOf(spec)),
      request: {
        start: source ?? { x: (spec.start as number) * width, y: -8 },
        depart: source ? ANCHOR_DROP : undefined,
        end: portFor(spec),
        approach: portFor(spec).approach,
        endDir: portFor(spec).dir,
        seed: preset.seed * 97 + i * 13,
      },
      end: portFor(spec),
      fromRouter: Boolean(source),
    };
  });
  const obstacles = collectObstacles(wrapper, box);
  const routed = own.map((r) => r.request as RouteRequest);
  const routes = routeAll(
    { width, height, cell: CELL, obstacles: obstacles.routing, noise: preset.noise, desire: preset.desire },
    routed,
  );

  // Risers are placed against the page's own routes (see outboundCables).
  const used = new Set(usable.map(portFor));
  const ownRoutes = own.map((r, i) => ({ port: r.end, points: routes[i] }));
  const runs = [
    ...own,
    ...(preset.outbound === false ? [] : outboundCables(pathname, ports, used, ownRoutes, width - RISER_EDGE)),
  ];

  const cables = runs.map(({ spec, pattern, points: fixed, end: port, fromRouter, fade }, i): Cable => {
    const points = fixed ?? routes[i];
    const start = points[0];
    const end = points[points.length - 1];
    const opening = port.opening;
    const beads =
      spec.kind === "tube"
        ? along(points, BEAD_SPACING, 40 + ((i * 37) % BEAD_SPACING))
            // Keep clips off the socket mouth, where the lip would cut
            // them, and off the hand-over from a router's tail.
            .filter((b) => Math.hypot(b.x - end.x, b.y - end.y) > BEAD_CLEARANCE)
            .filter((b) => !fromRouter || Math.hypot(b.x - start.x, b.y - start.y) > BEAD_CLEARANCE)
            .map((b, j) => ({
              ...b,
              color: BEAD_COLORS[(i + j) % BEAD_COLORS.length],
            }))
        : [];
    return {
      d: toPath(points),
      slugs: pattern.join(" "),
      slugCycle: pattern.reduce((a, b) => a + b, 0),
      kind: spec.kind,
      color: spec.color ?? WIRE_LIGHT,
      beads,
      points,
      plug: { x: end.x, y: end.y },
      opening,
      join: port.approach === "right",
      fade,
      router: fromRouter && typeof spec.start !== "number" ? spec.start.router : undefined,
      length: points.reduce((sum, p, k) => (k ? sum + Math.hypot(p.x - points[k - 1].x, p.y - points[k - 1].y) : 0), 0),
    };
  });

  return { width, height, cables, hosts, textRects: obstacles.text };
}

export function CableHarness() {
  const pathname = usePathname();
  const defsRef = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const id = useId().replace(/:/g, "");

  const remeasure = useCallback(() => {
    const wrapper = defsRef.current?.parentElement;
    if (wrapper) setLayout(measure(wrapper, pathname));
  }, [pathname]);

  // Turn host layering on (see globals.css) and re-measure on any resize.
  useEffect(() => {
    const wrapper = defsRef.current?.parentElement;
    if (!wrapper || !presetFor(pathname)) return;
    wrapper.setAttribute("data-cables", "on");
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(remeasure);
    };
    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(wrapper);
    // The machine can change without the page changing size.
    window.addEventListener(REMEASURE_EVENT, schedule);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener(REMEASURE_EVENT, schedule);
      wrapper.removeAttribute("data-cables");
      setLayout(null);
    };
  }, [pathname, remeasure]);

  // A router's signal pulses down its cable (lib/cables/pulse.ts).
  const [pulse, setPulse] = useState<Pulse | null>(null);
  useEffect(() => {
    const onSignal = (e: Event) => {
      const { router, delay } = (e as CustomEvent<RouterSignal>).detail;
      setPulse((p) => ({ router, delay, n: (p?.n ?? 0) + 1 }));
    };
    window.addEventListener(ROUTER_SIGNAL_EVENT, onSignal);
    return () => window.removeEventListener(ROUTER_SIGNAL_EVENT, onSignal);
  }, []);

  const hasCables = layout !== null && layout.cables.length > 0;

  return (
    <>
      <svg ref={defsRef} aria-hidden width={0} height={0} className="absolute">
        {hasCables && (
          <defs>
            <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a6669" />
              <stop offset="0.5" stopColor="#2e3739" />
              <stop offset="1" stopColor="#161b1c" />
            </linearGradient>
            {/* Readability: anything passing behind text drops to ~15%.
                Tube ends under a socket's front lip are hidden outright. */}
            <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x={0} y={0} width={layout.width} height={layout.height}>
              <rect width={layout.width} height={layout.height} fill={PALETTE.white} />
              {layout.textRects.map((r, i) => (
                <rect key={i} x={r.x} y={r.y} width={r.width} height={r.height} rx={6} fill="#262626" />
              ))}
              {layout.cables.map((c, i) => c.opening && <path key={`lip-${i}`} d={lipPath(c.opening)} fill="#000000" />)}
            </mask>
            <CableFades cables={layout.cables} id={id} />
            {STYLES.map((style) => (
              <g key={style} id={`${id}-${style}`}>
                <g mask={`url(#${id}-text)`}>
                  <CableDrawing cables={layout.cables} style={style} id={id} pulse={pulse} />
                </g>
              </g>
            ))}
            <g id={`${id}-shadow`}>
              <g mask={`url(#${id}-text)`}>
                <CableShadow cables={layout.cables} />
              </g>
            </g>
          </defs>
        )}
      </svg>

      {hasCables &&
        layout.hosts.map((host, i) => {
          const offset = `translate(${-host.x} ${-host.y})`;
          return createPortal(
            <>
              {/* Photo hosts: a soft shadow cast down-right by the upper-left
                  key light. The blur is a CSS filter on this host-sized svg,
                  so it costs one machine section, not the page-tall path. */}
              {host.style === "photo" && (
                <svg aria-hidden className={`${HOST_SVG} opacity-25 [filter:blur(5px)]`}>
                  <use href={`#${id}-shadow`} transform={`translate(${-host.x + SHADOW_X} ${-host.y + SHADOW_Y})`} />
                </svg>
              )}
              <svg aria-hidden className={HOST_SVG}>
                <use href={`#${id}-${host.style}`} transform={offset} />
              </svg>
            </>,
            host.el,
            `cable-host-${i}`,
          );
        })}
    </>
  );
}
