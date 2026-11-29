"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The footer's Moss band (site-footer.tsx), after macmillan.studio's
// footer (owner, 2026-11-29): a full-screen, edge-to-edge band with the
// wordmark set huge and the studio's mark tiled faintly behind it, fading
// out toward the top. On the home page it also shows `lead` (the contact
// block) above the band.
type FooterBandProps = {
  children: ReactNode;
  /** Shown above the band on the home page only. */
  lead?: ReactNode;
};

export function FooterBand({ children, lead }: FooterBandProps) {
  const pathname = usePathname();
  return (
    <footer className="relative bg-moss">
      {pathname === "/" ? lead : null}
      <div className="relative isolate flex min-h-svh flex-col overflow-hidden px-[15px] pb-[calc(96px+env(safe-area-inset-bottom,0px))] pt-[15px] sm:pb-[calc(15px+env(safe-area-inset-bottom,0px))]">
        {/* Two masks: the outer fades the tiles out toward the top, the
            inner cuts the mantis head out of a flat Sprout fill. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
        >
          <div className="absolute inset-0 bg-sprout/[0.06] [mask:url(/brand/mantis-head.svg)_0_0/9rem_repeat] sm:[mask-size:12rem]" />
        </div>
        {children}
      </div>
    </footer>
  );
}
