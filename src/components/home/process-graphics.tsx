"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";

// One bold, original line-art graphic per "How We Work" step — sage stroke
// on the panel background, matching the single 1.5px stroke weight already
// established by the service-card icons. Each plays once, from the start,
// exactly when its step becomes the active one (driven imperatively via
// `play()` rather than a prop, so the parent doesn't need a React
// re-render per scroll frame to trigger it).
export type ProcessGraphicHandle = {
  play: () => void;
};

// Set only by the mobile fallback (no external trigger reaches it there —
// the desktop sticky panel calls `play()` imperatively instead).
type ProcessGraphicProps = {
  autoPlay?: boolean;
};

const SAGE = "#60CE8B";
const STROKE = 1.5;

// Align — a reticle locking onto its target: rings and crosshairs settle
// into place, then the center holds. Goals and constraints get a fix before
// anything else moves.
export const AlignGraphic = forwardRef<ProcessGraphicHandle, ProcessGraphicProps>(function AlignGraphic(
  { autoPlay },
  ref
) {
  const outerRef = useRef<SVGCircleElement>(null);
  const innerRef = useRef<SVGCircleElement>(null);
  const tickRefs = useRef<(SVGLineElement | null)[]>([]);
  const centerRef = useRef<SVGCircleElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const center = centerRef.current;
    const ticks = tickRefs.current.filter((t): t is SVGLineElement => !!t);
    if (!outer || !inner || !center || ticks.length !== 4) return;

    const outerLen = outer.getTotalLength();
    const innerLen = inner.getTotalLength();
    gsap.set(outer, { strokeDasharray: outerLen, strokeDashoffset: outerLen });
    gsap.set(inner, { strokeDasharray: innerLen, strokeDashoffset: innerLen });
    gsap.set(ticks, { opacity: 0, transformOrigin: "50% 50%" });
    gsap.set(center, { scale: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ paused: true });
    tl.to(outer, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" })
      .to(inner, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, "-=0.35")
      .to(ticks, { opacity: 1, duration: 0.3, ease: "power1.out", stagger: 0.06 }, "-=0.3")
      .to(center, { scale: 1, duration: 0.4, ease: "back.out(3)" }, "-=0.1");
    tlRef.current = tl;
    if (autoPlay) tl.play();

    return () => {
      tl.kill();
    };
  }, [autoPlay]);

  useImperativeHandle(ref, () => ({ play: () => tlRef.current?.restart() }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      <circle ref={outerRef} cx="120" cy="120" r="90" stroke={SAGE} strokeWidth={STROKE} />
      <circle ref={innerRef} cx="120" cy="120" r="55" stroke={SAGE} strokeWidth={STROKE} />
      {[
        [120, 10, 120, 28],
        [120, 212, 120, 230],
        [10, 120, 28, 120],
        [212, 120, 230, 120],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          ref={(el) => {
            tickRefs.current[i] = el;
          }}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={SAGE}
          strokeWidth={STROKE}
        />
      ))}
      <circle ref={centerRef} cx="120" cy="120" r="7" fill={SAGE} />
    </svg>
  );
});

// Design — a blueprint grid drawing itself in, then one cell taking focus:
// structure and hierarchy settled before any single area gets attention.
export const DesignGraphic = forwardRef<ProcessGraphicHandle, ProcessGraphicProps>(function DesignGraphic(
  { autoPlay },
  ref
) {
  const frameRef = useRef<SVGRectElement>(null);
  const gridLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const cellRef = useRef<SVGRectElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const cell = cellRef.current;
    const gridLines = gridLineRefs.current.filter((l): l is SVGLineElement => !!l);
    if (!frame || !cell || gridLines.length !== 4) return;

    const frameLen = frame.getTotalLength();
    gsap.set(frame, { strokeDasharray: frameLen, strokeDashoffset: frameLen });
    gridLines.forEach((line) => {
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.set(cell, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ paused: true });
    tl.to(frame, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" })
      .to(gridLines, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out", stagger: 0.1 }, "-=0.15")
      .to(cell, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.5)" }, "-=0.05");
    tlRef.current = tl;
    if (autoPlay) tl.play();

    return () => {
      tl.kill();
    };
  }, [autoPlay]);

  useImperativeHandle(ref, () => ({ play: () => tlRef.current?.restart() }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      <rect ref={frameRef} x="35" y="35" width="170" height="170" rx="4" stroke={SAGE} strokeWidth={STROKE} />
      {[
        [35, 92, 205, 92],
        [35, 148, 205, 148],
        [92, 35, 92, 205],
        [148, 35, 148, 205],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          ref={(el) => {
            gridLineRefs.current[i] = el;
          }}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={SAGE}
          strokeWidth={STROKE}
          strokeOpacity={0.5}
        />
      ))}
      <rect ref={cellRef} x="94" y="94" width="52" height="52" fill={SAGE} fillOpacity={0.9} />
    </svg>
  );
});

// Build — flat slices stacking up one at a time, each settling before the
// next lands, rather than one long reveal at the end.
const BUILD_LAYERS = [
  { y: 172, w: 170 },
  { y: 130, w: 140 },
  { y: 88, w: 110 },
];

export const BuildGraphic = forwardRef<ProcessGraphicHandle, ProcessGraphicProps>(function BuildGraphic(
  { autoPlay },
  ref
) {
  const layerRefs = useRef<(SVGRectElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const layers = layerRefs.current.filter((l): l is SVGRectElement => !!l);
    if (layers.length !== BUILD_LAYERS.length) return;

    gsap.set(layers, { opacity: 0, y: 24 });

    const tl = gsap.timeline({ paused: true });
    tl.to(layers, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.25 });
    tlRef.current = tl;
    if (autoPlay) tl.play();

    return () => {
      tl.kill();
    };
  }, [autoPlay]);

  useImperativeHandle(ref, () => ({ play: () => tlRef.current?.restart() }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      {BUILD_LAYERS.map((layer, i) => (
        <rect
          key={i}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          x={120 - layer.w / 2}
          y={layer.y}
          width={layer.w}
          height="28"
          rx="5"
          stroke={SAGE}
          strokeWidth={STROKE}
        />
      ))}
    </svg>
  );
});

// Support — a radar ping holding steady: the project stays watched after
// launch instead of going quiet.
export const SupportGraphic = forwardRef<ProcessGraphicHandle, ProcessGraphicProps>(function SupportGraphic(
  { autoPlay },
  ref
) {
  const ringRefs = useRef<(SVGCircleElement | null)[]>([]);
  const centerRef = useRef<SVGCircleElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const rings = ringRefs.current.filter((r): r is SVGCircleElement => !!r);
    const center = centerRef.current;
    if (rings.length !== 3 || !center) return;

    gsap.set(rings, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
    gsap.set(center, { scale: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ paused: true });
    tl.to(center, { scale: 1, duration: 0.3, ease: "back.out(3)" });
    rings.forEach((ring, i) => {
      tl.fromTo(
        ring,
        { scale: 0, opacity: 0.8 },
        { scale: 1, opacity: 0, duration: 1.6, ease: "power1.out", repeat: -1 },
        i * 0.55
      );
    });
    tlRef.current = tl;
    if (autoPlay) tl.play();

    return () => {
      tl.kill();
    };
  }, [autoPlay]);

  useImperativeHandle(ref, () => ({ play: () => tlRef.current?.restart() }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          ref={(el) => {
            ringRefs.current[i] = el;
          }}
          cx="120"
          cy="120"
          r="70"
          stroke={SAGE}
          strokeWidth={STROKE}
        />
      ))}
      <circle ref={centerRef} cx="120" cy="120" r="9" fill={SAGE} />
    </svg>
  );
});
