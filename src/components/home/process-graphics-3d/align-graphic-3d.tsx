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

// Align — an abstract stack of flat plates sharing one vertical axis: a
// literal read of "everything lined up" without borrowing a pictorial
// symbol (an eye, a target). Isometric line-art pass replacing the earlier
// glossy dart-board version — two prior attempts on this icon traced a
// reference picture (three figures, then three hands) and both missed;
// this geometry is an original abstract form built to the brief instead.
// A single dotted teal guide line pierces the stack's exact center — the
// one annotation mark on this icon — with the structural plates always
// LINE_COLOR (never teal) so the accent reads as "axis," not decoration.
// Settles and holds once landed, no idle loop, matching this step's
// "getting a fix" meaning across every prior version of this icon.
const PLATE_COUNT = 5;
const PLATE_WIDTH = 1.3;
const PLATE_DEPTH = 1.3;
const PLATE_HEIGHT = 0.09;
const PLATE_GAP = 0.22;
const PLATE_YS = Array.from({ length: PLATE_COUNT }, (_, i) => (i - (PLATE_COUNT - 1) / 2) * PLATE_GAP);
const GUIDE_TOP = PLATE_YS[PLATE_YS.length - 1] + 0.4;
const GUIDE_BOTTOM = PLATE_YS[0] - 0.4;

type SceneProps = {
  registerReady: (play: () => void) => void;
  scrollProgress: React.RefObject<number>;
  pointerTilt: React.RefObject<{ x: number; y: number }>;
};

function AlignScene({ registerReady, scrollProgress, pointerTilt }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const plateRefs = useRef<(THREE.LineSegments | null)[]>([]);
  const guideGroupRef = useRef<THREE.Group>(null);

  const plateGeometry = useMemo(() => boxEdgesGeometry(PLATE_WIDTH, PLATE_HEIGHT, PLATE_DEPTH), []);

  useEffect(() => {
    const plates = plateRefs.current.filter((p): p is THREE.LineSegments => !!p);
    const guide = guideGroupRef.current;
    if (plates.length !== PLATE_COUNT || !guide) return;

    const reduced = prefersReducedMotion();
    const dur = (seconds: number) => (reduced ? 0 : seconds);

    gsap.set(
      plates.map((p) => p.scale),
      { x: 0, y: 0, z: 0 }
    );
    gsap.set(guide.scale, { x: 0, y: 0, z: 0 });

    // Bottom plate lands first, then up the stack, then the axis pierces
    // through last — the line only means anything once there's a stack to
    // line up.
    const tl = gsap.timeline({ paused: true });
    plates.forEach((plate, i) => {
      tl.to(plate.scale, { x: 1, y: 1, z: 1, duration: dur(0.28), ease: "back.out(2.5)" }, i === 0 ? 0 : "-=0.16");
    });
    tl.to(guide.scale, { x: 1, y: 1, z: 1, duration: dur(0.3), ease: "back.out(2)" }, "-=0.08");

    registerReady(() => tl.restart());

    return () => {
      tl.kill();
    };
  }, [registerReady]);

  useFrame(() => {
    if (!groupRef.current) return;
    applyInteractiveTilt(groupRef.current, scrollProgress.current, pointerTilt.current, 0);
  });

  return (
    <group ref={groupRef}>
      {PLATE_YS.map((y, i) => (
        <lineSegments
          key={i}
          ref={(el) => {
            plateRefs.current[i] = el;
          }}
          geometry={plateGeometry}
          position={[0, y, 0]}
        >
          <lineBasicMaterial color={LINE_COLOR} transparent opacity={LINE_OPACITY} />
        </lineSegments>
      ))}
      <group ref={guideGroupRef}>
        <Line
          points={[
            [0, GUIDE_TOP, 0],
            [0, GUIDE_BOTTOM, 0],
          ]}
          color={ACCENT}
          dashed
          dashSize={0.045}
          gapSize={0.04}
          lineWidth={1.4}
        />
        <mesh position={[0, GUIDE_TOP, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
        <mesh position={[0, GUIDE_BOTTOM, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

export const AlignGraphic3D = forwardRef<ProcessGraphicHandle>(function AlignGraphic3D(_props, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { requestPlay, registerReady } = useDeferredPlay();
  const scrollProgress = useScrollRotationProgress(containerRef);
  const pointerTilt = usePointerTilt(containerRef);
  const mounted = useHasMounted();

  useImperativeHandle(ref, () => ({ play: requestPlay }));

  return (
    // Decorative only — this step's own paragraph text already describes
    // it, same convention as the aria-hidden icons in services-stack.tsx.
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      {mounted ? (
        <Canvas
          orthographic
          camera={{ position: ISO_CAMERA_POSITION, zoom: 130, near: 0.1, far: 20 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <AlignScene registerReady={registerReady} scrollProgress={scrollProgress} pointerTilt={pointerTilt} />
        </Canvas>
      ) : null}
    </div>
  );
});
