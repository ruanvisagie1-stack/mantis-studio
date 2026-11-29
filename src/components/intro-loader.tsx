"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { INTRO_SEEN_KEY } from "@/lib/intro-loader";

// After madeinevolve.com's intro (owner, 2026-11-29), read off their
// inline intro.js. Their timeline, in frames of 25fps, kept here:
//   f0-21   the mark's dots fly in from all over the screen and pull
//           together in the centre, each with its own start and length
//   f20-39  the two lines slide in through their own masks, the first up
//           from below, the second down from above
//   f52-66  the lines slide back out the way they came
//   f69-90  the dots fly off to the logo in the corner
//   f95     the colour dissolves in loose cells and the page takes over
// Their mark is seven dots; ours is the mantis head sampled into a grid of
// dots, so the head assembles itself in the centre. Everything runs on the
// Web Animations clock, scheduled up front, so a page still loading cannot
// make it late. Previous version: backup/evolve-loader-motion-2026-11-29/.

/** One frame of their 25fps timeline, in ms. */
const F = 40;
/** Dots across the mantis head. */
const GRID = 36;
/** Pixels drawn per grid square when sampling the head. */
const SAMPLE = 12;
/** Share of a grid square the head must cover to get a dot. */
const COVERAGE = 0.4;
const DISSOLVE_MS = 850;
/** Size of a dissolving cell, in px. */
const CELL = 3;
const EASE_GATHER = "cubic-bezier(.22,.61,.36,1)";
const EASE_LINE_IN = "cubic-bezier(.16,.84,.24,1)";
const EASE_LINE_OUT = "cubic-bezier(.62,0,.84,.3)";
const EASE_FLY = "cubic-bezier(.35,0,.55,1)";

/** The mantis head as grid cells [x, y] that are inked. */
async function sampleHead(): Promise<Array<[number, number]>> {
  // Sized explicitly: an SVG with only a viewBox has no size to draw at in
  // every browser.
  const svg = (await (await fetch("/brand/mantis-head.svg")).text()).replace(
    "<svg ",
    '<svg width="512" height="512" ',
  );
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    // Drawn SAMPLE times larger, then each grid square is kept when the
    // head covers enough of it. Drawing straight at GRID size (the first
    // version, 18 across) dropped the thin antennae and closed the gaps
    // between the head's parts and the eye (owner, 2026-11-29).
    const size = GRID * SAMPLE;
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return [];
    ctx.drawImage(img, 0, 0, size, size);
    const alpha = ctx.getImageData(0, 0, size, size).data;
    const cells: Array<[number, number]> = [];
    for (let gy = 0; gy < GRID; gy++)
      for (let gx = 0; gx < GRID; gx++) {
        let sum = 0;
        for (let y = 0; y < SAMPLE; y++)
          for (let x = 0; x < SAMPLE; x++)
            sum += alpha[((gy * SAMPLE + y) * size + gx * SAMPLE + x) * 4 + 3];
        if (sum / (SAMPLE * SAMPLE * 255) > COVERAGE) cells.push([gx, gy]);
      }
    return cells;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Their dissolve's curve: slow in, fast through the middle, slow out. */
const easeInOutCubic = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function IntroLoader() {
  const lenis = useLenis();
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    // The gate script marks "skip" before paint when the intro already
    // played this session (or motion is reduced); CSS hides the overlay.
    if (document.documentElement.dataset.intro === "skip") return;
    const root = rootRef.current;
    const mark = markRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !mark || !canvas || !ctx) return;

    let cancelled = false;
    let frame = 0;
    const timers: number[] = [];
    const anims: Animation[] = [];
    const t0 = performance.now();
    const at = (f: number) => Math.max(0, t0 + f * F - performance.now());
    const later = (f: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, at(f)));
    const dots: Array<{ el: HTMLElement; x: number; y: number }> = [];
    const W = window.innerWidth;
    const H = window.innerHeight;

    // The colour moves onto a canvas so it can dissolve in cells later.
    canvas.width = W;
    canvas.height = H;
    // Read from the token: in dev the effect runs twice and the root is
    // already transparent the second time.
    const moss = getComputedStyle(root).getPropertyValue("--moss");
    ctx.fillStyle = moss;
    ctx.fillRect(0, 0, W, H);
    root.style.background = "transparent";

    sampleHead()
      .catch(() => [] as Array<[number, number]>)
      .then((cells) => {
        if (cancelled) return;

        // f0-21: every dot from somewhere on (or just off) the screen to its place.
        const box = mark.getBoundingClientRect();
        // Whole pixels, so every dot renders sharp instead of blurred
        // across two pixels (owner, 2026-11-29: "more crisp").
        const pitch = Math.max(2, Math.floor(box.width / GRID));
        const dot = Math.max(1, Math.round(pitch * 0.75));
        // Whole-pixel pitch leaves the head a little narrower than the box.
        const pad = Math.round((box.width - GRID * pitch) / 2);
        cells.forEach(([x, y]) => {
          const el = document.createElement("i");
          el.className = "intro-dot";
          Object.assign(el.style, {
            left: `${pad + x * pitch}px`,
            top: `${pad + y * pitch}px`,
            width: `${dot}px`,
            height: `${dot}px`,
          });
          mark.appendChild(el);
          const sx = rand(-0.05, 1.05) * W - (box.left + pad + x * pitch);
          const sy = rand(-0.05, 1.05) * H - (box.top + pad + y * pitch);
          const start = rand(0, 2);
          anims.push(
            el.animate(
              [
                // Each dot lands from three times its size, faded, so the
                // head snaps into focus as it gathers.
                {
                  transform: `translate3d(${sx}px,${sy}px,0) scale(3)`,
                  opacity: 0,
                },
                { opacity: 1, offset: 0.35 },
                { transform: "none", opacity: 1 },
              ],
              {
                duration: (rand(14, 21) - start) * F,
                delay: at(start),
                easing: EASE_GATHER,
                fill: "both",
              },
            ),
          );
          dots.push({ el, x, y });
        });
      });

    // f20-39 in, f52-66 out: each line through its own mask.
    const lineTimes = [
      { from: 1, in: [20, 36], out: [54, 66] },
      { from: -1, in: [23, 39], out: [52, 64] },
    ];
    linesRef.current.forEach((line, k) => {
      if (!line) return;
      const t = lineTimes[k];
      const off = `translate3d(0,${t.from * 104}%,0)`;
      anims.push(
        line.animate([{ transform: off }, { transform: "none" }], {
          duration: (t.in[1] - t.in[0]) * F,
          delay: t.in[0] * F,
          easing: EASE_LINE_IN,
          fill: "both",
        }),
      );
      anims.push(
        line.animate([{ transform: "none" }, { transform: off }], {
          duration: (t.out[1] - t.out[0]) * F,
          delay: t.out[0] * F,
          easing: EASE_LINE_OUT,
          fill: "forwards",
        }),
      );
    });

    // f40-60 (ours, between their gather and fly-off): a pulse sweeps the
    // assembled head left to right, each column swelling and settling.
    later(40, () => {
      dots.forEach(({ el, x }) => {
        anims.push(
          el.animate(
            [
              { transform: "none" },
              { transform: "scale(1.9)", offset: 0.4 },
              { transform: "none" },
            ],
            {
              duration: 7 * F,
              delay: (x / GRID) * 12 * F,
              easing: EASE_LINE_IN,
            },
          ),
        );
      });
    });

    // f69-90: the dots fly into the head of the logo in the corner (the
    // head is the lockup's left square, as tall as the lockup).
    later(69, () => {
      const logo = document
        .querySelector(".site-logo-frame > span")
        ?.getBoundingClientRect();
      if (!logo) return;
      const box = mark.getBoundingClientRect();
      const pitch = Math.max(2, Math.floor(box.width / GRID));
      const pad = Math.round((box.width - GRID * pitch) / 2);
      const scale = logo.height / (GRID * pitch);
      dots.forEach(({ el, x, y }) => {
        const dx = logo.left + x * pitch * scale - (box.left + pad + x * pitch);
        const dy = logo.top + y * pitch * scale - (box.top + pad + y * pitch);
        const start = rand(0, 3);
        anims.push(
          el.animate(
            [
              { transform: "none" },
              { transform: `translate3d(${dx}px,${dy}px,0) scale(${scale})` },
            ],
            {
              duration: (rand(18, 21) - start) * F,
              delay: start * F,
              easing: EASE_FLY,
              fill: "forwards",
            },
          ),
        );
      });
    });

    // f95: the page takes over while the colour dissolves in loose cells.
    later(95, () => {
      document.documentElement.dataset.intro = "done";
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Storage blocked: the intro just plays again on the next load.
      }
      mark.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 300,
        fill: "forwards",
      });
      root.style.pointerEvents = "none";
      // Their dissolve (main.js reveal('red')): the colour leaves in 3px
      // cells, every cell on its own (no front), over 850ms on a cubic
      // ease-in-out. The cells are one pixel each on a small mask canvas,
      // drawn up over the colour without smoothing and cut out of it, so
      // it reads as grain melting away, not blocks (owner, 2026-11-29: the
      // 28px cells looked like a pixelated screen).
      const gw = Math.ceil(W / CELL);
      const gh = Math.ceil(H / CELL);
      const count = gw * gh;
      const order = new Uint32Array(count);
      for (let i = 0; i < count; i++) order[i] = i;
      for (let i = count - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const mask = document.createElement("canvas");
      mask.width = gw;
      mask.height = gh;
      const mctx = mask.getContext("2d");
      if (!mctx) {
        setDone(true);
        return;
      }
      const cells = mctx.createImageData(gw, gh);
      let shown = 0;
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / DISSOLVE_MS);
        const target = Math.floor(easeInOutCubic(k) * count);
        for (; shown < target; shown++) cells.data[order[shown] * 4 + 3] = 255;
        mctx.putImageData(cells, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = moss;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "destination-out";
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(mask, 0, 0, gw * CELL, gh * CELL);
        ctx.globalCompositeOperation = "source-over";
        if (k < 1) frame = requestAnimationFrame(step);
        else setDone(true);
      };
      frame = requestAnimationFrame(step);
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      anims.forEach((anim) => anim.cancel());
      root.style.background = "";
      cancelAnimationFrame(frame);
    };
  }, []);

  // Hold smooth scroll while the overlay covers the page.
  useEffect(() => {
    if (!lenis) return;
    const skip = document.documentElement.dataset.intro === "skip";
    if (!skip && !done) lenis.stop();
    else lenis.start();
  }, [lenis, done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="intro-loader fixed inset-0 z-[100] grid place-items-center bg-moss text-sprout"
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div className="relative flex flex-col items-center gap-6 text-center">
        <div
          ref={markRef}
          className="relative size-[clamp(5.5rem,16vw,7.5rem)]"
        />
        <p className="flex flex-col font-sans text-base leading-[1.3] tracking-[-0.01em]">
          {["Built to Evolve", "© Design & Development Studio"].map(
            (line, k) => (
              <span key={line} className="block overflow-hidden">
                <span
                  ref={(el) => void (linesRef.current[k] = el)}
                  className={`block ${k ? "opacity-70" : ""}`}
                  style={{ transform: `translateY(${k ? -104 : 104}%)` }}
                >
                  {line}
                </span>
              </span>
            ),
          )}
        </p>
      </div>
    </div>
  );
}
