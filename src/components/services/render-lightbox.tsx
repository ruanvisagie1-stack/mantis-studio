"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import type { GalleryItem } from "@/components/services/render-gallery";

// One piece of the 3D page's work, full size (owner, 2026-11-29): the
// picture whole, or the clip playing, beside a short overview of how it was
// made and the tools used (the item's own `made` text). A native modal
// <dialog>, so focus stays inside and Escape closes it; the arrows (and the
// arrow keys) step through the pieces in the current filter.

const LABEL = "font-sans text-sm tracking-[-0.01em]";
const BUTTON =
  "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const pad = (n: number) => String(n).padStart(2, "0");
const srcSet = (base: string) => `${base}-900.jpg 900w, ${base}-1600.jpg 1600w, ${base}-2560.jpg 2560w`;

type RenderLightboxProps = {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onStep: (by: 1 | -1) => void;
};

export function RenderLightbox({ items, index, onClose, onStep }: RenderLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const item = items[index];

  // Open as a modal on mount; hold the page still behind it.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // Focus the close button, not the clip, so the arrow keys step pieces instead of seeking.
    dialog.querySelector<HTMLButtonElement>("[data-close]")?.focus();
    lenis?.stop();
    // No dialog.close() here: its close event would call onClose and shut the
    // viewer on React's dev re-run of effects. Unmounting removes it anyway.
    return () => {
      lenis?.start();
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStep]);

  if (!item) return null;

  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      onClose={onClose}
      // A click on the dark backdrop (the dialog itself, not its content) closes it.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-moss p-0 text-white backdrop:bg-black/60"
    >
      <div className="grid min-h-full gap-8 p-5 pt-20 sm:p-10 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-12">
        <div className="flex items-center justify-center" onClick={(e) => e.target === e.currentTarget && onClose()}>
          {item.video ? (
            <video
              key={item.video.src}
              src={item.video.src}
              poster={item.video.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="max-h-[72dvh] w-auto max-w-full rounded-[6px]"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.base}
              src={`${item.base}-1600.jpg`}
              srcSet={srcSet(item.base ?? "")}
              sizes="(min-width: 1024px) 70vw, 100vw"
              alt={item.alt}
              className="max-h-[72dvh] w-auto max-w-full rounded-[6px] object-contain"
            />
          )}
        </div>

        <div className="flex flex-col gap-5">
          <p className={`${LABEL} text-on-moss-500`}>
            {pad(index + 1)} / {pad(items.length)} · {item.kind}
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] sm:text-4xl">{item.title}</h2>
          <p className="font-sans text-base leading-relaxed text-on-moss-700">{item.description}</p>
          <div className="flex flex-col gap-3 border-t border-white/15 pt-5">
            <p className={`${LABEL} text-on-moss-500`}>How it was made</p>
            <p className="font-sans text-base leading-relaxed text-on-moss-700">{item.made.how}</p>
            <ul aria-label="Tools" className="flex flex-wrap gap-1.5">
              {item.made.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-white/25 px-3 py-1 font-sans text-sm text-white">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" aria-label="Previous piece" onClick={() => onStep(-1)} className={BUTTON}>
              <span aria-hidden>←</span>
            </button>
            <button type="button" aria-label="Next piece" onClick={() => onStep(1)} className={BUTTON}>
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Close"
        data-close
        onClick={onClose}
        className={`${BUTTON} absolute right-4 top-4 sm:right-8 sm:top-8`}
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </dialog>
  );
}
