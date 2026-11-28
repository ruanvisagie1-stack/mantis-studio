"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { presetFor } from "@/lib/cables/presets";
import {
  DEFAULT_FRAME,
  DEFAULT_MACHINE,
  MACHINES,
  REMEASURE_EVENT,
  isMachineId,
  type Machine,
  type MachineId,
  type Socket,
} from "@/lib/cables/machines";

// The site footer and the end of every page's cables in one black band.
// The machine (see machines.ts) fills the bottom right corner; the footer
// content (children from SiteFooter) sits in the open space on its left
// and the band ENDS at the footer's last row, nothing below it. On the
// home page the contact CTA (`lead`) is part of the same band, above the
// footer content, so the machine's upper half rises beside it without
// overlapping any other section. On large screens the machine's frame
// (16:9, or the machine's own `frame`) is absolutely placed at the bottom
// and pushed right, so the machine sits in the corner; the frame's empty
// right margin runs off the edge and is clipped. The band is at least as
// tall as the frame: when
// the content is shorter, it is pushed to the bottom and the spare black
// sits above it. Below lg: contact, then the machine full width, then the
// footer content. Pages without a cable preset get the plain footer.
//
// `rest` loops while the machine waits. Machines with a `wake` clip
// cross-fade to it once the band is well into view (the cables have
// just plugged in); it plays once and holds on its final frame. The poster
// is frame 0 of the rest clip, so still, loop, wake and socket positions
// all line up.
//
// Layering inside the band (an isolated cable host): background, the
// video (z -20), drawn sockets if the render has none (z -15), then the
// cable layer (z -10), so cables are drawn over the video and plug into
// the sockets. The band background is sampled from the video backdrop,
// and (unless the machine opts out) the video's top and bottom edges are
// feathered, so the frame edges vanish into it.
//
// [data-cable-photo] asks the harness for its photographic cable style on
// light renders (shaded tubes plus a soft cast shadow instead of neon
// halos); dark renders keep the glowing style.
//
// Compare machines with ?machine=pod, ?machine=satellite, ?machine=robot
// or ?machine=server.

/** How much of the machine must be visible before it wakes. */
const WAKE_THRESHOLD = 0.55;
const PRELOAD_MARGIN = "600px";
const RETRY_MS = 600;
/** Drawn receptacle width, as % of the frame width. */
const SOCKET_WIDTH = 1.05;

const noSubscribe = () => () => undefined;
const readMachineParam = (): MachineId => {
  const value = new URLSearchParams(window.location.search).get("machine");
  return isMachineId(value) ? value : DEFAULT_MACHINE;
};

/** The footer content sits on the page's content column (the same
 *  px-gutter and max-w-6xl as every section), so its left
 *  edge lines up with the sections above; SiteFooter keeps it clear of
 *  the machine on the right. 64px top and bottom on large screens, after
 *  the user's footer reference; 56 / 48 since the 2026-10-03 compaction.
 *  It fills the rest of the band, so the footer can pin its copyright bar
 *  to the band's floor. Below lg the bottom padding also clears the
 *  iPhone home indicator (safe-area-inset-bottom; 0 on desktop). */
function FooterContent({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-1 flex-col px-gutter pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] pt-12 lg:pb-12 lg:pt-14">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">{children}</div>
    </div>
  );
}

type MachineBayProps = {
  children: ReactNode;
  /** Shown at the top of the band on the home page only (the contact CTA). */
  lead?: ReactNode;
};

const LEAD_PATHNAME = "/";


export function MachineBay({ children, lead }: MachineBayProps) {
  const pathname = usePathname();
  // Server renders the default; the client switches after hydration if
  // ?machine= asks for another (no hydration mismatch).
  const machineId = useSyncExternalStore(noSubscribe, readMachineParam, () => DEFAULT_MACHINE);
  if (!presetFor(pathname)) {
    return (
      <footer className="relative overflow-hidden bg-black">
        <FooterContent>{children}</FooterContent>
      </footer>
    );
  }
  // Keyed by page and machine: the footer area persists across client
  // navigation, and each page should start with the machine at rest.
  return (
    <Bay
      key={`${pathname}-${machineId}`}
      machine={MACHINES[machineId]}
      lead={pathname === LEAD_PATHNAME ? lead : null}
    >
      {children}
    </Bay>
  );
}

/** Small metal receptacle drawn over renders that have no sockets. */
function DrawnSocket({ socket, side }: { socket: Socket; side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${socket.x}%`, top: `${socket.y}%`, width: `${SOCKET_WIDTH}%`, zIndex: -15 }}
    >
      <span data-cable-port={side} className="absolute left-1/2 top-0 h-px w-px" />
      <span className="block aspect-[3/4] w-full rounded-t-[35%] rounded-b-sm shadow-[0_1px_2px_rgb(0_0_0/0.35)] [background:linear-gradient(90deg,#8b929a,#e7eaee_45%,#9aa1a8)]" />
      <span className="absolute inset-x-[14%] top-[6%] h-[20%] rounded-full bg-near-black shadow-[0_0_6px_var(--brand)] ring-1 ring-brand" />
    </span>
  );
}

function Bay({ machine, lead, children }: { machine: Machine } & MachineBayProps) {
  const bayRef = useRef<HTMLElement>(null);
  const restRef = useRef<HTMLVideoElement>(null);
  const wakeRef = useRef<HTMLVideoElement>(null);
  const [awake, setAwake] = useState(false);

  // A different machine means different sockets: have the cables re-route.
  useEffect(() => {
    window.dispatchEvent(new Event(REMEASURE_EVENT));
  }, []);

  useEffect(() => {
    const bay = bayRef.current;
    const rest = restRef.current;
    const wake = wakeRef.current;
    if (!bay || !rest) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = false;
    let woken = false;
    let retry = 0;
    const active = () => (woken && wake ? wake : rest);

    // Browsers only autoplay muted video, and React doesn't reliably set
    // the muted *property* before the first play(), so force it here.
    // Chrome also rejects play() on audio-less video while it considers
    // the page backgrounded ("paused to save power"), so a failed play is
    // retried shortly and again whenever the page becomes visible.
    const play = (video: HTMLVideoElement) => {
      video.muted = true;
      return video.play().then(
        () => true,
        () => false,
      );
    };
    const resume = () => {
      if (!inView || document.hidden || (woken && wake?.ended)) return;
      play(active()).then((ok) => {
        window.clearTimeout(retry);
        if (!ok) retry = window.setTimeout(resume, RETRY_MS);
      });
    };

    const startWake = (wake: HTMLVideoElement) => {
      woken = true;
      wake.currentTime = 0;
      play(wake).then((ok) => {
        if (ok) {
          setAwake(true);
          rest.pause();
          return;
        }
        // Couldn't start yet: keep resting and try again shortly.
        woken = false;
        retry = window.setTimeout(() => {
          if (inView && !woken) startWake(wake);
        }, RETRY_MS);
      });
    };

    // Load and run the resting loop only as the band approaches, and
    // pause whichever clip is running while it is off screen.
    const near = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) resume();
        else active().pause();
      },
      { rootMargin: PRELOAD_MARGIN },
    );

    // Loop-only machines have nothing to wake into.
    const wakeUp =
      wake &&
      new IntersectionObserver(
        ([entry]) => {
          if (!woken && entry.intersectionRatio >= WAKE_THRESHOLD) startWake(wake);
        },
        { threshold: WAKE_THRESHOLD },
      );

    const onVisibility = () => {
      if (!document.hidden) resume();
    };

    near.observe(bay);
    wakeUp?.observe(bay);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(retry);
      near.disconnect();
      wakeUp?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const frame = machine.frame ?? DEFAULT_FRAME;
  // Reason: Tailwind needs static class names, so the per-machine frame
  // size and position reach the lg: classes as CSS variables.
  // With maxWidth the width and height stop growing at the cap, and the
  // left edge is measured back from the uncapped right edge, so the
  // machine stays anchored to the same spot near the band's right side.
  const frameRight = frame.left + frame.width;
  const frameWidth = frame.maxWidth ? `min(${frame.width}%, ${frame.maxWidth}rem)` : `${frame.width}%`;
  const frameVars = {
    "--frame-width-narrow": `${frame.narrowWidth ?? 100}%`,
    "--frame-width": frameWidth,
    "--frame-left": frame.maxWidth ? `calc(${frameRight}% - ${frameWidth})` : `${frame.left}%`,
    "--frame-height": frame.maxWidth
      ? `min(${frame.width / frame.aspect}vw, ${frame.maxWidth / frame.aspect}rem)`
      : `${frame.width / frame.aspect}vw`,
  } as CSSProperties;
  // Reason: "sides" must stay fully opaque up to the sockets (81% of the
  // frame for the pavilion), so the render's cables are still visible
  // where the site cables join them; only the last 10% fades. Below lg the
  // frame sits above the footer copy instead of on the band's floor, so
  // its bottom edge (lit concrete) also fades, from 88%, below the joins.
  const feather =
    machine.feather === false
      ? ""
      : machine.feather === "sides"
        ? "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent),linear-gradient(to_bottom,black_88%,transparent)] [mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        : "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_90%,transparent)]";
  const videoClass = `absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ease-out ${feather}`;

  return (
    <footer
      ref={bayRef}
      data-cable-host
      data-cable-photo
      // -mt-px: the section above can end on a fractional pixel, and the
      // anti-aliased seam let the light page show through as a grey line;
      // overlapping by one pixel closes it.
      // Backdrop goes through a variable: an inline background-color reads as
      // text the colour of its background to AI-search audits (geo, 2026-11-27).
      className={`relative -mt-px flex w-full flex-col overflow-hidden bg-[var(--band-backdrop)] lg:min-h-[var(--frame-height)] lg:justify-end`}
      style={{ ...frameVars, "--band-backdrop": machine.backdrop } as CSSProperties}
    >
      {lead}

      {/* The machine's frame: every position below is a % of it. No
          z-index here, so the video and cables share the band's layers. */}
      <div
        role="img"
        aria-label={`Mantis Studio machine (${machine.label}) with the cables plugged in`}
        className="relative w-[var(--frame-width-narrow)] lg:absolute lg:bottom-0 lg:left-[var(--frame-left)] lg:w-[var(--frame-width)]"
        style={{ aspectRatio: frame.aspect }}
      >
        <video
          ref={restRef}
          src={machine.rest}
          poster={machine.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className={`${videoClass} ${awake ? "opacity-0" : "opacity-100"}`}
        />
        {machine.wake && (
          <video
            ref={wakeRef}
            src={machine.wake}
            muted
            playsInline
            preload="none"
            aria-hidden
            className={`${videoClass} ${awake ? "opacity-100" : "opacity-0"}`}
          />
        )}

        {/* Over the video (later at the same z), under the cables. */}
        {machine.tailShade && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background: `radial-gradient(ellipse ${machine.tailShade.rx}% ${machine.tailShade.ry}% at ${machine.tailShade.x}% ${machine.tailShade.y}%, ${machine.backdrop} 55%, transparent)`,
            }}
          />
        )}

        {machine.hardZones.map((z, i) => (
          <span
            key={i}
            aria-hidden
            data-cable-avoid={z.soft ? "soft" : "hard"}
            className="pointer-events-none absolute"
            style={{ left: `${z.left}%`, top: `${z.top}%`, width: `${z.width}%`, height: `${z.height}%` }}
          />
        ))}

        {(["left", "right"] as const).flatMap((side) =>
          machine.sockets[side].map((socket) =>
            machine.drawSockets ? (
              <DrawnSocket key={`${side}-${socket.x}`} socket={socket} side={side} />
            ) : machine.opening ? (
              // The opening's box: the harness drops the cable into it.
              <span
                key={`${side}-${socket.x}`}
                aria-hidden
                data-cable-port={side}
                data-cable-opening=""
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${socket.x}%`,
                  top: `${socket.y}%`,
                  width: `${machine.opening.width}%`,
                  height: `${machine.opening.height}%`,
                }}
              />
            ) : (
              <span
                key={`${side}-${socket.y}`}
                aria-hidden
                data-cable-port={side}
                // "right": the harness brings the cable in from the right
                // and joins it to the render's own cable (machines.ts).
                data-cable-approach={machine.approach ?? "top"}
                data-cable-angle={machine.joinAngle}
                className="pointer-events-none absolute h-px w-px"
                style={{ left: `${socket.x}%`, top: `${socket.y}%` }}
              />
            ),
          ),
        )}
      </div>

      <FooterContent>{children}</FooterContent>
    </footer>
  );
}
