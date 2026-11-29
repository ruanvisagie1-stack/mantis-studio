"use client";

import { usePathname } from "next/navigation";
import type { Ref } from "react";
import { ScrambleLink } from "@/components/scramble-link";
import { LINK } from "@/components/nav-styles";
import { PORTFOLIOS, studio } from "@/lib/content";
import { ALL_SERVICE_PAGES } from "@/lib/nav-links";

// The menu's contents, after saapro.ae's (owner, 2026-11-29: the old one
// read as cluttered). Three groups, each under a green label, told apart by
// space alone: no dividers, no "Menu" heading, no core/other split, no
// portfolio page counts. Contact is one green pill at the foot, beside the
// menu button; email, WhatsApp, socials and the clock live in the footer.
// The panel, and how it grows out of the button, is in site-nav.tsx.

const GROUPS = [
  {
    label: "Studio",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "Who We Are" },
    ],
  },
  { label: "Services", links: ALL_SERVICE_PAGES },
  {
    label: "Portfolio",
    links: PORTFOLIOS.map((p) => ({ ...p, external: true })),
  },
];

/** A case study counts as its service page; Home only matches itself. */
const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

// Green labels a step lighter than the brand green, so they reach 5:1 on
// the dark glass (the brand itself is 4:1, under AA at 15px).
// TYPE's own text-white would win over the green, so the label spells its
// type out (same size, leading and tracking as TYPE).
const LABEL =
  "font-sans text-[15px] leading-[18.9px] tracking-[-0.02em] px-[5px] pb-1 text-[color-mix(in_srgb,var(--brand)_75%,var(--off-white))]";
const ITEM = `${LINK} w-fit`;

type NavMenuProps = {
  id: string;
  menuRef: Ref<HTMLElement>;
  onNavigate: () => void;
};

export function NavMenu({ id, menuRef, onNavigate }: NavMenuProps) {
  const pathname = usePathname();

  return (
    <nav ref={menuRef} id={id} aria-label="Site menu" className="flex flex-col">
      <div className="flex flex-col gap-7 px-4 pt-5">
        {GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col">
            <p className={LABEL}>{group.label}</p>
            <ul className="flex flex-col">
              {group.links.map((link) => {
                const current = isCurrent(pathname, link.href);
                return (
                  <li key={link.href} className="flex items-center gap-2">
                    <ScrambleLink
                      href={link.href}
                      label={link.label}
                      current={current}
                      external={"external" in link}
                      onClick={onNavigate}
                      className={ITEM}
                    />
                    {current && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* The foot row is the button's height; the button itself sits over
          its right end (site-nav.tsx), so the pill keeps clear of it. */}
      <div className="mt-6 flex h-14 items-center pl-3 pr-14">
        <a
          href={`mailto:${studio.email}`}
          onClick={onNavigate}
          className="flex h-9 items-center gap-2 rounded-full bg-brand px-4 font-sans text-sm tracking-[-0.01em] text-near-black outline-none transition-colors duration-200 hover:bg-sprout focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-near-black" />
          Contact us
        </a>
      </div>
    </nav>
  );
}
