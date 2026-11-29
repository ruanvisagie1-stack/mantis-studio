"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type MouseEvent, type Ref } from "react";
import { gsap } from "@/lib/gsap";
import { NavMenu } from "@/components/site-nav-menu";
import { PILL } from "@/components/nav-styles";

// Navigation after saapro.ae (owner, 2026-11-29): no top bar. The logo sits
// top right with no tile (owner's call, same day): white with
// mix-blend-difference, so it turns dark over the light sections and light
// over the dark ones and the film, always readable. On the home page a
// click scrolls back to the top instead of reloading the page; the site menu is one button, bottom
// right, that opens the full menu (site-nav-menu.tsx) upward. Both are
// fixed, so they stay on screen while scrolling, on phones and desktop alike.
// The old bar (tux.co-style links plus Services and Portfolio dropdowns) is
// in backup/no-black-bottom-nav-2026-11-29/; site-nav-services.tsx and
// site-nav-portfolio.tsx are no longer used.
//
// Glass: the old bar's grey, rgba(61,61,61) at 0.72 with a 30px blur, so
// white and cream marks hold contrast over the light sections and the dark.

const GLASS = "bg-[rgba(61,61,61,0.72)] backdrop-blur-[30px]";
// Its own ring: the shared FOCUS style sets a 5px radius, wrong for these tiles.
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-white/70";
// The logo as a CSS mask, so one SVG takes any fill colour.
const LOCKUP_MASK =
  "block aspect-[5471.9/2202.6] [mask:url(/brand/mantis-studio-lockup.svg)_center/contain_no-repeat]";
const MENU_ID = "site-menu";

// The menu grows out of the button as saapro.ae's does (owner, 2026-11-29;
// timings measured off their site): up into a tall strip, then out to the
// left, then the links fade in. Closing plays it backwards: links fade,
// it narrows, then drops back into the button. Every step starts fast and
// settles slowly. The panel is a clip-path window, so nothing reflows.
const BUTTON = 56;
const RADIUS = 12;
const OPEN = { up: 0.47, left: 0.45, fade: 0.35, ease: "power4.out" };
const CLOSE = { fade: 0.22, right: 0.43, down: 0.33, ease: "power3.out" };
type Phase = "closed" | "opening" | "open" | "closing";

export function SiteNav() {
  const [phase, setPhase] = useState<Phase>("closed");
  const open = phase === "opening" || phase === "open";
  const setOpen = (next: boolean) =>
    setPhase((p) => {
      if (next) return p === "closed" || p === "closing" ? "opening" : p;
      return p === "open" || p === "opening" ? "closing" : p;
    });
  const close = () => setOpen(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // The clip's top and left insets, kept between runs so a click mid-way
  // reverses from where the panel is rather than jumping.
  const inset = useRef<{ top: number; left: number } | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const lenis = useLenis();

  const onLogo = (event: MouseEvent) => {
    close();
    if (pathname !== "/") return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // While the menu is open: focus the current page's link (else the first,
  // so the focus ring never marks a page you are not on), close it on
  // Escape (handing focus back to the button) or on a tap outside it.
  useEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content || (phase !== "opening" && phase !== "closing")) return;
    const shut = { top: panel.offsetHeight - BUTTON, left: panel.offsetWidth - BUTTON };
    const at = (inset.current ??= { ...shut });
    const paint = () => {
      panel.style.clipPath = `inset(${at.top}px 0px 0px ${at.left}px round ${RADIUS}px)`;
    };
    paint();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = gsap.timeline({
      onComplete: () => {
        // Measured afresh next time: the menu's height differs per screen.
        if (phase === "closing") inset.current = null;
        setPhase(phase === "opening" ? "open" : "closed");
      },
    });
    if (still) {
      tl.set(at, { ...(phase === "opening" ? { top: 0, left: 0 } : shut), onUpdate: paint })
        .set(content, { opacity: phase === "opening" ? 1 : 0 });
    } else if (phase === "opening") {
      tl.to(at, { top: 0, duration: OPEN.up, ease: OPEN.ease, onUpdate: paint })
        .to(at, { left: 0, duration: OPEN.left, ease: OPEN.ease, onUpdate: paint })
        .to(content, { opacity: 1, duration: OPEN.fade, ease: "power2.out" });
    } else {
      tl.to(content, { opacity: 0, duration: CLOSE.fade, ease: "power2.in" })
        .to(at, { left: shut.left, duration: CLOSE.right, ease: CLOSE.ease, onUpdate: paint })
        .to(at, { top: shut.top, duration: CLOSE.down, ease: CLOSE.ease, onUpdate: paint });
    }
    return () => {
      tl.kill();
    };
  }, [phase]);

  useEffect(() => {
    if (!open) return;
    const links = menuRef.current;
    (
      links?.querySelector<HTMLElement>('a[aria-current="page"]') ??
      links?.querySelector<HTMLElement>("a")
    )?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <Link
        href="/"
        onClick={onLogo}
        aria-label="Mantis Studio, home"
        className="site-logo-frame fixed z-50 flex items-center rounded-[6px] p-1 mix-blend-difference outline-none transition-opacity duration-200 hover:opacity-75 focus-visible:ring-2 focus-visible:ring-white"
      >
        <span
          aria-hidden
          className={`${LOCKUP_MASK} h-[30px] bg-white sm:h-[40px]`}
        />
      </Link>

      <header ref={headerRef} className="site-nav-frame fixed z-50">
        {/* A sibling of the button, not a child: the button has its own
            backdrop-filter, which a child's blur couldn't see past. Anchored
            to the button's corner; while it shows, the button drops its own
            glass so the two read as one surface. */}
        <div
          ref={panelRef}
          inert={!open}
          className={`absolute bottom-0 right-0 max-h-[calc(100svh-40px)] w-[min(18rem,calc(100vw-40px))] overflow-y-auto overscroll-contain rounded-[12px] bg-[rgba(52,52,52,0.94)] backdrop-blur-[30px] ${phase === "closed" ? "invisible" : ""}`}
          style={{ clipPath: `inset(calc(100% - ${BUTTON}px) 0 0 calc(100% - ${BUTTON}px) round ${RADIUS}px)` }}
        >
          <div ref={contentRef} style={{ opacity: 0 }}>
            <NavMenu id={MENU_ID} menuRef={menuRef} onNavigate={close} />
          </div>
        </div>
        <MenuToggle
          ref={toggleRef}
          open={open}
          glass={phase === "closed"}
          onClick={() => setOpen(!open)}
        />
      </header>
    </>
  );
}

// Offsets that pull each corner square 25% toward the centre on hover.
const SQUARES = [
  "left-0 top-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:translate-y-1/4 group-aria-expanded:translate-x-1/4 group-aria-expanded:translate-y-1/4",
  "right-0 top-0 group-hover:-translate-x-1/4 group-hover:translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:translate-y-1/4 group-aria-expanded:-translate-x-1/4 group-aria-expanded:translate-y-1/4",
  "bottom-0 left-0 group-hover:translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:translate-x-1/4 group-focus-visible:-translate-y-1/4 group-aria-expanded:translate-x-1/4 group-aria-expanded:-translate-y-1/4",
  "bottom-0 right-0 group-hover:-translate-x-1/4 group-hover:-translate-y-1/4 group-focus-visible:-translate-x-1/4 group-focus-visible:-translate-y-1/4 group-aria-expanded:-translate-x-1/4 group-aria-expanded:-translate-y-1/4",
];

/** The four-square menu icon in a 56px glass tile. The old bar's 26px
 *  hover pill shows behind the squares on hover and while open, and the
 *  squares pull toward the centre. Icon-only, so it carries a name. */
function MenuToggle({
  ref,
  open,
  glass,
  onClick,
}: {
  ref: Ref<HTMLButtonElement>;
  open: boolean;
  /** Off while the panel shows: the panel is the glass then. */
  glass: boolean;
  onClick: () => void;
}) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={MENU_ID}
      aria-label={open ? "Close menu" : "Open menu"}
      className={`group relative isolate flex size-14 cursor-pointer items-center justify-center rounded-[12px] text-white ${glass ? GLASS : ""} ${FOCUS} ${PILL} before:left-1/2 before:top-1/2 before:-ml-[17px] before:-mt-[17px] before:size-[34px] before:rounded-[6px] aria-expanded:before:scale-100 aria-expanded:before:opacity-100`}
    >
      <span aria-hidden className="relative size-4">
        {SQUARES.map((position, i) => (
          <span
            key={i}
            className={`absolute size-[5px] bg-current transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none ${position}`}
          />
        ))}
      </span>
    </button>
  );
}
