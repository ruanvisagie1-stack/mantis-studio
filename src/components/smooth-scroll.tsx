"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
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
    // its *content* grows (e.g. a headline animating from an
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

// Lenis lives in the root layout, so it survives client-side navigation and
// keeps easing toward its old target (or a click made mid-glide) on the new
// page. Jump to the top on every page change, unless the link has a #hash
// or it was Back/Forward (the browser restores that position itself).
function ScrollToTopOnNavigate() {
  const lenis = useLenis();
  const pathname = usePathname();
  const historyMove = useRef(false);

  useEffect(() => {
    const onPop = () => {
      historyMove.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const fromHistory = historyMove.current;
    historyMove.current = false;
    if (!lenis || fromHistory || window.location.hash) return;
    lenis.scrollTo(0, { immediate: true, force: true });
  }, [lenis, pathname]);

  return null;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const readReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

export function SmoothScroll({ children }: { children: ReactNode }) {
  // Reduced motion: no Lenis at all, so the page scrolls natively (GSAP's
  // ScrollTrigger works with native scroll, and IntroLoader's useLenis()
  // already handles there being no instance). The server renders the
  // smooth version; the client drops it after hydration if needed.
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, readReducedMotion, () => false);
  if (reducedMotion) return <>{children}</>;

  return (
    <ReactLenis root options={{ autoRaf: false }}>
      <GsapLenisSync />
      <ScrollToTopOnNavigate />
      {children}
    </ReactLenis>
  );
}
