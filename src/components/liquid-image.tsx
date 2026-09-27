"use client";

import { useEffect, useRef, type ImgHTMLAttributes } from "react";
import { createLiquidRenderer, type LiquidPoint, type LiquidRenderer, type WakePoint } from "@/lib/liquid-gl";

// A photo in greyscale that floods with colour and ripples like water under
// the pointer, after the user's reference liquidimage.framer.website
// (behaviour in lib/liquid-gl.ts). Used on the Services and Who We Are
// heroes only.
//
// No colour flash on load: on devices that get the effect, the real <img>
// is greyed by CSS from its very first paint (.liquid-image in
// globals.css), and the WebGL canvas then takes over with the identical
// grey. The <img> stays the page's LCP, with its srcset and alt text. If
// WebGL is missing, the img is un-greyed again (data-liquid="off") and
// shows in colour; touch devices and reduced motion never grey it at all.

/** Colour reveal: the radius grows to cover the image on enter and
 *  shrinks away on leave, over this long, ms (the reference's timing). */
const REVEAL_MS = 650;
const REVEAL_RADIUS = 1.5;
/** Pointer positions kept as wake ripples, and for how long, ms. */
const WAKE_POINTS = 8;
const WAKE_MS = 1200;
/** Keep drawing this long after the last activity, so ripples finish, ms. */
const SETTLE_MS = 4000;
const MAX_DPR = 1.5;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** CSS object-position as 0-1 fractions (keywords and % only). */
function objectPosition(img: HTMLImageElement): LiquidPoint {
  const keyword: Record<string, number> = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 };
  const [x = "50%", y = "50%"] = getComputedStyle(img).objectPosition.split(" ");
  const parse = (v: string) => (v in keyword ? keyword[v] : v.endsWith("%") ? parseFloat(v) / 100 : 0.5);
  return { x: parse(x), y: parse(y) };
}

export function LiquidImage({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const host = img?.parentElement;
    if (!img || !canvas || !host) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let renderer: LiquidRenderer | null = null;
    try {
      renderer = createLiquidRenderer(canvas);
    } catch {
      renderer = null;
    }
    if (!renderer) {
      img.dataset.liquid = "off";
      return;
    }
    const gl = renderer;

    const start = performance.now();
    const seconds = (now: number) => (now - start) / 1000;
    let size = { width: 0, height: 0 };
    let mouse: LiquidPoint | null = null;
    let wake: WakePoint[] = [];
    // Reveal radius tween: from -> to, starting at `since`.
    let reveal = { from: 0, to: 0, since: 0, value: 0 };
    let lastActivity = 0;
    let raf = 0;
    let ready = false;

    const frame = (now: number) => {
      raf = 0;
      const progress = Math.min(1, (now - reveal.since) / REVEAL_MS);
      reveal.value = reveal.from + (reveal.to - reveal.from) * easeInOutCubic(progress);
      gl.render({ ...size, mouse, wake, radius: reveal.value, time: seconds(now) });
      if (mouse || progress < 1 || now - lastActivity < SETTLE_MS) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (ready && !raf) raf = requestAnimationFrame(frame);
    };

    const revealTo = (target: number) => {
      if (reveal.to === target) return;
      reveal = { from: reveal.value, to: target, since: performance.now(), value: reveal.value };
      kick();
    };

    // The canvas copies the photo's box within the section, whatever
    // layout the page's breakpoint gives it.
    const fit = () => {
      size = { width: img.offsetWidth, height: img.offsetHeight };
      Object.assign(canvas.style, {
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
      });
      gl.resize(size.width, size.height, Math.min(window.devicePixelRatio || 1, MAX_DPR));
      if (ready) gl.setImage(img, objectPosition(img));
      kick();
    };

    const begin = () => {
      gl.setImage(img, objectPosition(img));
      ready = true;
      fit();
      canvas.style.visibility = "visible";
    };

    const onMove = (event: PointerEvent) => {
      const box = img.getBoundingClientRect();
      const point = {
        x: Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)),
        y: 1 - Math.min(1, Math.max(0, (event.clientY - box.top) / box.height)),
      };
      const now = performance.now();
      mouse = point;
      wake = [...wake.filter((w) => seconds(now) - w.t < WAKE_MS / 1000), { ...point, t: seconds(now) }].slice(-WAKE_POINTS);
      lastActivity = now;
      revealTo(REVEAL_RADIUS);
      kick();
    };
    const onLeave = () => {
      mouse = null;
      lastActivity = performance.now();
      revealTo(0);
    };

    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener("load", begin, { once: true });
    const observer = new ResizeObserver(fit);
    observer.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      img.removeEventListener("load", begin);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gl.dispose();
    };
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img ref={imgRef} className={`liquid-image ${className ?? ""}`} {...props} />
      {/* Hidden until the photo is drawn, then shown at once: the img
          beneath is already grey, so no fade is needed. */}
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none invisible absolute" />
    </>
  );
}
