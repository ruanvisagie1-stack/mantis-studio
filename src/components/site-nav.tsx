"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type Ref } from "react";
import { ScrambleLink, useScramble } from "@/components/scramble-link";
import { NavMenu } from "@/components/site-nav-menu";
import { PortfolioMenu } from "@/components/site-nav-portfolio";
import { ServicesMenu } from "@/components/site-nav-services";
import { WEB_DESIGN_HREF } from "@/lib/nav-links";
import { BRAND, FOCUS, LINK, PILL } from "@/components/nav-styles";

// Matched to the user's reference, tux.co, from its live computed styles
// (2026-09-26): one centred bar, fixed 15px from the top and always
// visible while scrolling; 59px tall, 15px padding, 10px radius, a dark
// translucent fill with a 30px backdrop blur; about 47.5% of the viewport
// wide on large screens, near full width below that. Type: white, 14px
// uppercase mono, -1.12px tracking (the reference's NB Akademie Mono is
// unlicensed here; the site mono, Fragment Mono, stands in). Links sit 10px
// apart with 5px padding; hovering one fades in a 26px black pill (45%)
// behind it, scaling up from 90% over 0.2s. At the far right, the
// reference's four-square icon opens the site menu (site-nav-menu.tsx), a
// dropdown under the bar at every width (it replaced the phone-only "Menu"
// button, 2026-09-28); its squares pull toward the centre on hover and
// stay pulled in, over the pill, while the menu is open.
//
// The brand is the reference's too (re-measured 2026-09-27): the studio
// name as plain text in the same mono type, 5px above and below, flush
// left. Since 2026-10-04 it also gets the links' hover pill (user's call).
//
// Fill: the reference's neutral grey, rgba(61,61,61), with its 30px blur.
// Its 0.4 opacity sits over dark footage; over this site's off-white
// sections that turns light grey and white text drops to ~2:1, so the same
// grey is more opaque here (0.72): white text holds about 4.7:1 over the
// lightest section and more over the dark ones.

// Portfolio (2026-10-04) is a button, not a link: it opens a dropdown with
// the two portfolio PDFs (site-nav-portfolio.tsx), in the same spot and
// panel as the site menu. Only one dropdown is open at a time.

// Order since 2026-11-27 (user's call): the lead service, the other
// services (a dropdown, like Portfolio), Who We Are, and Portfolio last.

type Panel = "menu" | "portfolio" | "services";

const MENU_ID = "site-menu";
const PORTFOLIO_ID = "portfolio-menu";
const SERVICES_ID = "services-menu";

export function SiteNav() {
  const [open, setOpen] = useState<Panel | null>(null);
  const close = () => setOpen(null);
  const toggle = (panel: Panel) => setOpen((current) => (current === panel ? null : panel));
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const portfolioToggleRef = useRef<HTMLButtonElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  // While a dropdown is open: focus its first link, close it on Escape
  // (handing focus back to its toggle) or on a tap outside the bar.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const toggleRef = { menu: menuToggleRef, portfolio: portfolioToggleRef, services: servicesToggleRef }[open];
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-nav-frame fixed z-50">
      <div className="relative flex h-[59px] items-center justify-between rounded-[10px] bg-[rgba(61,61,61,0.72)] p-[15px] backdrop-blur-[30px]">
        <Link href="/" onClick={close} className={BRAND}>
          Mantis Studio
        </Link>

        <div className="flex items-center gap-[10px]">
          <nav aria-label="Main" className="hidden items-center gap-[10px] sm:flex">
            <ScrambleLink href={WEB_DESIGN_HREF} label="Web Design" onClick={close} className={LINK} />
            <PanelToggle
              ref={servicesToggleRef}
              label="Services"
              controls={SERVICES_ID}
              open={open === "services"}
              onClick={() => toggle("services")}
            />
            <ScrambleLink href="/about" label="Who We Are" onClick={close} className={LINK} />
            <PanelToggle
              ref={portfolioToggleRef}
              label="Portfolio"
              controls={PORTFOLIO_ID}
              open={open === "portfolio"}
              onClick={() => toggle("portfolio")}
            />
          </nav>

          <MenuToggle ref={menuToggleRef} open={open === "menu"} onClick={() => toggle("menu")} />
        </div>

      </div>

      {/* Reason: siblings of the bar, not its children: the bar has its own
          backdrop-filter, and a child's backdrop blur can't see past it to
          the page, so a dropdown would show the page unblurred. The header
          is the positioning box, so they still line up under the bar. */}
      {open === "menu" ? <NavMenu id={MENU_ID} menuRef={menuRef} onNavigate={close} /> : null}
      {open === "portfolio" ? <PortfolioMenu id={PORTFOLIO_ID} menuRef={menuRef} onNavigate={close} /> : null}
      {open === "services" ? <ServicesMenu id={SERVICES_ID} menuRef={menuRef} onNavigate={close} /> : null}
    </header>
  );
}

type PanelToggleProps = {
  ref: Ref<HTMLButtonElement>;
  label: string;
  controls: string;
  open: boolean;
  onClick: () => void;
};

/** A bar item that opens a dropdown (Services, Portfolio): a button, not a
 *  link, whose label scrambles on hover/focus like the links beside it and
 *  keeps its pill while its dropdown is open. */
function PanelToggle({ ref, label, controls, open, onClick }: PanelToggleProps) {
  const { textRef, scramble, scrambleOnHover } = useScramble(label);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      onPointerEnter={scrambleOnHover}
      onFocus={scramble}
      className={`${LINK} cursor-pointer aria-expanded:before:scale-100 aria-expanded:before:opacity-100`}
    >
      <span ref={textRef}>{label}</span>
    </button>
  );
}

// Offsets that pull each corner square 25% toward the centre on hover.
const SQUARES = [
  "left-0 top-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:translate-y-1/4 group-aria-expanded:translate-x-1/4 group-aria-expanded:translate-y-1/4",
  "right-0 top-0 group-hover:-translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:translate-y-1/4 group-aria-expanded:-translate-x-1/4 group-aria-expanded:translate-y-1/4",
  "bottom-0 left-0 group-hover:translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:-translate-y-1/4 group-aria-expanded:translate-x-1/4 group-aria-expanded:-translate-y-1/4",
  "bottom-0 right-0 group-hover:-translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:-translate-y-1/4 group-aria-expanded:-translate-x-1/4 group-aria-expanded:-translate-y-1/4",
];

/** The reference's four-square icon (24px button, 12px glyph of four 4px
 *  squares), toggling the site menu. Icon-only, so it carries an
 *  accessible name; the pill and pulled-in squares mark it open. */
function MenuToggle({ ref, open, onClick }: { ref: Ref<HTMLButtonElement>; open: boolean; onClick: () => void }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={MENU_ID}
      aria-label={open ? "Close menu" : "Open menu"}
      className={`tap-target group relative isolate flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-white ${FOCUS} ${PILL} before:left-1/2 before:top-1/2 before:-ml-[13px] before:-mt-[13px] before:h-[26px] before:w-[26px] aria-expanded:before:scale-100 aria-expanded:before:opacity-100`}
    >
      <span aria-hidden className="relative h-3 w-3">
        {SQUARES.map((position, i) => (
          <span
            key={i}
            className={`absolute h-1 w-1 bg-current transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none ${position}`}
          />
        ))}
      </span>
    </button>
  );
}
