"use client";

import { usePathname } from "next/navigation";
import type { Ref } from "react";
import { LiveClock } from "@/components/live-clock";
import { ScrambleLink } from "@/components/scramble-link";
import { LINK, TYPE } from "@/components/nav-styles";
import { PORTFOLIOS, studio, whatsappHref } from "@/lib/content";
import { WEB_DESIGN_HREF } from "@/lib/nav-links";

// The nav's dropdown (opened by the four-square button in site-nav.tsx),
// set exactly like the bar (2026-09-28, the user's call): the same 14px
// uppercase nav mono, pure white, the same dark hover pill and the same
// scramble-on-hover links (ScrambleLink + nav-styles.ts). Section labels
// and the clock use that type too, dimmed to 60%. The panel is the bar's
// grey, near-opaque (96%, so busy imagery like the Services hero lettering
// can't compete), 8px below the bar, right-aligned and 320px wide from sm,
// the bar's full width on phones. The current page gets a green dot and
// aria-current.

const PAGES = [
  { href: "/", label: "Home" },
  { href: WEB_DESIGN_HREF, label: "Web Design" },
  { href: "/#services", label: "Services" },
  { href: "/about", label: "Who We Are" },
];

// Labels sit 5px in, level with the link text inside each link's padding.
const LABEL = `${TYPE} px-[5px] text-white/60`;
const ITEM = `${LINK} w-fit`;
/** PORTFOLIOS index of the full version (the green one, as in the bar). */
const FULL_INDEX = 1;
const DETAIL ="font-mono-nav text-[12px] leading-4 tracking-[-0.04em] text-white/60";

type NavMenuProps = {
  id: string;
  menuRef: Ref<HTMLElement>;
  onNavigate: () => void;
};

export function NavMenu({ id, menuRef, onNavigate }: NavMenuProps) {
  const pathname = usePathname();

  return (
    <nav
      ref={menuRef}
      id={id}
      aria-label="Site menu"
      className="nav-drop absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-5 rounded-[10px] bg-[rgba(52,52,52,0.96)] p-[10px] pb-[15px] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-[30px] sm:left-auto sm:w-80"
    >
      <div className="flex flex-col gap-1">
        <p className={`${LABEL} py-[5px]`}>Menu</p>
        <ul className="flex flex-col gap-1">
          {PAGES.map((page) => {
            const current = pathname === page.href;
            return (
              <li key={page.href} className="flex items-center gap-2">
                <ScrambleLink
                  href={page.href}
                  label={page.label}
                  current={current}
                  onClick={onNavigate}
                  className={ITEM}
                />
                {current && <span aria-hidden className="size-1.5 rounded-full bg-brand" />}
              </li>
            );
          })}
        </ul>
      </div>

      {/* The two portfolio PDFs (lib/content.ts), each with its length. */}
      <div className="flex flex-col gap-1 border-t border-white/15 pt-4">
        <p className={`${LABEL} py-[5px]`}>Portfolio</p>
        <ul className="flex flex-col gap-1">
          {PORTFOLIOS.map((portfolio, i) => (
            <li key={portfolio.href} className="flex flex-col">
              {/* Detail under the label, 5px in to sit level with its text.
                  Full portfolio carries a green dot (2026-10-04, user's
                  call): the bar dropdown tells the two apart by hover
                  colour, which phones never see. */}
              <span className="flex items-center gap-2">
                <ScrambleLink
                  href={portfolio.href}
                  label={portfolio.label}
                  external
                  onClick={onNavigate}
                  className={ITEM}
                />
                {i === FULL_INDEX && <span aria-hidden className="size-1.5 rounded-full bg-brand" />}
              </span>
              <span className={`${DETAIL} px-[5px] pb-[5px]`}>{portfolio.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-white/15 pt-4">
        <div className="flex flex-col gap-1">
          <p className={`${LABEL} py-[5px]`}>Contact</p>
          <ScrambleLink href={`mailto:${studio.email}`} label="Email" onClick={onNavigate} className={ITEM} />
          <ScrambleLink href={whatsappHref} label="WhatsApp" external onClick={onNavigate} className={ITEM} />
        </div>
        <div className="flex flex-col gap-1">
          <p className={`${LABEL} py-[5px]`}>Follow</p>
          <ScrambleLink href={studio.social.linkedin} label="LinkedIn" external onClick={onNavigate} className={ITEM} />
          <ScrambleLink
            href={studio.social.instagram}
            label="Instagram"
            external
            onClick={onNavigate}
            className={ITEM}
          />
        </div>
      </div>

      <p className={`${LABEL} flex items-center gap-2 border-t border-white/15 pt-4`}>
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        {studio.location.split(",")[0]}
        <LiveClock className="text-white" />
      </p>
    </nav>
  );
}
