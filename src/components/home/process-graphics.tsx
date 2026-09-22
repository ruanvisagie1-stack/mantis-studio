"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";

// One solid-glyph mark per "How We Work" step, each a literal read of its
// own step's copy rather than a borrowed abstract symbol: Align is a
// scanning eye (an audit before a pixel moves), Design is a layout taking
// shape — frame and hierarchy guides first, solid content blocks on top
// ("structure first, then surface"), Build is working slices landing one
// at a time, each stamped with a checkmark as it lands ("shipped in
// working slices... checked against spec"), Support is a shield whose
// checkmark lands last (ongoing verification). Every coordinate is a
// hand-plotted literal number, never computed via Math.cos/sin at
// render/module scope — a much earlier version of this file hit a real
// hydration mismatch from doing exactly that, since transcendental
// functions aren't guaranteed bit-identical between server (Node) and
// client (browser) V8 builds. Each graphic plays once, from the start,
// exactly when its step becomes the active one (driven imperatively via
// `play()` rather than a prop, so the parent doesn't need a React
// re-render per scroll frame to trigger it); Design, Build, and Support
// also keep a slow, subtle idle motion running after the reveal — Align
// settles and holds, matching its "getting a fix" meaning.
export type ProcessGraphicHandle = {
  play: () => void;
};

const ACCENT = "#376C77";
const ACCENT_DARK = "#192021";
const ACCENT_STROKE = 3;

// Align — a scanning eye with circuit leads: goals and constraints get a
// clear-eyed audit before a single pixel moves, then the gaze holds still.
export const AlignGraphic = forwardRef<ProcessGraphicHandle>(function AlignGraphic(_props, ref) {
  const eyeRef = useRef<SVGPathElement>(null);
  const pupilRef = useRef<SVGCircleElement>(null);
  const glintRef = useRef<SVGCircleElement>(null);
  const leadRefs = useRef<(SVGLineElement | null)[]>([]);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const eye = eyeRef.current;
    const pupil = pupilRef.current;
    const glint = glintRef.current;
    const leads = leadRefs.current.filter((l): l is SVGLineElement => !!l);
    const nodes = nodeRefs.current.filter((n): n is SVGCircleElement => !!n);
    if (!eye || !pupil || !glint || leads.length !== 3 || nodes.length !== 3) return;

    gsap.set(eye, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set([pupil, glint], { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(nodes, { scale: 0, transformOrigin: "50% 50%" });
    leads.forEach((lead) => {
      const len = lead.getTotalLength();
      gsap.set(lead, { strokeDasharray: len, strokeDashoffset: len });
    });

    const tl = gsap.timeline({ paused: true });
    tl.to(eye, { scale: 1, duration: 0.4, ease: "back.out(2)" })
      .to(pupil, { scale: 1, duration: 0.25, ease: "back.out(3)" }, "-=0.1")
      .to(glint, { scale: 1, duration: 0.2, ease: "back.out(3)" }, "-=0.05")
      .to(leads, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out", stagger: 0.08 }, "-=0.1")
      .to(nodes, { scale: 1, duration: 0.25, ease: "back.out(3)", stagger: 0.08 }, "-=0.25");
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  useImperativeHandle(ref, () => ({ play: () => tlRef.current?.restart() }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      <path ref={eyeRef} d="M30,120 Q120,58 210,120 Q120,182 30,120 Z" fill={ACCENT} />
      <circle ref={pupilRef} cx="120" cy="120" r="28" fill={ACCENT_DARK} />
      <circle ref={glintRef} cx="127" cy="113" r="8" fill={ACCENT} />
      <line ref={(el) => { leadRefs.current[0] = el; }} x1="30" y1="120" x2="8" y2="120" stroke={ACCENT} strokeWidth={ACCENT_STROKE} strokeLinecap="round" />
      <line ref={(el) => { leadRefs.current[1] = el; }} x1="210" y1="120" x2="232" y2="120" stroke={ACCENT} strokeWidth={ACCENT_STROKE} strokeLinecap="round" />
      <line ref={(el) => { leadRefs.current[2] = el; }} x1="120" y1="58" x2="120" y2="34" stroke={ACCENT} strokeWidth={ACCENT_STROKE} strokeLinecap="round" />
      <circle ref={(el) => { nodeRefs.current[0] = el; }} cx="6" cy="120" r="6" fill={ACCENT} />
      <circle ref={(el) => { nodeRefs.current[1] = el; }} cx="234" cy="120" r="6" fill={ACCENT} />
      <circle ref={(el) => { nodeRefs.current[2] = el; }} cx="120" cy="30" r="6" fill={ACCENT} />
    </svg>
  );
});

// Design — a layout taking shape: the outer frame and its hierarchy guides
// (header rule, nav/content split) draw in first — the structure — then the
// solid content blocks land on top of it — the surface. The blocks keep a
// slow, gentle pulse afterward: the surface stays in motion even once the
// structure underneath has settled.
const DESIGN_FRAME_PATH =
  "M58,44 H182 A14,14 0 0 1 196,58 V182 A14,14 0 0 1 182,196 H58 A14,14 0 0 1 44,182 V58 A14,14 0 0 1 58,44 Z";
const DESIGN_GUIDES = [
  { x1: 44, y1: 92, x2: 196, y2: 92 }, // header rule
  { x1: 112, y1: 92, x2: 112, y2: 196 }, // nav / content split
];
const DESIGN_BLOCKS = [
  { x: 56, y: 58, width: 128, height: 24, rx: 6 }, // header
  { x: 56, y: 104, width: 44, height: 80, rx: 6 }, // nav rail
  { x: 124, y: 104, width: 60, height: 34, rx: 6 }, // content, upper
  { x: 124, y: 146, width: 60, height: 38, rx: 6 }, // content, lower
];

export const DesignGraphic = forwardRef<ProcessGraphicHandle>(function DesignGraphic(_props, ref) {
  const frameRef = useRef<SVGPathElement>(null);
  const guideRefs = useRef<(SVGLineElement | null)[]>([]);
  const blockRefs = useRef<(SVGRectElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const breatheRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const guides = guideRefs.current.filter((g): g is SVGLineElement => !!g);
    const blocks = blockRefs.current.filter((b): b is SVGRectElement => !!b);
    if (!frame || guides.length !== DESIGN_GUIDES.length || blocks.length !== DESIGN_BLOCKS.length) return;

    const frameLen = frame.getTotalLength();
    gsap.set(frame, { strokeDasharray: frameLen, strokeDashoffset: frameLen });
    guides.forEach((guide) => {
      const len = guide.getTotalLength();
      gsap.set(guide, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.set(blocks, { scale: 0, transformOrigin: "50% 50%" });

    breatheRef.current?.kill();
    const breathe = gsap
      .timeline({ paused: true, repeat: -1, yoyo: true })
      .to(blocks, { scale: 1.05, duration: 1.2, ease: "sine.inOut", stagger: 0.08 }, 0);
    breatheRef.current = breathe;

    const tl = gsap.timeline({ paused: true });
    tl.to(frame, { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" })
      .to(guides, { strokeDashoffset: 0, duration: 0.25, ease: "power2.out", stagger: 0.08 }, "-=0.1")
      .to(blocks, { scale: 1, duration: 0.28, ease: "back.out(2.5)", stagger: 0.07 }, "-=0.05")
      .call(() => breathe.restart());
    tlRef.current = tl;

    return () => {
      tl.kill();
      breathe.kill();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => {
      breatheRef.current?.pause(0);
      tlRef.current?.restart();
    },
  }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      <path ref={frameRef} d={DESIGN_FRAME_PATH} stroke={ACCENT} strokeWidth={ACCENT_STROKE * 2} />
      {DESIGN_GUIDES.map((g, i) => (
        <line
          key={i}
          ref={(el) => {
            guideRefs.current[i] = el;
          }}
          x1={g.x1}
          y1={g.y1}
          x2={g.x2}
          y2={g.y2}
          stroke={ACCENT}
          strokeWidth={ACCENT_STROKE}
          strokeLinecap="round"
        />
      ))}
      {DESIGN_BLOCKS.map((b, i) => (
        <rect
          key={i}
          ref={(el) => {
            blockRefs.current[i] = el;
          }}
          x={b.x}
          y={b.y}
          width={b.width}
          height={b.height}
          rx={b.rx}
          fill={ACCENT}
        />
      ))}
    </svg>
  );
});

// Build — working slices landing one at a time, bottom to top, each one
// getting its own inspection stamp the moment it lands: a literal read of
// "shipped in working slices... each pass gets checked against the brief
// the same way a weld gets checked against spec." The stamps keep a slow,
// steady pulse afterward — checking never fully stops just because a slice
// already shipped.
const SLICE_WIDTH = 140;
const SLICE_HEIGHT = 28;
const SLICE_X = 50;
const BADGE_CX = 200;
const BUILD_SLICES = [
  { y: 172 }, // ships first, bottom
  { y: 136 },
  { y: 100 },
  { y: 64 }, // ships last, top
];

export const BuildGraphic = forwardRef<ProcessGraphicHandle>(function BuildGraphic(_props, ref) {
  const sliceRefs = useRef<(SVGRectElement | null)[]>([]);
  const badgeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const checkRefs = useRef<(SVGPathElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pulseRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const slices = sliceRefs.current.filter((s): s is SVGRectElement => !!s);
    const badges = badgeRefs.current.filter((b): b is SVGCircleElement => !!b);
    const checks = checkRefs.current.filter((c): c is SVGPathElement => !!c);
    if (slices.length !== BUILD_SLICES.length || badges.length !== BUILD_SLICES.length || checks.length !== BUILD_SLICES.length) return;

    gsap.set(slices, { y: 22, transformOrigin: "50% 50%" });
    gsap.set(badges, { scale: 0, transformOrigin: "50% 50%" });
    checks.forEach((check) => {
      const len = check.getTotalLength();
      gsap.set(check, { strokeDasharray: len, strokeDashoffset: len });
    });

    pulseRef.current?.kill();
    const pulse = gsap
      .timeline({ paused: true, repeat: -1, yoyo: true })
      .to(badges, { scale: 1.1, duration: 1.1, ease: "sine.inOut", stagger: 0.06 }, 0);
    pulseRef.current = pulse;

    const tl = gsap.timeline({ paused: true });
    slices.forEach((slice, i) => {
      tl.to(slice, { y: 0, duration: 0.26, ease: "power2.out" }, i === 0 ? 0 : "-=0.08");
      tl.to(badges[i], { scale: 1, duration: 0.2, ease: "back.out(3)" }, "-=0.06");
      tl.to(checks[i], { strokeDashoffset: 0, duration: 0.18, ease: "power2.out" }, "-=0.04");
    });
    tl.call(() => pulse.restart());
    tlRef.current = tl;

    return () => {
      tl.kill();
      pulse.kill();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => {
      pulseRef.current?.pause(0);
      tlRef.current?.restart();
    },
  }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      {BUILD_SLICES.map((s, i) => (
        <rect
          key={i}
          ref={(el) => {
            sliceRefs.current[i] = el;
          }}
          x={SLICE_X}
          y={s.y}
          width={SLICE_WIDTH}
          height={SLICE_HEIGHT}
          rx="6"
          fill={ACCENT}
        />
      ))}
      {BUILD_SLICES.map((s, i) => (
        <circle
          key={i}
          ref={(el) => {
            badgeRefs.current[i] = el;
          }}
          cx={BADGE_CX}
          cy={s.y + SLICE_HEIGHT / 2}
          r="15"
          fill={ACCENT}
          stroke={ACCENT_DARK}
          strokeWidth="3"
        />
      ))}
      {BUILD_SLICES.map((s, i) => {
        const cy = s.y + SLICE_HEIGHT / 2;
        return (
          <path
            key={i}
            ref={(el) => {
              checkRefs.current[i] = el;
            }}
            d={`M${BADGE_CX - 6},${cy} L${BADGE_CX - 2},${cy + 4} L${BADGE_CX + 7},${cy - 5}`}
            stroke={ACCENT_DARK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      })}
    </svg>
  );
});

// Support — a shield whose checkmark lands last, with a soft protective
// pulse keeping watch on loop: live doesn't mean done, and this is the one
// mark on the page that never fully settles.
const SHIELD_PATH = "M120,35 L188,62 L188,125 Q188,178 120,208 Q52,178 52,125 L52,62 Z";

export const SupportGraphic = forwardRef<ProcessGraphicHandle>(function SupportGraphic(_props, ref) {
  const shieldRef = useRef<SVGPathElement>(null);
  const pulseRef = useRef<SVGPathElement>(null);
  const checkRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const watchRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const shield = shieldRef.current;
    const pulse = pulseRef.current;
    const check = checkRef.current;
    if (!shield || !pulse || !check) return;

    gsap.set(shield, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(pulse, { scale: 1, opacity: 0, transformOrigin: "50% 50%" });
    const checkLen = check.getTotalLength();
    gsap.set(check, { strokeDasharray: checkLen, strokeDashoffset: checkLen });

    watchRef.current?.kill();
    const watch = gsap.timeline({ paused: true, repeat: -1, yoyo: true }).to(pulse, {
      scale: 1.12,
      opacity: 0.45,
      duration: 1.5,
      ease: "sine.inOut",
    });
    watchRef.current = watch;

    const tl = gsap.timeline({ paused: true });
    tl.to(shield, { scale: 1, duration: 0.4, ease: "back.out(2.5)" })
      .to(check, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, "-=0.05")
      .call(() => watch.restart());
    tlRef.current = tl;

    return () => {
      tl.kill();
      watch.kill();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => {
      watchRef.current?.pause(0);
      tlRef.current?.restart();
    },
  }));

  return (
    <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
      <path ref={pulseRef} d={SHIELD_PATH} stroke={ACCENT} strokeWidth={ACCENT_STROKE} fill="none" />
      <path ref={shieldRef} d={SHIELD_PATH} fill={ACCENT} />
      <path ref={checkRef} d="M88,120 L112,145 L158,95" stroke={ACCENT_DARK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});
