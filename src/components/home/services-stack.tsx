"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { CustomizedCard, Service } from "@/lib/content";

// Fifth pass: matched to a reference the user supplied of brilean.com's own
// service-list icons — thin, uniform-stroke line glyphs, no fill blocks, no
// registration-mark framing (that was this file's prior, now-discarded
// direction). One glyph per primaryServices entry, same fixed order as
// before, plus a pencil-and-underline for the closing "Customized" card
// (brilean uses that exact glyph for its own "Customized" entry).
//
// Decorative only — each sits beside its service's visible title text — so
// every svg is `aria-hidden="true"`. Coordinates are hand-plotted literals,
// never computed via Math.cos/sin at render time (see process-graphics.tsx).
const GLYPH_VIEWBOX = "0 0 24 24";
const STROKE = 1.6;

const icons = [
  // Web Design — browser window: chrome dots, address-bar rule, content lines.
  (
    <svg key="0" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="4.5" y="5.5" width="15" height="13" rx="1.8" />
        <path d="M4.5,9 20,9" />
        <path d="M7.5,13 15,13 M7.5,16 12.5,16" />
      </g>
      <circle cx="6.5" cy="7.25" r="0.55" fill="currentColor" />
      <circle cx="8.3" cy="7.25" r="0.55" fill="currentColor" />
    </svg>
  ),
  // Web Development — code brackets.
  (
    <svg key="1" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M9,7.5 5,12 9,16.5" />
        <path d="M15,7.5 19,12 15,16.5" />
      </g>
    </svg>
  ),
  // Product Design — a ruler: measurement and precision, not decoration.
  (
    <svg key="2" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <g transform="rotate(-45 12 12)" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="4" y="10.6" width="16" height="2.8" rx="0.6" />
        <path d="M7,10.6 7,13.4 M10,10.6 10,13.4 M13,10.6 13,13.4 M16,10.6 16,13.4" />
      </g>
    </svg>
  ),
  // UI/UX Design — cursor, outlined rather than solid to match the new set.
  (
    <svg key="3" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <path
        d="M8,6.5 8,17 10.5,14.3 12.3,18.2 14,17.4 12.2,13.5 15.5,13.4 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  ),
  // Agentic Experience Design — a toggle switch: a person leaves an agent
  // switched on, sitting in an outlined track, knob thrown to the active
  // side — "control by design," read as the single bold shape every OS
  // already uses for a tiny "control" glyph, not three small dots. Two
  // prior passes at a node-network concept (a curved handoff arc, then a
  // dot-triangle at two different sizings) both failed the same way once
  // shrunk to icon size: small circles joined by lines of comparable
  // stroke weight merge into one blob with no legible dot-vs-line
  // distinction — a real ceiling on how much detail a 24-unit glyph can
  // carry, not a tuning problem solvable by nudging radii again. A single
  // silhouette sidesteps that ceiling entirely. The track is already
  // symmetric about (12,12) on its own, so the whole glyph centers exactly
  // without needing the knob's offset weight balanced against anything.
  (
    <svg key="4" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <rect x="4" y="8" width="16" height="8" rx="4" fill="none" stroke="currentColor" strokeWidth={STROKE} />
      <circle cx="15.5" cy="12" r="2.8" fill="currentColor" />
    </svg>
  ),
  // 3D Renders — isometric cube.
  (
    <svg key="5" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={STROKE} strokeLinejoin="round" strokeLinecap="round" fill="none">
        <path d="M12,6.5 17,9.25 17,14.75 12,17.5 7,14.75 7,9.25 Z" />
        <path d="M12,12 17,9.25 M12,12 7,9.25 M12,12 12,17.5" />
      </g>
    </svg>
  ),
  // Customized — adjustment sliders at three different settings: mix and
  // match, pick only what the project needs.
  (
    <svg key="6" viewBox={GLYPH_VIEWBOX} aria-hidden="true">
      <g stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" fill="none">
        <path d="M5,8 19,8" />
        <path d="M5,12.5 19,12.5" />
        <path d="M5,17 19,17" />
      </g>
      <circle cx="9" cy="8" r="2.1" fill="currentColor" />
      <circle cx="15" cy="12.5" r="2.1" fill="currentColor" />
      <circle cx="11" cy="17" r="2.1" fill="currentColor" />
    </svg>
  ),
];

// Brilean's own recipe, read directly off its live ScrollTrigger instances:
// each card gets a fixed final scale/position keyed only to its own index —
// 0.9 + i*0.02, settling ~20px lower per index — reached once, briefly, as
// its own turn comes up, then frozen. Earlier cards do NOT keep receding
// every time a later one arrives; nothing about an already-settled card
// changes again after its own short entrance finishes.
const STEP_PX = 20;
const SCALE_STEP = 0.02;
const NAV_CLEARANCE = 110;

type ServicesStackProps = {
  services: Service[];
  customized: CustomizedCard;
};

export function ServicesStack({ services, customized }: ServicesStackProps) {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);

  const allCards = [...services, { title: customized.title, description: customized.description }];

  useEffect(() => {
    const slots = slotRefs.current.filter((s): s is HTMLDivElement => !!s);
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    const counter = counterRef.current;
    if (!counter || slots.length < 2 || cards.length !== slots.length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      // Brilean pins each card individually, one at a time, as its own turn
      // comes up while scrolling — the list drains from the top as items
      // join the stack, rather than the whole section snapping straight into
      // a pre-collapsed deck. Each *slot* (an unstyled wrapper) gets its own
      // ScrollTrigger pin, keyed off its real (measured) position in the
      // plain list. The visible card lives one level *inside* that slot and
      // is what actually animates — GSAP's pin recalculates a pinned
      // element's natural size from its live getBoundingClientRect() on
      // every ScrollTrigger.refresh() (the app already calls this on any
      // document.body resize, for an unrelated Lenis fix), and animating
      // scale/position directly on the pinned element itself feeds that
      // recalculation its own *transformed* box back as if it were the
      // natural one — corrupting every pinned card into converging on the
      // same wrong offset the moment a refresh lands mid-transition.
      // Keeping the pinned slot completely untouched by any of this
      // component's own tweens (GSAP's pin machinery is the only thing that
      // ever sets its `position`) makes refresh safe regardless of when it
      // fires.
      const naturalTops = slots.map((s) => s.getBoundingClientRect().top + window.scrollY);
      const naturalGap = naturalTops[1] - naturalTops[0];
      const enterY = naturalTops[0] - NAV_CLEARANCE;
      const maxDepth = slots.length - 1;
      const sharedEnd = enterY + slots.length * naturalGap;
      const entranceDuration = naturalGap * 0.6;

      const scrollTriggers: ScrollTrigger[] = [];
      const timelines: gsap.core.Timeline[] = [];

      slots.forEach((slot, i) => {
        const card = cards[i];
        const startAt = enterY + i * naturalGap;
        const finalY = -(maxDepth - i) * STEP_PX;
        const finalScale = 1 - (maxDepth - i) * SCALE_STEP;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: slot,
            start: startAt,
            end: sharedEnd,
            scrub: 1,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          },
        });

        tl.set(card, { zIndex: i });
        tl.to(card, { y: finalY, scale: finalScale, duration: entranceDuration, ease: "none" }, 0);

        if (tl.scrollTrigger) scrollTriggers.push(tl.scrollTrigger);
        timelines.push(tl);
      });

      // One authoritative counter tracker instead of distributed per-card
      // onEnter/onLeaveBack callbacks — those can fire out of order (or
      // several at once on a fast/discontinuous scroll) and clobber each
      // other, since each only knows its own index, not the overall state.
      const counterTrigger = ScrollTrigger.create({
        start: enterY,
        end: sharedEnd,
        scrub: true,
        onUpdate: (self) => {
          const activeIndex = Math.min(slots.length - 1, Math.floor(self.progress * slots.length));
          counter.textContent = String(activeIndex + 1).padStart(2, "0");
        },
      });

      return () => {
        counterTrigger.kill();
        scrollTriggers.forEach((st) => st.kill());
        timelines.forEach((tl) => tl.kill());
        cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
        counter.textContent = "01";
      };
    });

    return () => mm.revert();
  }, [services.length]);

  return (
    <div className="mx-auto w-[90%] max-w-2xl">
      <div>
        {allCards.map((service, i) => {
          const isCustomized = i === allCards.length - 1;
          return (
            <div
              key={service.title}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="mb-4 last:mb-0"
            >
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={
                  (isCustomized
                    ? "border-panel bg-panel text-foreground"
                    : "border-foreground/10 bg-background") +
                  " flex items-start gap-4 rounded-2xl border p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
                }
              >
                <div
                  className={
                    isCustomized
                      ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/30 text-foreground"
                      : "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/30 text-foreground"
                  }
                >
                  <div className="h-6 w-6">{icons[i]}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3
                    className={
                      isCustomized
                        ? "font-display font-semibold text-2xl uppercase tracking-tight text-foreground sm:text-3xl"
                        : "font-display font-semibold text-2xl uppercase tracking-tight text-foreground sm:text-3xl"
                    }
                  >
                    {service.title}
                  </h3>
                  <p
                    className={
                      isCustomized
                        ? "max-w-md font-sans text-sm text-foreground/80 sm:text-base"
                        : "max-w-md font-sans text-sm text-foreground/70 sm:text-base"
                    }
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-foreground/50 sm:flex">
        <span ref={counterRef}>01</span>
        <span className="text-foreground/20">/</span>
        <span>{String(allCards.length).padStart(2, "0")}</span>
      </div>

      {/* pinSpacing:false means no card reserves scroll space on its own,
          so nothing stops the next element in the document (the closing
          statement) from scrolling up underneath the still-pinned last
          card. A plain static spacer reserves that room without touching
          document.body's height through JS after mount (see the refresh
          note above for why that matters here). */}
      <div className="hidden h-64 md:block" />
    </div>
  );
}
