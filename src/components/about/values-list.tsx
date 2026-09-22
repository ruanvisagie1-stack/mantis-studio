"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type Value = {
  title: string;
  description: string;
  icon: ReactNode;
};

type ValuesListProps = {
  values: Value[];
};

// Matches brilean.com/who-we-are's own interaction, measured directly off
// its live computed styles rather than guessed: the reveal is a one-way,
// sticky toggle — hovering a row activates it permanently (icon, sage
// title, description all stay revealed after the mouse leaves), it does
// not revert on mouse-out. All three start neutral/collapsed — no value
// is pre-revealed on load, so the very first thing a visitor sees is the
// same gray, undecorated state for all three, and every reveal genuinely
// comes from their own interaction. This can't be done with plain CSS
// `:hover` (which always reverts), so it needs real state.
// Timing/easing (400ms icon+title, 600ms description, the same
// cubic-bezier(0.645,0.045,0.355,1) on the layout-affecting properties)
// is copied from Brilean's measured `getComputedStyle` values too.
//
// Layout: icon+title live in their own centered row, and the description
// is a separate block below — not one `flex-wrap` line trying to hold all
// three. An earlier version put everything in one wrapping flex row, which
// worked for the two short titles but broke for "Still Watching After
// Launch": it was too long to fit beside its description at this
// container width, so it wrapped unpredictably and landed off-center
// (measured a 251px vs 68px margin mismatch — flex-wrap centers per line,
// but a wrap forced by one specific row's title length isn't something to
// rely on being clean at every width for every title). Stacking title and
// description outright removes the wrap-or-not ambiguity entirely: same
// structure regardless of how long any given title is. The description
// collapses via max-height (not max-width) for the same reason the max-w-0
// trick broke once before on this component (see the earlier fix in this
// file's git history): a fixed-width block only ever needs its height
// animated, so there's no near-zero-width text-wrap explosion to guard
// against.
//
// Below the sm breakpoint (touch devices, no reliable hover) every row
// renders already-revealed and the interaction handlers are no-ops —
// nothing is ever gated behind a trigger a finger can't reach on a small
// screen. On a wide touch device (tablet landscape, touchscreen laptop)
// that's still above that breakpoint, onClick is the real fallback: no
// hover, no native focus-on-tap, but a tap always reveals.
//
// onMouseMove, not onMouseEnter: confirmed live that scrolling this
// section past a completely stationary cursor fired onMouseEnter on every
// row it passed under and revealed all three without the user ever
// touching the mouse — browsers hit-test mouseenter/mouseover against
// whatever's now under the pointer whenever the page scrolls, not just
// when the pointer itself moves. mousemove only fires on genuine pointer
// motion, so scrolling past no longer triggers anything; only actually
// moving the mouse over a row does.
//
// role="button" + onKeyDown makes aria-expanded meaningful (screen readers
// only reliably announce it on an element with a role that supports it)
// and gives the row real Enter/Space activation — a bare div doesn't get
// that automatically the way a native <button> would, even with tabIndex.
//
// motion-reduce:transition-none keeps every state change instant instead
// of animated for prefers-reduced-motion — every other animated component
// in this codebase (Reveal, TypewriterHeading, ScrambleLink, HowWeWork)
// already checks that preference; this is this component's own version of
// the same rule, done in CSS since there's no GSAP timeline here to gate.
export function ValuesList({ values }: ValuesListProps) {
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    values.map(() => false)
  );

  const reveal = (index: number) => {
    setRevealed((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reveal(index);
    }
  };

  return (
    <div className="mt-12 flex flex-col divide-y divide-foreground/10 border-t border-foreground/10">
      {values.map((value, index) => {
        const active = revealed[index];
        return (
          <div
            key={value.title}
            role="button"
            tabIndex={0}
            aria-expanded={active}
            onMouseMove={() => reveal(index)}
            onFocus={() => reveal(index)}
            onClick={() => reveal(index)}
            onKeyDown={handleKeyDown(index)}
            className="flex cursor-pointer flex-col items-center py-10 outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span
                className={`text-teal transition-all duration-[400ms] ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none sm:overflow-hidden ${
                  active
                    ? "sm:max-w-[32px] sm:opacity-100"
                    : "sm:max-w-0 sm:opacity-0"
                }`}
              >
                {value.icon}
              </span>
              <h3 className="font-display font-semibold text-xl uppercase leading-tight tracking-tight text-foreground sm:text-2xl">
                {value.title}
              </h3>
            </div>
            <p
              className={`mx-auto mt-4 max-w-md text-center font-sans text-sm transition-all duration-[600ms] ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none sm:overflow-hidden sm:text-base ${
                active ? "text-feldgrau sm:max-h-40 sm:opacity-100" : "text-foreground/70 sm:max-h-0 sm:opacity-0"
              }`}
            >
              {value.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
