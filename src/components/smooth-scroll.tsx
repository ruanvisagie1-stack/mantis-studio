"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Drives Lenis from GSAP's own ticker (instead of Lenis's internal rAF loop)
// so smooth scroll and ScrollTrigger stay on the exact same frame clock.
// Pattern is the one documented in the Lenis package's own README.
function GsapLenisSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Lenis's own autoResize watches document.documentElement, which on the
    // root <html> element doesn't reliably report a size change when only
    // its *content* grows (e.g. the typewriter headline animating from an
    // empty string up to several lines of text) — a documented Lenis/browser
    // quirk. Without this, Lenis keeps clamping scroll to a stale (too-short)
    // limit and the page appears to stop scrolling before the real bottom.
    // Watching body directly and forcing both Lenis and ScrollTrigger to
    // re-measure fixes it regardless of which component caused the growth.
    let raf = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(document.body);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      resizeObserver.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: false }}>
      <GsapLenisSync />
      {children}
    </ReactLenis>
  );
}
