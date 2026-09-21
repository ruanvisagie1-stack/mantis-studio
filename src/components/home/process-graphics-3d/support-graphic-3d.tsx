"use client";

import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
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

// Support — a two-tier box stack (a wide base, a smaller product box
// centered on top of it) built from the exact same boxEdgesGeometry
// technique Align's plates and Build's panels already use, so this icon
// reads as part of the same family instead of a different genre entirely.
// The base lands first, the product box lands on it second — a shipped,
// finished thing sitting on its foundation. A dotted teal ring then
// orbits continuously around the whole stack, with a small satellite dot
// riding it — the one annotation mark on this icon, and the most literal
// expression of "ongoing" in the whole set: an actual orbit instead of a
// pulse, read as ongoing monitoring circling something already shipped.
// Everything else in this icon set settles once landed; this is the one
// where the idle motion IS the point, matching this step's "never fully
// settles" personality — the orbit-ring device itself was never the
// problem across three earlier passes (a tapered frustum, a faceted
// globe, a flat radar scan): only the thing it circled kept drifting away
// from the box-stack language the other three icons share. This keeps the
// ring and fixes that.
const BASE_SIZE = 1.3;
const BASE_HEIGHT = 0.28;
const TOP_SIZE = 0.6;
const TOP_HEIGHT = 0.32;
const ORBIT_RADIUS = 0.95;
const ORBIT_Y = BASE_HEIGHT + TOP_HEIGHT * 0.35;
const ORBIT_SEGMENTS = 64;
const ORBIT_SPEED = 0.6; // radians/sec

function circlePoints(radius: number, segments: number, y: number): [number, number, number][] {
  const points: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    points.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius]);
  }
  return points;
}

type SceneProps = {
  registerReady: (play: () => void) => void;
  scrollProgress: React.RefObject<number>;
  pointerTilt: React.RefObject<{ x: number; y: number }>;
};

function SupportScene({ registerReady, scrollProgress, pointerTilt }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const baseRef = useRef<THREE.LineSegments>(null);
  const topRef = useRef<THREE.LineSegments>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const reducedRef = useRef(prefersReducedMotion());

  const baseGeometry = useMemo(() => boxEdgesGeometry(BASE_SIZE, BASE_HEIGHT, BASE_SIZE), []);
  const topGeometry = useMemo(() => boxEdgesGeometry(TOP_SIZE, TOP_HEIGHT, TOP_SIZE), []);
  const orbitPoints = useMemo(() => circlePoints(ORBIT_RADIUS, ORBIT_SEGMENTS, 0), []);

  useEffect(() => {
    const base = baseRef.current;
    const top = topRef.current;
    const orbitGroup = orbitGroupRef.current;
    if (!base || !top || !orbitGroup) return;

    const reduced = prefersReducedMotion();
    reducedRef.current = reduced;
    const dur = (seconds: number) => (reduced ? 0 : seconds);

    gsap.set(base.scale, { x: 0, y: 0, z: 0 });
    gsap.set(top.scale, { x: 0, y: 0, z: 0 });
    gsap.set(orbitGroup.scale, { x: 0, y: 0, z: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.to(base.scale, { x: 1, y: 1, z: 1, duration: dur(0.3), ease: "power2.out" })
      .to(top.scale, { x: 1, y: 1, z: 1, duration: dur(0.26), ease: "back.out(2.5)" }, "-=0.1")
      .to(orbitGroup.scale, { x: 1, y: 1, z: 1, duration: dur(0.3), ease: "back.out(2)" }, "-=0.05");

    registerReady(() => {
      orbitGroup.rotation.y = 0;
      tl.restart();
    });

    return () => {
      tl.kill();
    };
  }, [registerReady]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    applyInteractiveTilt(groupRef.current, scrollProgress.current, pointerTilt.current, 0);
    if (!reducedRef.current && orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += delta * ORBIT_SPEED;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments ref={baseRef} geometry={baseGeometry} position={[0, BASE_HEIGHT / 2, 0]}>
        <lineBasicMaterial color={LINE_COLOR} transparent opacity={LINE_OPACITY} />
      </lineSegments>
      <lineSegments ref={topRef} geometry={topGeometry} position={[0, BASE_HEIGHT + TOP_HEIGHT / 2, 0]}>
        <lineBasicMaterial color={LINE_COLOR} transparent opacity={LINE_OPACITY} />
      </lineSegments>
      <group ref={orbitGroupRef} position={[0, ORBIT_Y, 0]}>
        <Line points={orbitPoints} color={ACCENT} dashed dashSize={0.05} gapSize={0.045} lineWidth={1.4} />
        <mesh position={[ORBIT_RADIUS, 0, 0]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

export const SupportGraphic3D = forwardRef<ProcessGraphicHandle>(function SupportGraphic3D(_props, ref) {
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
          <SupportScene registerReady={registerReady} scrollProgress={scrollProgress} pointerTilt={pointerTilt} />
        </Canvas>
      ) : null}
    </div>
  );
});
