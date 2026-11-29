"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { StackShape } from "@/components/services/stack-shapes";

// A chapter as one of saapro.ae's numbered boxes (owner, 2026-11-29, the
// Web Design page): the index top left, the title, the copy, and a flat
// Moss shape top right. From lg the boxes are sticky and pile up as you
// scroll, each one stopping a title strip lower than the last, so the
// strips of the boxes you have read stay on screen above the one you are
// reading. Each box is a shade darker than the one before, as on Saapro.
//
// Every box keeps its own strip (owner, 2026-11-29: from 004 the old cap of
// two strips let each box cover the last one whole). Every box sticks; when
// the pile is taller than the screen the earlier boxes stop higher, so the
// oldest strips leave the top and the newest box always fits.
//
// A sticky box only stops while its group runs on below it, so the last box
// of a pile could never stop: it slid up over the strips (owner, 2026-11-29,
// every service page). Each group ends with a hold (StackHold): a short run
// of empty scroll that lets the last box settle into its slot before the
// whole pile scrolls away. Boxes stack within
// their group (a parent element): a wide piece between groups, such as the
// AI page's agent flow, ends one pile and the next starts fresh.

/** Where the first box of a pile sticks, clear of the fixed logo. */
const BASE_TOP = 96;
/** Height of the title strip each read box leaves showing: the box's
 *  16px top padding plus its 30px title. On shorter screens it tightens,
 *  down to MIN_STRIP (the title's capitals still show), until every box of
 *  the pile fits its slot. */
const STRIP = 56;
const MIN_STRIP = 44;
/** Room a stuck box must leave under itself. */
const BOTTOM_GAP = 12;
const DESKTOP = "(min-width: 1024px)";
/** A box counts as covered once the next one is this close under its top:
 *  past the title strip, where its shape would start to be cut off. */
const COVERED_AT = 120;

function layoutStack() {
  const boxes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-stack-box]"),
  );
  const desktop = window.matchMedia(DESKTOP).matches;
  const groups = new Set(boxes.map((box) => box.parentElement));
  groups.forEach((group) => {
    const pile = boxes.filter((box) => box.parentElement === group);
    // How far the pile overruns the screen at a given strip. On a short
    // screen (owner, 2026-11-29: 720px tall) the oldest strips now rise
    // off the top; a box no longer gives up its slot and slides over the
    // strips, as the first version did.
    const overflow = (strip: number) =>
      Math.max(
        0,
        ...pile.map(
          (box, i) =>
            BASE_TOP +
            i * strip +
            box.offsetHeight +
            BOTTOM_GAP -
            window.innerHeight,
        ),
      );
    let strip = STRIP;
    while (strip > MIN_STRIP && overflow(strip) > 0) strip -= 4;
    // From the last box back: each sits in its slot, or higher if its own
    // height or the box after it needs, always a strip above the next.
    const tops: number[] = [];
    for (let i = pile.length - 1; i >= 0; i--) {
      const fit = window.innerHeight - pile[i].offsetHeight - BOTTOM_GAP;
      const below = i < pile.length - 1 ? tops[i + 1] - strip : Infinity;
      tops[i] = Math.min(BASE_TOP + i * strip, fit, below);
    }
    pile.forEach((box, i) => {
      box.style.position = "";
      box.style.top = desktop ? `${tops[i]}px` : "";
    });
    const hold = group?.querySelector<HTMLElement>(
      ":scope > [data-stack-hold]",
    );
    if (hold) hold.hidden = !desktop || pile.length < 2;
  });
}

/** The end of a pile: empty scroll, desktop only, shown by layoutStack. */
export function StackHold() {
  return (
    <div aria-hidden data-stack-hold hidden className="h-[35svh] shrink-0" />
  );
}

type StackBoxProps = {
  index: number;
  total: number;
  title: ReactNode;
  /** Copy across the middle and right columns, under the title row: for
   *  wide content such as the project steps. */
  wide?: boolean;
  /** Which shape (stack-shapes.tsx) the box shows. Defaults to its index. */
  shape?: number;
  children: ReactNode;
};

export function StackBox({
  index,
  total,
  title,
  wide,
  shape,
  children,
}: StackBoxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const desktop = window.matchMedia(DESKTOP);
    layoutStack();
    const observer = new ResizeObserver(layoutStack);
    observer.observe(box);
    window.addEventListener("resize", layoutStack);
    desktop.addEventListener("change", layoutStack);
    // Once the next box slides over this one, only the title strip shows;
    // the 96px shape would show as a cut-off sliver at its right, so it
    // fades out (owner, 2026-11-29) and back in when the box is uncovered.
    // The next box of the same pile (anchors sit between the boxes).
    const pile = Array.from(
      box.parentElement?.querySelectorAll<HTMLElement>(
        ":scope > [data-stack-box]",
      ) ?? [],
    );
    const next = pile[pile.indexOf(box) + 1] ?? null;
    let frame = 0;
    const checkCovered = () => {
      frame = 0;
      if (!next) return;
      const covered =
        next.getBoundingClientRect().top <
        box.getBoundingClientRect().top + COVERED_AT;
      box.toggleAttribute("data-covered", covered);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(checkCovered);
    };
    checkCovered();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layoutStack);
      desktop.removeEventListener("change", layoutStack);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // 0% Sand on the first box, rising to 45% on the last.
  const shade = total > 1 ? Math.round((index / (total - 1)) * 45) : 0;

  return (
    <div
      ref={ref}
      data-stack-box
      className="group/box relative rounded-[20px] p-6 sm:p-8 lg:pt-4 lg:sticky lg:shadow-stack"
      style={{
        background: `color-mix(in srgb, var(--sand) ${shade}%, var(--box))`,
      }}
    >
      {/* Saapro's long box: the index at the left edge, title and copy
          from about a quarter of the way across, the shape on the right.
          The shape column is only as wide as the shape (owner, 2026-11-29:
          a third of the box left the copy in a narrow column with empty
          space beside it). Every shape is 96px, top right, level with the
          title (owner, 2026-11-29: one size and one place in every box;
          the mix of 144px and 48px read as a mistake, and shrunk shapes
          lost detail). Wide copy starts under the title row; there the shape sits out of the
          grid in the same spot, so the 96px shape no longer pushes the copy
          70px below the title (Refactoring UI audit 3.1, 2026-11-29), and the
          copy keeps clear of it with right padding. */}
      <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)_9rem] lg:gap-x-10">
        <span className="font-sans text-sm tracking-[-0.01em] text-foreground">
          {String(index + 1).padStart(3, "0")}
        </span>
        <h2 className="font-display text-3xl font-normal leading-none tracking-[-0.03em] text-foreground">
          {title}
        </h2>
        <StackShape
          index={shape ?? index}
          className={`hidden size-24 self-start justify-self-end transition-opacity duration-300 group-data-[covered]/box:opacity-0 lg:block ${wide ? "lg:absolute lg:right-8 lg:top-4" : "lg:col-start-3 lg:row-start-1 lg:row-span-2"}`}
        />
        <div
          className={`col-span-2 mt-5 flex flex-col gap-3 lg:col-start-2 ${wide ? "lg:col-span-2 lg:row-start-2 lg:pr-28" : "lg:col-span-1"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
