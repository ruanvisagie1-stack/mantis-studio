"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { CustomizedCard, Service } from "@/lib/content";
import { SERVICE_DISC, SERVICE_DISC_INK } from "@/lib/service-accents";
import { ROUTER_STICKY_TOP } from "@/lib/cables/routers";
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
/** Where down the router the cards pin: its upper body rather than its top
 *  edge, so the stack floats beside the machine (share of its height). */
const PIN_DEPTH = 0.3;
const NAV_CLEARANCE = ROUTER_STICKY_TOP;
/** Where the side column (the router) sits beside the cards. */
const ASIDE_QUERY = "(min-width: 1024px)";

type ServicesStackProps = {
  services: Service[];
  customized: CustomizedCard;
  /** Beside the cards on large screens (above them on phones): the
   *  home page's router machine, which rides alongside the stack. */
  aside?: ReactNode;
};

export function ServicesStack({ services, customized, aside }: ServicesStackProps) {
  const asideRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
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
      // Beside the router, the cards pin partway down it (PIN_DEPTH), and
      // the column starts that far down too, so before and during pinning
      // the stack sits level with the machine's upper body.
      const asideEl = asideRef.current;
      const sticky = asideEl?.querySelector<HTMLElement>("[data-router-sticky]");
      const column = columnRef.current;
      const besideRouter = Boolean(sticky) && window.matchMedia(ASIDE_QUERY).matches;
      const pinOffset = besideRouter && sticky ? Math.round(sticky.offsetHeight * PIN_DEPTH) : 0;
      if (column) column.style.paddingTop = pinOffset ? `${pinOffset}px` : "";
      const pinTop = NAV_CLEARANCE + pinOffset;

      // Uniform stack (2026-10-09): briefs wrap to one, two or three
      // lines, so cards differed in height. A taller card behind a shorter
      // one showed below it, and the pin points below were spaced as if
      // every card matched the first gap, so later cards pinned off their
      // step and back cards' titles peeked through. Every card now takes
      // the tallest card's height while stacked (content stays centred),
      // and each card pins from its own measured position.
      const faces = cards.map((card) => card.firstElementChild as HTMLElement | null);
      const tallest = Math.max(...faces.map((face) => face?.offsetHeight ?? 0));
      faces.forEach((face) => {
        if (face) face.style.minHeight = `${tallest}px`;
      });

      const naturalTops = slots.map((s) => s.getBoundingClientRect().top + window.scrollY);
      const starts = naturalTops.map((top) => top - pinTop);
      const gaps = starts.map((start, i) => (starts[i + 1] ?? start + (start - starts[i - 1])) - start);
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

      // The sticky router beside the cards lets go when its column ends.
      // Size the column so that happens at the same scroll as the cards
      // (sharedEnd): the router has then ridden from the column top down
      // to exactly where the last card is released, and it and its cable
      // scroll on together with the stack instead of leaving early.
      const sizeAside = () => {
        if (!asideEl || !sticky) return;
        if (!window.matchMedia(ASIDE_QUERY).matches) {
          asideEl.style.height = "";
          return;
        }
        const asideTop = asideEl.getBoundingClientRect().top + window.scrollY;
        const release = sharedEnd + NAV_CLEARANCE + sticky.offsetHeight;
        asideEl.style.height = `${Math.round(release - asideTop)}px`;
      };
      sizeAside();
      window.addEventListener("resize", sizeAside);

      // One authoritative counter tracker instead of distributed per-card
      // onEnter/onLeaveBack callbacks — those can fire out of order (or
      // several at once on a fast/discontinuous scroll) and clobber each
      // other, since each only knows its own index, not the overall state.
      const counterTrigger = ScrollTrigger.create({
        start: enterY,
        end: sharedEnd,
        scrub: true,
        onUpdate: (self) => {
          const reached = starts.filter((start) => self.scroll() >= start).length;
          counter.textContent = String(Math.max(1, reached)).padStart(2, "0");
        },
      });

      return () => {
        window.removeEventListener("resize", sizeAside);
        if (asideEl) asideEl.style.height = "";
        if (column) column.style.paddingTop = "";
        counterTrigger.kill();
        scrollTriggers.forEach((st) => st.kill());
        timelines.forEach((tl) => tl.kill());
        cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
        faces.forEach((face) => {
          if (face) face.style.minHeight = "";
        });
        counter.textContent = "01";
      };
    });

    return () => mm.revert();
  }, [services.length]);

  return (
    // Desktop: the cards take a wide first column (up to 42rem, so the
    // briefs have room) flush with the section's left edge, under the "What
    // We Do" label; the router fills the rest and sits flush with the right
    // edge. Both ends line up with the page's content column, so no dead
    // margin is left on either side of the pair.
    <div className="grid gap-12 lg:grid-cols-[minmax(0,42rem)_minmax(18rem,1fr)] lg:gap-14">
      {aside && (
        <div ref={asideRef} className="flex lg:order-2 lg:justify-end">
          {aside}
        </div>
      )}
      <div
        ref={columnRef}
        className="mx-auto w-full max-w-[30rem] lg:order-1 lg:mx-0 lg:max-w-none"
      >
        {/* The cards are solid and pin over each other, so their text rects
          would wall off the page's centre column for its whole height and
          push the cables down the sides. Let cables pass behind them. */}
        <div data-cable-ignore>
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
                    disc={SERVICE_DISC}
                    ink={SERVICE_DISC_INK}
                    dark={isCustomized}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-foreground/70 sm:flex">
          <span ref={counterRef}>01</span>
          <span aria-hidden className="text-foreground/40">/</span>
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
    </div>
  );
}
