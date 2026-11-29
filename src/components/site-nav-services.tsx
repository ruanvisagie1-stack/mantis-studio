"use client";

import type { Ref } from "react";
import { usePathname } from "next/navigation";
import { ScrambleLink } from "@/components/scramble-link";
import { LINK, TYPE } from "@/components/nav-styles";
import { CORE_SERVICE_PAGES, EXTRA_SERVICE_PAGES, WEB_DESIGN_HREF, type ServicePage } from "@/lib/nav-links";

// The bar's Services dropdown (2026-11-27, the user's call): the lead
// service first with its green dot, then the core and "Also available"
// service pages (lib/nav-links.ts). The All Services link went with that
// page (2026-11-28). Same
// panel as the Portfolio dropdown and the site menu.

const LABEL = `${TYPE} px-[5px] py-[5px] text-[#b1b1b1]`;
const ITEM = `${LINK} w-fit`;
/** The page you are on keeps the hover pill and a white edge (owner, 2026-11-29). */
const CURRENT = "before:scale-100 before:opacity-100 before:bg-black/55 before:ring-1 before:ring-white/25";

/** A case study counts as its service page (product-and-ux-design/crm-platform). */
const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

type ServicesMenuProps = {
  id: string;
  menuRef: Ref<HTMLElement>;
  onNavigate: () => void;
};

export function ServicesMenu({ id, menuRef, onNavigate }: ServicesMenuProps) {
  const pathname = usePathname();
  const onWeb = isCurrent(pathname, WEB_DESIGN_HREF);
  return (
    <nav
      ref={menuRef}
      id={id}
      aria-label="Services"
      className="nav-drop absolute right-0 top-[calc(100%+8px)] flex w-80 max-w-full flex-col gap-4 rounded-[12px] bg-[rgba(52,52,52,0.96)] p-[10px] pb-[15px] shadow-float backdrop-blur-[30px]"
    >
      <div className="flex flex-col gap-1">
        <p className={LABEL}>Main service</p>
        <span className="flex items-center gap-2">
          <ScrambleLink
            href={WEB_DESIGN_HREF}
            label="Web Design & Development"
            onClick={onNavigate}
            current={onWeb}
            className={`${ITEM} ${onWeb ? CURRENT : ""}`}
          />
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        </span>
      </div>

      <Group label="Core" pages={CORE_SERVICE_PAGES} pathname={pathname} onNavigate={onNavigate} />
      <Group label="Also available" pages={EXTRA_SERVICE_PAGES} pathname={pathname} onNavigate={onNavigate} />
    </nav>
  );
}

type GroupProps = { label: string; pages: ServicePage[]; pathname: string; onNavigate: () => void };

function Group({ label, pages, pathname, onNavigate }: GroupProps) {
  return (
    <div className="flex flex-col gap-1 border-t border-white/15 pt-3">
      <p className={LABEL}>{label}</p>
      {pages.map((page) => {
        const on = isCurrent(pathname, page.href);
        return (
          <ScrambleLink
            key={page.href}
            href={page.href}
            label={page.label}
            onClick={onNavigate}
            current={on}
            className={`${ITEM} ${on ? CURRENT : ""}`}
          />
        );
      })}
    </div>
  );
}
