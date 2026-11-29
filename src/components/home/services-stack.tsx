"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { CustomizedCard, Service } from "@/lib/content";
import { ServiceCard, serviceIcons as icons } from "@/components/service-card";

// Brilean's own recipe, read directly off its live ScrollTrigger instances:
// each card gets a fixed final scale/position keyed only to its own index —
// 0.9 + i*0.02, settling ~20px lower per index — reached once, briefly, as
// its own turn comes up, then frozen. Earlier cards do NOT keep receding
// every time a later one arrives; nothing about an already-settled card
// changes again after its own short entrance finishes.
// Tighter than the old plates: each settled card peeks ~9px above the next
// and narrows a little more, like the reference's fanned stack.
const STEP_PX = 9;
const SCALE_STEP = 0.035;
/** Viewport top (px) the cards pin at, clear of the logo tile. */
const PIN_TOP = 110;

type ServicesStackProps = {
  services: Service[];
  customized: CustomizedCard;
};

// The cards stand alone, centred, since the router machine that rode beside
// them was removed with the cables (owner, 2026-11-29).
export function ServicesStack({ services, customized }: ServicesStackProps) {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);

  const allCards = [
    ...services,
    { title: customized.title, description: customized.description },
  ];

  useEffect(() => {
    const slots = slotRefs.current.filter((s): s is HTMLDivElement => !!s);
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    const counter = counterRef.current;
    if (!counter || slots.length < 2 || cards.length !== slots.length) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
      () => {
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
        const pinTop = PIN_TOP;

        // Uniform stack (2026-10-09): briefs wrap to one, two or three
        // lines, so cards differed in height. A taller card behind a shorter
        // one showed below it, and the pin points below were spaced as if
        // every card matched the first gap, so later cards pinned off their
        // step and back cards' titles peeked through. Every card now takes
        // the tallest card's height while stacked (content stays centred),
        // and each card pins from its own measured position.
        const faces = cards.map(
          (card) => card.firstElementChild as HTMLElement | null,
        );
        const tallest = Math.max(
          ...faces.map((face) => face?.offsetHeight ?? 0),
        );
        faces.forEach((face) => {
          if (face) face.style.minHeight = `${tallest}px`;
        });

        const naturalTops = slots.map(
          (s) => s.getBoundingClientRect().top + window.scrollY,
        );
        const starts = naturalTops.map((top) => top - pinTop);
        const gaps = starts.map(
          (start, i) =>
            (starts[i + 1] ?? start + (start - starts[i - 1])) - start,
        );
        const enterY = starts[0];
        const maxDepth = slots.length - 1;
        const sharedEnd = starts[maxDepth] + gaps[maxDepth];

        const scrollTriggers: ScrollTrigger[] = [];
        const timelines: gsap.core.Timeline[] = [];

        slots.forEach((slot, i) => {
          const card = cards[i];
          const startAt = starts[i];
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
          tl.to(
            card,
            {
              y: finalY,
              scale: finalScale,
              duration: gaps[i] * 0.6,
              ease: "none",
            },
            0,
          );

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
            const reached = starts.filter(
              (start) => self.scroll() >= start,
            ).length;
            counter.textContent = String(Math.max(1, reached)).padStart(2, "0");
          },
        });

        return () => {
          counterTrigger.kill();
          scrollTriggers.forEach((st) => st.kill());
          timelines.forEach((tl) => tl.kill());
          cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
          faces.forEach((face) => {
            if (face) face.style.minHeight = "";
          });
          counter.textContent = "01";
        };
      },
    );

    return () => mm.revert();
  }, [services.length]);

  return (
    <div className="mx-auto w-full max-w-[42rem]">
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
                className="relative"
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={icons[i]}
                  dark={isCustomized}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 hidden items-center gap-3 font-sans text-sm tracking-[-0.01em] text-black-700 sm:flex">
        <span ref={counterRef}>01</span>
        <span aria-hidden className="text-black-500">
          /
        </span>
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
