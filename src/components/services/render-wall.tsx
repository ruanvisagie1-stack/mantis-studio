"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import type { GalleryItem } from "@/components/services/render-gallery";

// The 3D page's work as an endless magnifying grid, after the owner's
// second reference (enlightened-music-038237.framer.app/preview, studied
// live 2026-11-29): small square tiles on an even grid (100px tile, 240px
// pitch there), each picture whole inside its square; the tiles near the
// pointer swell (up to ~2.4x) and ease back as it moves on, like a dock.
// Drag pans the grid in any direction and it wraps forever. Our own build,
// on the page's off-white. Phones have no hover, so the grid's centre is
// the magnifier while you drag. A click or tap opens the piece full size
// (render-lightbox.tsx). The curved wall it replaces is in
// backup/nav-current-2026-11-29/render-wall.tsx.

const MAX_SCALE = 2.3;
/** How far the swell reaches from the pointer, in px. */
const REACH_PX = 300;
/** Share of the gap to its target a tile's scale closes each frame. */
const EASE = 0.16;
const FRICTION = 0.93;
const CLICK_SLOP_PX = 6;

type Grid = { pitch: number; tile: number; cols: number; rows: number };
const DESKTOP = { pitch: 210, tile: 92 };
const PHONE = { pitch: 120, tile: 58 };

const mod = (n: number, m: number) => ((n % m) + m) % m;
const thumb = (item: GalleryItem) => (item.base ? `${item.base}-900.jpg` : (item.video?.poster ?? ""));
/** Smooth 0-1 falloff: 1 under the pointer, 0 at REACH_PX and beyond. */
const swell = (d: number) => {
  const t = Math.max(0, 1 - d / REACH_PX);
  return t * t * (3 - 2 * t);
};

type RenderWallProps = {
  items: GalleryItem[];
  onOpen: (index: number) => void;
};

export function RenderWall({ items, onOpen }: RenderWallProps) {
  const wallRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scales = useRef<number[]>([]);
  const offset = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<{ x: number; y: number; moved: number; id: number } | null>(null);
  const [grid, setGrid] = useState<Grid | null>(null);

  // Enough cells that the wrap seam always sits off screen.
  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const measure = () => {
      const size = wall.clientWidth < 640 ? PHONE : DESKTOP;
      const cols = Math.ceil(wall.clientWidth / size.pitch) + 2;
      const rows = Math.ceil(wall.clientHeight / size.pitch) + 2;
      setGrid((g) =>
        g && g.cols === cols && g.rows === rows && g.pitch === size.pitch ? g : { ...size, cols, rows },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wall);
    return () => observer.disconnect();
  }, []);

  const tiles = useMemo(() => {
    if (!grid) return [];
    // Cells step through the work 7 at a time, so a picture's copies land apart.
    const stride = items.length % 7 === 0 ? 1 : 7;
    return Array.from({ length: grid.cols * grid.rows }, (_, i) => ({
      item: (i * stride) % items.length,
      x: (i % grid.cols) * grid.pitch,
      y: Math.floor(i / grid.cols) * grid.pitch,
    }));
  }, [grid, items.length]);

  // One frame loop while the grid is on screen: coast after a fling, ease
  // each tile toward its swell, and write the transforms straight to the
  // DOM (no React render per frame).
  useEffect(() => {
    const wall = wallRef.current;
    if (!wall || !grid) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover)").matches;
    let frame = 0;
    let visible = false;

    const tick = () => {
      const vw = wall.clientWidth;
      const vh = wall.clientHeight;
      const W = grid.cols * grid.pitch;
      const H = grid.rows * grid.pitch;
      if (!drag.current && !still) {
        velocity.current.x *= FRICTION;
        velocity.current.y *= FRICTION;
        offset.current.x += velocity.current.x;
        offset.current.y += velocity.current.y;
      }
      // Touch screens magnify around the centre; a mouse around itself.
      const focus = hover ? pointer.current : { x: vw / 2, y: vh / 2 };
      tiles.forEach((tile, i) => {
        const el = tileRefs.current[i];
        if (!el) return;
        const x = vw / 2 + mod(tile.x + offset.current.x + W / 2, W) - W / 2;
        const y = vh / 2 + mod(tile.y + offset.current.y + H / 2, H) - H / 2;
        const target = focus ? 1 + (MAX_SCALE - 1) * swell(Math.hypot(x - focus.x, y - focus.y)) : 1;
        const now = scales.current[i] ?? 1;
        const scale = still ? target : now + (target - now) * EASE;
        scales.current[i] = scale;
        el.style.transform = `translate3d(${x - grid.tile / 2}px, ${y - grid.tile / 2}px, 0) scale(${scale})`;
        el.style.zIndex = String(Math.round(scale * 10));
      });
      if (visible) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(wall);
    tick();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [grid, tiles]);

  const local = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: 0, id: e.pointerId };
    velocity.current = { x: 0, y: 0 };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    pointer.current = local(e);
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    // Touch pans sideways only, so a vertical swipe still scrolls the page (touch-action: pan-y).
    const dy = e.pointerType === "touch" ? 0 : e.clientY - d.y;
    d.moved += Math.hypot(dx, dy);
    if (d.moved > CLICK_SLOP_PX && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.x = e.clientX;
    d.y = e.clientY;
    offset.current.x += dx;
    offset.current.y += dy;
    velocity.current = { x: dx, y: dy };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved > CLICK_SLOP_PX) return;
    velocity.current = { x: 0, y: 0 };
    const tile = (e.target as HTMLElement).closest<HTMLElement>("[data-item]");
    if (tile) onOpen(Number(tile.dataset.item));
  };

  return (
    <div
      ref={wallRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
      // Edges fade into the page.
      className="relative h-[28rem] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] sm:h-[40rem]"
    >
      {grid &&
        tiles.map((tile, i) => {
          const item = items[tile.item];
          // Only the first copy of each piece is in the tab order and read out.
          const first = i < items.length && tiles.findIndex((t) => t.item === tile.item) === i;
          return (
            <button
              key={i}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              type="button"
              data-item={tile.item}
              tabIndex={first ? 0 : -1}
              aria-hidden={first ? undefined : true}
              aria-label={first ? `Open ${item.title}` : undefined}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(tile.item);
                }
              }}
              className="group absolute left-0 top-0 flex cursor-pointer items-center justify-center outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              style={{ width: grid.tile, height: grid.tile, willChange: "transform" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumb(item)}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none max-h-full max-w-full rounded-[6px] object-contain shadow-raise"
              />
              {item.video && (
                // A small play mark, so a clip reads as a clip before it opens.
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-1 right-1 flex size-4 items-center justify-center rounded-full bg-black/60 text-[7px] text-white"
                >
                  ▶
                </span>
              )}
            </button>
          );
        })}
    </div>
  );
}
