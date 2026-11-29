"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import type { AnswerItem } from "@/lib/answers";
import {
  LESOTHO_OUTLINE,
  SA_CITIES,
  SA_OUTLINE,
  SA_VIEWBOX,
} from "@/lib/sa-outline";

// "Where we work" as a hairline map of South Africa (owner's pick B and
// reference map, 2026-11-28). Kept minimal at the owner's request: the map
// names only Johannesburg and Cape Town, joined by a dashed route, and a
// dashed flight path leaves Johannesburg with a small plane for clients
// abroad (owner's flight reference, image-src/flight-path-reference.png).
// The full answers sit beside it as rows, each with the map's own marker.
// The map is drawn complete and holds still (owner, 2026-11-28); scrolling
// brings the rows up one by one, then the closing note. Not pinned.
// Reduced motion shows it all at once. Row text is the
// chapter's own item text, so the FAQ JSON-LD that quotes it still matches.

const { w: W, h: H } = SA_VIEWBOX;
const JHB = SA_CITIES.johannesburg;
const CPT = SA_CITIES.capeTown;
const ROUTE = `M${JHB.x} ${JHB.y} Q${1050} ${1050} ${CPT.x} ${CPT.y}`;
/** Up and away to the north-west, toward the UK, Europe and the US
 *  (owner, 2026-11-28), into the open space above the Northern Cape. */
const FLIGHT_END = { x: 620, y: 30 };
const FLIGHT_CTRL = { x: 1010, y: 230 };
const FLIGHT = `M${JHB.x} ${JHB.y} Q${FLIGHT_CTRL.x} ${FLIGHT_CTRL.y} ${FLIGHT_END.x} ${FLIGHT_END.y}`;
/** The plane points along the path's last stretch (the icon faces up).
 *  Rounded, so server and browser print the same transform. */
const PLANE_DEG = Math.round(
  (Math.atan2(FLIGHT_END.y - FLIGHT_CTRL.y, FLIGHT_END.x - FLIGHT_CTRL.x) *
    180) /
    Math.PI +
    90,
);
/** Material Design "flight" glyph (Apache 2.0), 24 x 24, nose up. */
const PLANE =
  "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z";
const PLANE_SIZE = 72;

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(1)}%`;
const detail = (text: string) => text.replace(/^[:,]\s*/, "");
const CITY_LABEL =
  "absolute font-sans text-sm tracking-[-0.01em] text-foreground";

/** The row markers echo the map: green Johannesburg, dark Cape Town, an
 *  outline for the rest of the country, the plane for abroad. In the item
 *  order of answers.ts (whereAnswer). */
function Marker({ index }: { index: number }) {
  if (index === 3) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-4 -rotate-45 fill-foreground"
      >
        <path d={PLANE} />
      </svg>
    );
  }
  const dot =
    ["bg-brand", "bg-foreground", "border border-foreground/50"][index] ?? "";
  return <span aria-hidden className={`block size-2.5 rounded-full ${dot}`} />;
}

export function ReachMap({
  items,
  note,
  compact = false,
}: {
  items: AnswerItem[];
  note?: ReactNode;
  /** Inside a stacked box (stack-box.tsx): a smaller map, one-line rows and
   *  no scrubbed entrance, so the box fits under the pile (2026-11-29). */
  compact?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const root = ref.current;
    if (!root || compact) return;
    const q = (s: string) => [...root.querySelectorAll(s)];
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Scrubbed to the rows' own scroll, so each comes up as the reader reaches it.
      gsap.fromTo(
        q("[data-row]"),
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.35,
          ease: "power2.out",
          scrollTrigger: { trigger: root.querySelector("ul"), start: "top 85%", end: "bottom 60%", scrub: 0.6 },
        },
      );
    });

    return () => mm.revert();
  }, [compact]);

  const lines = [
    { name: "route", d: ROUTE, className: "stroke-brand", opacity: 1 },
    { name: "flight", d: FLIGHT, className: "stroke-foreground", opacity: 0.7 },
  ];

  return (
    <div
      ref={ref}
      className={`grid items-center font-sans ${compact ? "gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]" : "gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"}`}
    >
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            {lines.map(({ name, d }) => (
              <mask
                key={name}
                id={`${uid}-${name}`}
                maskUnits="userSpaceOnUse"
                x={0}
                y={-200}
                width={W + 200}
                height={H + 400}
              >
                <path
                  data-draw={name}
                  d={d}
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke="white"
                  strokeWidth={30}
                />
              </mask>
            ))}
          </defs>
          {/* pathLength 1 lets the outline draw with one dash value; strokes
              stay the same width whatever size the map renders at. */}
          <path
            data-outline
            d={SA_OUTLINE}
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            strokeLinejoin="round"
            className="stroke-foreground"
            strokeOpacity={0.5}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
          <path
            data-outline
            d={LESOTHO_OUTLINE}
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            strokeLinejoin="round"
            className="stroke-foreground"
            strokeOpacity={0.25}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          {lines.map(({ name, d, className, opacity }) => (
            <path
              key={name}
              d={d}
              mask={`url(#${uid}-${name})`}
              fill="none"
              className={className}
              strokeOpacity={opacity}
              strokeWidth={1.5}
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <g data-plane>
            <path
              d={PLANE}
              className="fill-foreground"
              transform={`translate(${FLIGHT_END.x} ${FLIGHT_END.y}) rotate(${PLANE_DEG}) scale(${PLANE_SIZE / 24}) translate(-12 -12)`}
            />
          </g>
          <g data-city="jhb">
            {/* A slow pulse ring (globals.css map-pulse), off under reduced motion. */}
            <circle
              cx={JHB.x}
              cy={JHB.y}
              r={18}
              className="map-pulse fill-brand"
            />
            <circle
              cx={JHB.x}
              cy={JHB.y}
              r={40}
              fill="none"
              className="stroke-brand"
              strokeOpacity={0.4}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={JHB.x} cy={JHB.y} r={18} className="fill-brand" />
          </g>
          <circle
            data-city="cpt"
            cx={CPT.x}
            cy={CPT.y}
            r={14}
            className="fill-foreground"
          />
        </svg>
        {/* Names only on the map; the detail is in the rows beside it. */}
        <span
          data-name
          // Centred on the dot's height; GSAP no longer animates the names, so the translate holds.
          className={`${CITY_LABEL} -translate-y-1/2 leading-none`}
          style={{ right: pct(W - JHB.x + 65, W), top: pct(JHB.y, H) }}
        >
          Johannesburg
        </span>
        <span
          data-name
          // Out at sea, left of the dot, so it never crosses the coast; two lines keep it inside the map.
          className={`${CITY_LABEL} -translate-y-1/2 text-right leading-[1.4]`}
          style={{ right: pct(W - CPT.x + 45, W), top: pct(CPT.y, H) }}
        >
          Cape
          <br />
          Town
        </span>
      </div>
      <div className={`flex flex-col ${compact ? "gap-3" : "gap-6"}`}>
        <ul className="border-t border-[rgba(30,30,30,0.18)]">
          {items.map((item, i) => (
            <li
              key={item.label}
              data-row
              className={`grid grid-cols-[1rem_minmax(0,1fr)] gap-3 border-b border-[rgba(30,30,30,0.18)] leading-snug ${compact ? "py-2" : "py-4"}`}
            >
              <span className="flex h-5 items-center justify-center">
                <Marker index={i} />
              </span>
              <span>
                <strong className={`text-base font-medium text-foreground ${compact ? "" : "block"}`}>
                  {item.label}
                  {compact ? ": " : ""}
                </strong>
                <span className={`text-base first-letter:uppercase ${compact ? "text-foreground" : "block text-black-700"}`}>
                  {detail(item.text)}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {note && <div data-row>{note}</div>}
      </div>
    </div>
  );
}
