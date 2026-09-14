"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { CustomizedCard, Service } from "@/lib/content";

// Hand-authored, single-stroke-weight icons (1.5px, rounded joins) — one per
// primaryServices entry, in the same fixed order: Web Design, Web
// Development, Product Design, UI/UX Design, 3D Renders, then a pencil for
// the closing "Customized" card.
const icons = [
  // Web Design — browser window
  (
    <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9h18" />
      <path d="M6.5 6.75h.01M9 6.75h.01" />
    </svg>
  ),
  // Web Development — code brackets
  (
    <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 8 4.5 12l4 4" />
      <path d="M15.5 8l4 4-4 4" />
      <path d="M13.25 5.5 10.75 18.5" />
    </svg>
  ),
  // Product Design — layered squares
  (
    <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="11" height="11" rx="1.5" />
      <path d="M9 15v3a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-3" />
    </svg>
  ),
  // UI/UX Design — viewfinder / frame corners
  (
    <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9V6a2 2 0 0 1 2-2h3" />
      <path d="M20 9V6a2 2 0 0 0-2-2h-3" />
      <path d="M4 15v3a2 2 0 0 0 2 2h3" />
      <path d="M20 15v3a2 2 0 0 1-2 2h-3" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  // 3D Renders — isometric cube
  (
    <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5 20 8v8l-8 4.5L4 16V8Z" />
      <path d="M4 8l8 4.5L20 8" />
      <path d="M12 12.5V21" />
    </svg>
  ),
  // Customized — pencil
  (
    <svg key="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20v-3.5L15 5.5a2 2 0 0 1 2.83 0l1.67 1.67a2 2 0 0 1 0 2.83L8.5 21H4" />
      <path d="M13.5 7.5l3 3" />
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
    <div>
      <div>
        {allCards.map((service, i) => {
          const isCustomized = i === allCards.length - 1;
          return (
            <div
              key={service.title}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="mb-6 last:mb-0"
            >
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={
                  (isCustomized
                    ? "border-sage bg-sage text-background"
                    : "border-cream/10 bg-panel") +
                  " flex items-start gap-6 rounded-2xl border p-8 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
                }
              >
                <div
                  className={
                    isCustomized
                      ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-background/30 text-background"
                      : "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sage/40 text-sage"
                  }
                >
                  <div className="h-5 w-5">{icons[i]}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3
                    className={
                      isCustomized
                        ? "font-display text-2xl uppercase tracking-tight text-background sm:text-3xl"
                        : "font-display text-2xl uppercase tracking-tight text-cream sm:text-3xl"
                    }
                  >
                    {service.title}
                  </h3>
                  <p
                    className={
                      isCustomized
                        ? "max-w-md font-sans text-sm text-background/80 sm:text-base"
                        : "max-w-md font-sans text-sm text-cream/70 sm:text-base"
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

      <div className="mt-6 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-cream/50 sm:flex">
        <span ref={counterRef}>01</span>
        <span className="text-cream/20">/</span>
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
