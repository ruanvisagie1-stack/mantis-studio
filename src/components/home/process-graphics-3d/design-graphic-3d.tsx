"use client";

import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import type { ProcessGraphicHandle } from "@/components/home/process-graphics";
import {
  ACCENT,
  ISO_CAMERA_POSITION,
  LINE_COLOR,
  LINE_OPACITY,
  applyInteractiveTilt,
  boxEdgesGeometry,
  prefersReducedMotion,
  useDeferredPlay,
  useHasMounted,
  usePointerTilt,
  useScrollRotationProgress,
} from "./shared";

// Design — a centered ziggurat: four tiers, each strictly smaller than the
// one below and stacked dead-center on it (never offset sideways), landing
// bottom-to-top. "Hierarchy" reads directly as literal levels narrowing
// upward; "structure first, then surface" reads as the wide founding tiers
// settling before the smallest, teal-accented cap lands last — the one
// annotation mark on this icon, a real volume rather than a separate dot,
// since it IS the surface layer, not a label pointing at one. Two earlier
// passes both leaned on a floor grid (first as flat marker dots, then as a
// grid etched into a single raised plate) — different execution, same
// underlying motif, and the second still read as "the same grid-with-dots
// icon" once shipped. A third pass with adjacent header/nav/content boxes
// tangled into crossing lines (wireframe has no hidden-line removal, so
// nearby boxes' edges visually collide). Nested, strictly-shrinking tiers
// sidestep both problems at once: no grid motif anywhere, and every tier's
// footprint sits fully inside the one below it, so there is nothing for
// its lines to cross.
type TierSpec = { size: number; height: number; accent?: boolean };
const TIERS: TierSpec[] = [
  { size: 1.5, height: 0.3 },
  { size: 1.05, height: 0.26 },
  { size: 0.65, height: 0.22 },
  { size: 0.32, height: 0.18, accent: true },
];

function tierCenterYs(tiers: TierSpec[]): number[] {
  let cumulative = 0;
  return tiers.map((tier) => {
    const centerY = cumulative + tier.height / 2;
    cumulative += tier.height;
    return centerY;
  });
}

type SceneProps = {
  registerReady: (play: () => void) => void;
  scrollProgress: React.RefObject<number>;
  pointerTilt: React.RefObject<{ x: number; y: number }>;
};

function DesignScene({ registerReady, scrollProgress, pointerTilt }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tierRefs = useRef<(THREE.LineSegments | null)[]>([]);
  const pulseRef = useRef<gsap.core.Timeline | null>(null);

  const tierGeometries = useMemo(() => TIERS.map((t) => boxEdgesGeometry(t.size, t.height, t.size)), []);
  const tierCenters = useMemo(() => tierCenterYs(TIERS), []);
  const capIndex = TIERS.length - 1;

  useEffect(() => {
    const tiers = tierRefs.current.filter((t): t is THREE.LineSegments => !!t);
    if (tiers.length !== TIERS.length) return;

    const reduced = prefersReducedMotion();
    const dur = (seconds: number) => (reduced ? 0 : seconds);
    const cap = tiers[capIndex];

    gsap.set(
      tiers.map((t) => t.scale),
      { x: 0, y: 0, z: 0 }
    );

    pulseRef.current?.kill();
    const pulse = gsap
      .timeline({ paused: true, repeat: -1, yoyo: true })
      .to(cap.scale, { x: 1.12, y: 1.12, z: 1.12, duration: dur(1.2), ease: "sine.inOut" }, 0);
    pulseRef.current = pulse;

    const tl = gsap.timeline({ paused: true });
    tiers.forEach((tier, i) => {
      const isCap = i === capIndex;
      tl.to(
        tier.scale,
        { x: 1, y: 1, z: 1, duration: dur(isCap ? 0.24 : 0.26), ease: isCap ? "back.out(3)" : "back.out(2.5)" },
        i === 0 ? 0 : "-=0.13"
      );
    });
    if (!reduced) tl.call(() => pulse.restart());
    else pulse.progress(1).pause();

    registerReady(() => {
      pulseRef.current?.pause(0);
      tl.restart();
    });

    return () => {
      tl.kill();
      pulse.kill();
    };
  }, [registerReady, capIndex]);

  useFrame(() => {
    if (!groupRef.current) return;
    applyInteractiveTilt(groupRef.current, scrollProgress.current, pointerTilt.current, 0);
  });

  return (
    <group ref={groupRef}>
      {TIERS.map((tier, i) => (
        <lineSegments
          key={i}
          ref={(el) => {
            tierRefs.current[i] = el;
          }}
          geometry={tierGeometries[i]}
          position={[0, tierCenters[i], 0]}
        >
          <lineBasicMaterial color={tier.accent ? ACCENT : LINE_COLOR} transparent opacity={LINE_OPACITY} />
        </lineSegments>
      ))}
    </group>
  );
}

export const DesignGraphic3D = forwardRef<ProcessGraphicHandle>(function DesignGraphic3D(_props, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { requestPlay, registerReady } = useDeferredPlay();
  const scrollProgress = useScrollRotationProgress(containerRef);
  const pointerTilt = usePointerTilt(containerRef);
  const mounted = useHasMounted();

  useImperativeHandle(ref, () => ({ play: requestPlay }));

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      {mounted ? (
        <Canvas
          orthographic
          camera={{ position: ISO_CAMERA_POSITION, zoom: 130, near: 0.1, far: 20 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <DesignScene registerReady={registerReady} scrollProgress={scrollProgress} pointerTilt={pointerTilt} />
        </Canvas>
      ) : null}
    </div>
  );
});
