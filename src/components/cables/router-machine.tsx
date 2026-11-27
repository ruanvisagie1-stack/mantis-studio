"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { ROUTER_STICKY_TOP, ROUTERS, type RouterId } from "@/lib/cables/routers";
import { presetFor, slugPattern } from "@/lib/cables/presets";
import { PALETTE } from "@/lib/palette";
import { useRouterLife } from "./use-router-life";
import { PULSE_LENGTH, PULSE_START_S } from "@/lib/cables/pulse";

// One router machine on the page: its seamless loop plays while it is on
// screen, and a page cable starts at its port (presets.ts `start`).
//
// The router is sticky inside its own column (on large screens it rides
// alongside the pinned service cards until the stack completes; the
// column's height decides when it lets go). The page
// cable is drawn once in document space (cable-harness.tsx), so it can't
// follow a moving machine. Instead the router carries its own straight
// "tail": a plug in the port and a tube hanging from it down past the
// column, which the column clips at its bottom edge. The page cable starts
// exactly there ([data-cable-source] at the column's bottom, below the
// port), so wherever the router rides, its tail meets the page cable
// seamlessly. On phones the router isn't sticky and the tail is just the
// short drop from the port to the column bottom.
//
// The video's backdrop is graded to the page colour; its edges are also
// feathered so any leftover difference (and the cropped floor shadow)
// fades into the page.

const RETRY_MS = 600;
const FEATHER: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, black 10%, black 90%, transparent), linear-gradient(to bottom, transparent, black 6%, black 94%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};
/** Tail tube, matching the page cable's light style (cable-drawing.tsx). */
const TAIL_WIDTH = 8;
/** Liquid flow speed, px per second (same as the page cable). */
const FLOW_SPEED = 12;
/** Strain-relief boot where the tube leaves the plug, px. */
const BOOT_WIDTH = 9;
const BOOT_LENGTH = 22;
/** Plug face and liquid core size, as a share of the port opening. */
const PLUG_FACE = 78;
const PLUG_CORE = 32;
const FALLBACK_COLOR = PALETTE.brand;
/** Coded status LED, as a share of the frame width, and its idle blink. */
const LED_SIZE = 1.6;
const BLINK_BASE_S = 4.2;
/** Port glow on a signal, as a multiple of the opening width. */
const PORT_GLOW = 2.6;

type RouterMachineProps = {
  id: RouterId;
  /** Sizing classes for the column (the router fills its width). */
  className?: string;
  /** Ride along (sticky) on large screens. Only for a router beside a
   *  pinned stack, whose column the stack sizes (services-stack.tsx);
   *  otherwise the column hugs the router, so the tail is just the short
   *  drop from the port to the router's foot. */
  sticky?: boolean;
};

export function RouterMachine({ id, className = "", sticky = false }: RouterMachineProps) {
  const router = ROUTERS[id];
  const pathname = usePathname();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The tail carries the same liquid, in the same slug pattern, as this
  // router's page cable, so the two read as one tube.
  const preset = presetFor(pathname);
  const index = preset?.cables.findIndex((c) => typeof c.start !== "number" && c.start.router === id) ?? -1;
  const spec = index >= 0 ? preset?.cables[index] : undefined;
  const color = spec?.kind === "wire" ? PALETTE.nearBlack : (spec?.color ?? FALLBACK_COLOR);
  const slugs = slugPattern(preset?.seed ?? 0, Math.max(index, 0));
  // Glass stills (they have a coded LED) tilt and signal; video routers
  // already move.
  useRouterLife(frameRef, router);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;
    // Reduced motion keeps the poster (frame 0) only.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = false;
    let retry = 0;
    // Muted must be set as a property before play() for autoplay to be
    // allowed; Chrome can also refuse play() while it considers the page
    // backgrounded, so a failed play is retried shortly.
    const resume = () => {
      if (!inView || document.hidden) return;
      video.muted = true;
      video.play().then(
        () => window.clearTimeout(retry),
        () => {
          window.clearTimeout(retry);
          retry = window.setTimeout(resume, RETRY_MS);
        },
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) resume();
      else video.pause();
    });
    const onVisibility = () => {
      if (!document.hidden) resume();
    };
    observer.observe(frame);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(retry);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    // overflow: clip (not hidden) trims the tail without making the column
    // a scroll container, which would stop the router sticking.
    <div
      className={`relative [overflow:clip] ${sticky ? "" : "self-start"} ${className}`}
      style={{ ["--router-aspect" as string]: router.aspect }}
    >
      {/* Only sticky on large screens, so `top` is inert below lg. The
          card stack sizes this column so the router lets go exactly when
          the cards do (services-stack.tsx). */}
      <div data-router-sticky className={sticky ? "lg:sticky" : ""} style={{ top: ROUTER_STICKY_TOP }}>
        <div
          ref={frameRef}
          role="img"
          aria-label={`Mantis Studio connector machine (${router.label}) with a cable plugged into its port`}
          className="relative isolate w-full"
          style={{ aspectRatio: router.aspect }}
        >
          {/* The body tilts about the port, so the plug and the tail
              (outside it) stay seated whatever the angle. */}
          <div
            aria-hidden
            className="absolute inset-0 transition-transform duration-300 ease-out [transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]"
            style={{ transformOrigin: `${router.port.x}% ${router.port.y}%` }}
          >
            {router.video ? (
              <video
                ref={videoRef}
                src={router.video}
                poster={router.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover"
                style={FEATHER}
              />
            ) : (
              // A still-only router (its clip is pending): same framing,
              // grading and feathering as a clip's poster.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={router.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={FEATHER}
              />
            )}
            {router.led && <RouterLed id={router.id} led={router.led} />}
          </div>
          {router.led && <PortGlow router={router} />}
          <RouterTail router={router} color={color} slugs={slugs} />
        </div>
      </div>

      {/* Where the page cable picks up: the column's bottom edge, straight
          below the port. */}
      <span
        aria-hidden
        data-cable-source={router.id}
        className="pointer-events-none absolute bottom-0 h-px w-px"
        style={{ left: `${router.port.x}%` }}
      />
    </div>
  );
}

type RouterTailProps = { router: (typeof ROUTERS)[RouterId]; color: string; slugs: number[] };

/** Plug seated in the port, seen head-on, a short strain-relief boot, and
 *  the tube hanging from it. */
function RouterTail({ router, color, slugs }: RouterTailProps) {
  const cycle = slugs.reduce((a, b) => a + b, 0);
  const flow = {
    strokeDasharray: slugs.join(" "),
    animationDuration: `${(cycle / FLOW_SPEED).toFixed(1)}s`,
    ["--flow" as string]: `${-cycle}px`,
  } as CSSProperties;
  return (
    <>
      {/* Tall enough to reach past the column bottom from anywhere the
          sticky router can be; the column clips the rest. */}
      <svg
        aria-hidden
        className="pointer-events-none absolute h-[400vh] -translate-x-1/2"
        style={{ left: `${router.port.x}%`, top: `${router.port.y}%`, width: TAIL_WIDTH }}
      >
        <g fill="none" strokeLinecap="butt">
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke={PALETTE.nearBlack} strokeOpacity={0.2} strokeWidth={5} />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke={PALETTE.offWhite} strokeOpacity={0.8} strokeWidth={4} />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke={color} strokeOpacity={0.3} strokeWidth={1.6} />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke={color} strokeWidth={1.6} className="cable-flow" style={flow} />
          {/* A signal's pulse of light leaving the port (globals.css). */}
          <line
            x1="50%"
            y1="0"
            x2="50%"
            y2="100%"
            stroke={color}
            strokeWidth={2.6}
            className="router-tail-pulse"
            style={
              {
                strokeDasharray: `${PULSE_LENGTH} 100000`,
                ["--pulse-len" as string]: `${PULSE_LENGTH}px`,
                ["--pulse-start" as string]: `${PULSE_START_S}s`,
              } as CSSProperties
            }
          />
        </g>
      </svg>
      {/* Graphite boot: the tube leaves the plug through a short tapered
          sleeve, like a real connector, instead of a bare line. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 rounded-b-[3px] shadow-[1px_2px_3px_rgb(0_0_0/0.25)] [background:linear-gradient(90deg,#161b1c,#4a5457_45%,#1e2426)] [clip-path:polygon(0_0,100%_0,82%_100%,18%_100%)]"
        style={{ left: `${router.port.x}%`, top: `${router.port.y}%`, width: BOOT_WIDTH, height: BOOT_LENGTH }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0f1314] [background:linear-gradient(180deg,#5a6669,#2e3739_50%,#161b1c)]"
        style={{
          left: `${router.port.x}%`,
          top: `${router.port.y}%`,
          width: `${(router.opening.width * PLUG_FACE) / 100}%`,
          height: `${(router.opening.height * PLUG_FACE) / 100}%`,
        }}
      >
        <span className="rounded-full" style={{ width: `${PLUG_CORE}%`, height: `${PLUG_CORE}%`, background: color }} />
      </span>
    </>
  );
}

/** The coded status LED over the still's own LED: an idle irregular blink,
 *  and three flashes on a signal (globals.css). Each router blinks at its
 *  own pace so two never pulse in step. */
function RouterLed({ id, led }: { id: RouterId; led: { x: number; y: number } }) {
  const pace = BLINK_BASE_S + (Number(id.split("-")[1]) % 5) * 0.37;
  return (
    <span
      className="router-led pointer-events-none absolute aspect-square rounded-full bg-[#b8ffc8] mix-blend-screen shadow-[0_0_6px_2px_rgb(83_177_84/0.9),0_0_16px_6px_rgb(83_177_84/0.45)]"
      style={{ left: `${led.x}%`, top: `${led.y}%`, width: `${LED_SIZE}%`, ["--blink" as string]: `${pace.toFixed(2)}s` }}
    />
  );
}

/** Green light spilling from the port while a signal leaves through it. */
function PortGlow({ router }: { router: (typeof ROUTERS)[RouterId] }) {
  return (
    <span
      aria-hidden
      className="router-port-glow pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen [background:radial-gradient(circle,rgb(83_177_84/0.85),rgb(83_177_84/0.35)_40%,transparent_70%)]"
      style={{ left: `${router.port.x}%`, top: `${router.port.y}%`, width: `${router.opening.width * PORT_GLOW}%` }}
    />
  );
}
