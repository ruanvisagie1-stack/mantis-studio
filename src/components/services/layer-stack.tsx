"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/content";
import { SERVICE_ACCENT, SERVICE_DISC, SERVICE_DISC_INK } from "@/lib/service-accents";
import { ServiceCard, serviceIcons } from "@/components/service-card";

// Rebuilt a second time after reverse-engineering the reference's LIVE DOM
// (getComputedStyle + a full subtree dump) on layer-composition.framer.website,
// since the previous version was a plausible-looking guess, not what the
// reference actually ships. Ground truth, read directly off their page:
//
// Shape: each layer is a plain SQUARE div — sized to 62% of a square
// positioning context — with `border-radius: 20%` and
// `transform: rotateX(58deg) rotateZ(45deg)`. rotateZ(45deg) turns the
// square into a diamond in its own plane; rotateX(58deg) then tilts it in
// 3D, which (no `perspective` set anywhere — confirmed absent) projects
// orthographically to an exact `scaleY(cos(58deg))` squash of that diamond.
// So it does end up looking like "rotate then squash" — my earlier theory
// that squashing itself was the bug was wrong. What mattered was the exact
// angle (58deg) and using a real 3D transform for the projection instead of
// a hand-rolled 2D one, which keeps every corner's rounding mathematically
// consistent instead of warping unevenly.
//
// Layout: layers stack with a FIXED 64px vertical step (not a percentage),
// centered as a group, z-indexed low-to-high top-to-bottom — read directly
// off each layer's inline `translateY(...)px` / `z-index`.
//
// Hover state: resting layers sit at opacity 0.45 with a barely-visible
// border; the active layer jumps to opacity 1, its border becomes the
// accent color, and it gets `translateZ(14px)` added on top of the rotate —
// a small forward pop. There is no box-shadow glow: box-shadow stays `none`
// in both states on the reference; the ambient blurred glow behind the
// stack is a single static background element, not a per-layer effect
// (here it's reactive to the active layer's accent instead, since we now
// have six accents to show off rather than one fixed color).
//
// Hit-testing: the reference puts pointer events directly on each diamond
// and lets the higher z-index (lower) layer win in overlap zones — accurate
// to their site, but real testing here showed it made several layers hard
// to reliably reach. Since usability beats literal accuracy on our own
// product, the diamonds are back to purely decorative (pointer-events:
// none), and a separate stack of invisible, non-overlapping full-width
// horizontal bands (one per layer, evenly dividing the container height)
// owns all hover/focus/click — every layer gets an unambiguous, equally
// sized hit region regardless of how much the visual diamonds overlap.
//
// Callout sizing: per instruction the brief callout was enlarged (wider
// pill, bigger type) for readability. A bigger pill needs more clear
// horizontal room beside the stack than the previous one did, so the page
// widened this section's max width to `max-w-6xl` (see services/page.tsx)
// and the side callout now scales its own width per breakpoint (narrower
// at `lg`, full-size at `xl`) instead of using one fixed width everywhere —
// without that, the enlarged pill overflows the viewport at in-between
// widths, the same bug a fixed-width pill had before.
//
// Below `lg` there isn't room for callouts on BOTH sides of a centred
// stack, so the layout switches: the stack moves to the left and a
// callout rail fills the space to its right, each brief vertically
// aligned to its own layer with the same dot + line connector. On phones
// (< 640px) the whole stack is drawn smaller (see useStackWidth) so the
// rail keeps enough width for readable copy. This replaced a centred
// speech bubble under the stack, which lost the link to the active layer.
//
// Colors: every layer's hover accent is the brand ink green
// (SERVICE_ACCENT, lib/service-accents.ts), matching the two-colour
// service icons; the old per-service accents were retired 2026-10-09.
//
// Content: the reference has no text at all beyond a one-line "Service 0N"
// tag. Per instruction, this version folds in each service's one-line
// description too, and the separate services list that used to sit below
// this graphic on the page has been removed — this component is now the
// only place that service copy lives.
//
// `rail` keeps the rail layout at every width (no alternating side
// callouts): used when something else sits to the stack's left, like the
// Services page's router machine, so no brief ever lands on top of it.
type LayerStackProps = {
  services: Service[];
  rail?: boolean;
};

const FULL_W = 300; // stack width from `sm` up (reference geometry)
const COMPACT_W = 140; // stack width on phones, leaving room for the rail
const BASE_STEP = 64; // vertical layer step at FULL_W; scales with width
const LAYER_RATIO = 0.62;
const TILT_DEG = 58;
const SM_QUERY = "(min-width: 640px)";

// Accent colours live in lib/service-accents.ts, shared with the
// homepage services stack so each service keeps one colour site-wide.

// Full-size stack from `sm` up, compact on phones. Starts at full size so
// the server render and the desktop first paint match.
function useStackWidth(): number {
  const [width, setWidth] = useState(FULL_W);

  useEffect(() => {
    const query = window.matchMedia(SM_QUERY);
    const update = () => setWidth(query.matches ? FULL_W : COMPACT_W);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return width;
}

type CalloutProps = {
  index: number;
  service: Service;
  isActive: boolean;
  side: "left" | "right";
  compact?: boolean;
};

// Dot + connector line + brief pill, pointing back toward its layer.
function Callout({ index, service, isActive, side, compact = false }: CalloutProps) {
  const accent = SERVICE_ACCENT;
  // The rail version slides in from the left instead of nudging outward,
  // so a full-width pill never pushes past the viewport edge.
  const outward = side === "right" ? "14px" : "-14px";
  const shiftX = compact ? (isActive ? "0px" : "-10px") : isActive ? outward : "0px";

  return (
    <div
      className="flex items-center gap-1.5 transition-[opacity,transform] sm:gap-2 duration-300 ease-out motion-reduce:transition-none xl:gap-3"
      style={{
        flexDirection: side === "right" ? "row" : "row-reverse",
        opacity: isActive ? 1 : 0,
        transform: `translateY(-50%) translateX(${shiftX})`,
      }}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
      />
      <span
        className={compact ? "h-px w-5 shrink-0 sm:w-8 lg:w-12" : "h-px w-14 shrink-0 xl:w-20"}
        style={{ background: accent }}
      />
      {/* Brief as the site's service card (components/service-card.tsx),
          the same white card as the home page stack: the service's icon on
          its icon disc, the title and the one-line description. */}
      <span className={compact ? "flex min-w-0 max-w-80 flex-1 flex-col" : "flex w-72 flex-col xl:w-80"}>
        <ServiceCard
          title={service.title}
          description={service.description}
          icon={serviceIcons[index]}
          disc={SERVICE_DISC}
          ink={SERVICE_DISC_INK}
          compact={compact}
        />
      </span>
    </div>
  );
}

export function LayerStack({ services, rail = false }: LayerStackProps) {
  const [active, setActive] = useState<number | null>(null);
  const stackWidth = useStackWidth();
  const step = BASE_STEP * (stackWidth / FULL_W);
  const visualHeight =
    stackWidth * LAYER_RATIO * Math.SQRT2 * Math.cos((TILT_DEG * Math.PI) / 180);
  const count = services.length;
  const mid = (count - 1) / 2;
  const containerHeight = step * (count - 1) + visualHeight + 56;
  const glowAccent = SERVICE_ACCENT;
  const layerCenter = (i: number) => containerHeight / 2 + (i - mid) * step;
  // Reason: each hit band runs from halfway to the layer above to halfway
  // to the layer below, so it is centred on its own diamond. Equal sixths
  // of the container drifted ~55px off the end layers (the top diamond's
  // centre selected the second layer).
  const bandTop = (i: number) => (i === 0 ? 0 : layerCenter(i) - step / 2);
  const bandBottom = (i: number) => (i === count - 1 ? containerHeight : layerCenter(i) + step / 2);

  return (
    <div
      className={
        rail
          ? "flex w-full items-start gap-2 sm:gap-4"
          : "mx-auto flex w-full max-w-2xl items-start gap-2 sm:gap-6 lg:w-fit lg:max-w-none"
      }
    >
      <div
        className={rail ? "relative shrink-0" : "relative shrink-0 lg:mx-auto"}
        style={{ width: stackWidth, height: containerHeight }}
      >
        <div
          aria-hidden
          className="absolute rounded-full transition-[opacity,background] duration-500 ease-out motion-reduce:transition-none"
          style={{
            left: "50%",
            top: "38%",
            width: stackWidth * 0.75,
            height: stackWidth * 0.75,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, color-mix(in oklab, ${glowAccent} 60%, transparent) 0%, transparent 65%)`,
            filter: "blur(30px)",
            opacity: active !== null ? 0.75 : 0.3,
          }}
        />

        {services.map((service, i) => {
          const offset = (i - mid) * step;
          const isActive = active === i;
          const enterDelay = (count - 1 - i) * 0.08;

          return (
            <div
              key={service.title}
              aria-hidden
              className="absolute left-1/2 top-1/2"
              style={{
                width: `${LAYER_RATIO * 100}%`,
                aspectRatio: "1 / 1",
                zIndex: i + 1,
                transform: `translate(-50%, -50%) translateY(${offset}px)`,
                transition: `transform 0.8s cubic-bezier(0.22, 1.2, 0.36, 1) ${enterDelay}s`,
                pointerEvents: "none",
              }}
            >
              <div
                className="layer-bob h-full w-full"
                style={
                  {
                    "--bob-duration": `${4 + i * 0.7}s`,
                    "--bob-delay": `${i * 0.4}s`,
                  } as CSSProperties
                }
              >
                <div
                  className="h-full w-full transition-[background,border-color,box-shadow,transform,opacity] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    borderRadius: "20%",
                    transform: `rotateX(${TILT_DEG}deg) rotateZ(45deg) ${isActive ? "translateZ(14px)" : ""}`,
                    background:
                      "linear-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 100%)",
                    border: isActive
                      ? `1.5px solid ${SERVICE_ACCENT}`
                      : "1px solid color-mix(in oklab, var(--foreground) 10%, transparent)",
                    boxShadow: isActive
                      ? `0 0 18px -2px color-mix(in oklab, ${SERVICE_ACCENT} 55%, transparent)`
                      : "none",
                    opacity: isActive ? 1 : 0.45,
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Invisible hover/focus/tap zones — plain, non-overlapping horizontal
            bands stacked above every diamond, so each layer has an
            unambiguous, evenly sized hit region no matter how much the
            diamonds themselves overlap visually. */}
        {services.map((service, i) => (
          <button
            key={service.title}
            type="button"
            aria-label={`${service.title}: ${service.description}`}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            // Select, never toggle: a tap fires mouseenter (which already
            // activates this layer) and then click, so a toggle here would
            // immediately switch it back off on touch screens. Tapping
            // elsewhere clears it via onBlur.
            onClick={() => setActive(i)}
            className="absolute inset-x-0 cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-ring"
            style={{ top: bandTop(i), height: bandBottom(i) - bandTop(i), zIndex: 100 }}
          >
            <span className="sr-only">
              {service.title}: {service.description}
            </span>
          </button>
        ))}

        {/* `lg` and up: callouts alternate right/left of the centred stack. */}
        {!rail && services.map((service, i) => {
          const side = i % 2 === 0 ? "right" : "left";
          return (
            <div
              key={service.title}
              aria-hidden
              data-cable-ignore
              className="pointer-events-none absolute z-[110] hidden lg:block"
              style={{
                top: layerCenter(i),
                left: side === "right" ? "100%" : "auto",
                right: side === "right" ? "auto" : "100%",
              }}
            >
              <Callout index={i} service={service} isActive={active === i} side={side} />
            </div>
          );
        })}
      </div>

      {/* Below `lg` (or always, with `rail`): a rail to the right of the
          stack, each callout aligned to its own layer's centre. */}
      <div
        aria-hidden
        data-cable-ignore
        className={`pointer-events-none relative min-w-0 flex-1 ${rail ? "" : "lg:hidden"}`}
        style={{ height: containerHeight }}
      >
        {services.map((service, i) => (
          <div
            key={service.title}
            className="absolute inset-x-0"
            style={{ top: layerCenter(i), zIndex: active === i ? 2 : 1 }}
          >
            <Callout index={i} service={service} isActive={active === i} side="right" compact />
          </div>
        ))}
      </div>
    </div>
  );
}
