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

// Build — an abstract fanned deck of thin panels, each landing bottom-to-
// top and leaning a little further than the last: working pieces
// accumulating into a finished stack, without a literal checklist glyph.
// A single teal dot marks the top-right corner of the last panel the
// instant it lands — the one annotation mark on this icon, reading as
// "latest arrival" rather than a borrowed checkmark shape. The dot keeps a
// slow idle pulse afterward (same "still watching" personality Build has
// carried across every prior version); the panels themselves hold still
// once landed, since breathing a fanned, rotated stack reads as jitter
// rather than life the way it does on Design's plain cube cluster.
type PanelSpec = { x: number; y: number; z: number; rotationZ: number };
const PANEL_WIDTH = 0.85;
const PANEL_HEIGHT = 1.15;
const PANEL_DEPTH = 0.05;
const PANELS: PanelSpec[] = [
  { x: -0.55, y: -0.5, z: 0.2, rotationZ: -0.16 },
  { x: -0.2, y: -0.14, z: 0.07, rotationZ: -0.06 },
  { x: 0.15, y: 0.22, z: -0.07, rotationZ: 0.06 },
  { x: 0.5, y: 0.58, z: -0.2, rotationZ: 0.16 },
];
const LAST_PANEL_INDEX = PANELS.length - 1;
// Top-right corner of the last panel's local box, nudged forward on Z so
// the dot sits just off the wireframe surface rather than clipping into it.
const LAST_PANEL_DOT_LOCAL: [number, number, number] = [PANEL_WIDTH / 2, PANEL_HEIGHT / 2, PANEL_DEPTH / 2 + 0.05];

type SceneProps = {
  registerReady: (play: () => void) => void;
  scrollProgress: React.RefObject<number>;
  pointerTilt: React.RefObject<{ x: number; y: number }>;
};

function BuildScene({ registerReady, scrollProgress, pointerTilt }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const panelRefs = useRef<(THREE.LineSegments | null)[]>([]);
  const dotRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<gsap.core.Timeline | null>(null);

  const panelGeometry = useMemo(() => boxEdgesGeometry(PANEL_WIDTH, PANEL_HEIGHT, PANEL_DEPTH), []);

  const lastPanel = PANELS[LAST_PANEL_INDEX];
  const dotWorldPosition = useMemo(() => {
    const local = new THREE.Vector3(...LAST_PANEL_DOT_LOCAL);
    local.applyAxisAngle(new THREE.Vector3(0, 0, 1), lastPanel.rotationZ);
    return new THREE.Vector3(lastPanel.x + local.x, lastPanel.y + local.y, lastPanel.z + local.z);
  }, [lastPanel]);

  useEffect(() => {
    const panels = panelRefs.current.filter((p): p is THREE.LineSegments => !!p);
    const dot = dotRef.current;
    if (panels.length !== PANELS.length || !dot) return;

    const reduced = prefersReducedMotion();
    const dur = (seconds: number) => (reduced ? 0 : seconds);

    gsap.set(
      panels.map((p) => p.scale),
      { x: 0, y: 0, z: 0 }
    );
    gsap.set(dot.scale, { x: 0, y: 0, z: 0 });

    pulseRef.current?.kill();
    const pulse = gsap
      .timeline({ paused: true, repeat: -1, yoyo: true })
      .to(dot.scale, { x: 1.25, y: 1.25, z: 1.25, duration: dur(1.1), ease: "sine.inOut" }, 0);
    pulseRef.current = pulse;

    const tl = gsap.timeline({ paused: true });
    panels.forEach((panel, i) => {
      tl.to(panel.scale, { x: 1, y: 1, z: 1, duration: dur(0.26), ease: "back.out(2.5)" }, i === 0 ? 0 : "-=0.12");
    });
    tl.to(dot.scale, { x: 1, y: 1, z: 1, duration: dur(0.2), ease: "back.out(3)" }, "-=0.04");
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
  }, [registerReady]);

  useFrame(() => {
    if (!groupRef.current) return;
    applyInteractiveTilt(groupRef.current, scrollProgress.current, pointerTilt.current, 0);
  });

  return (
    <group ref={groupRef}>
      {PANELS.map((panel, i) => (
        <lineSegments
          key={i}
          ref={(el) => {
            panelRefs.current[i] = el;
          }}
          geometry={panelGeometry}
          position={[panel.x, panel.y, panel.z]}
          rotation={[0, 0, panel.rotationZ]}
        >
          <lineBasicMaterial color={LINE_COLOR} transparent opacity={LINE_OPACITY} />
        </lineSegments>
      ))}
      <mesh ref={dotRef} position={dotWorldPosition}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
    </group>
  );
}

export const BuildGraphic3D = forwardRef<ProcessGraphicHandle>(function BuildGraphic3D(_props, ref) {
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
          <BuildScene registerReady={registerReady} scrollProgress={scrollProgress} pointerTilt={pointerTilt} />
        </Canvas>
      ) : null}
    </div>
  );
});
