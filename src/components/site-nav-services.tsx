"use client";

import type { Ref } from "react";
import { ScrambleLink } from "@/components/scramble-link";
import { LINK, TYPE } from "@/components/nav-styles";
import { CORE_SERVICE_PAGES, EXTRA_SERVICE_PAGES, WEB_DESIGN_HREF, type ServicePage } from "@/lib/nav-links";

// The bar's Services dropdown (2026-11-27, the user's call): the lead
// service first with its green dot, then the core and "Also available"
// service pages (lib/nav-links.ts), then the whole Services page. Same
// panel as the Portfolio dropdown and the site menu.

const LABEL = `${TYPE} px-[5px] py-[5px] text-white/60`;
const ITEM = `${LINK} w-fit`;

type ServicesMenuProps = {
  id: string;
  menuRef: Ref<HTMLElement>;
  onNavigate: () => void;
};

export function ServicesMenu({ id, menuRef, onNavigate }: ServicesMenuProps) {
  return (
    <nav
      ref={menuRef}
      id={id}
      aria-label="Services"
      className="nav-drop absolute right-0 top-[calc(100%+8px)] flex w-80 max-w-full flex-col gap-4 rounded-[10px] bg-[rgba(52,52,52,0.96)] p-[10px] pb-[15px] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-[30px]"
    >
      <div className="flex flex-col gap-1">
        <p className={LABEL}>Main service</p>
        <span className="flex items-center gap-2">
          <ScrambleLink href={WEB_DESIGN_HREF} label="Web Design & Development" onClick={onNavigate} className={ITEM} />
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        </span>
      </div>

      <Group label="Core" pages={CORE_SERVICE_PAGES} onNavigate={onNavigate} />
      <Group label="Also available" pages={EXTRA_SERVICE_PAGES} onNavigate={onNavigate} />

      <div className="border-t border-white/15 pt-3">
        <ScrambleLink href="/services" label="All services →" onClick={onNavigate} className={ITEM} />
      </div>
    </nav>
  );
}

function Group({ label, pages, onNavigate }: { label: string; pages: ServicePage[]; onNavigate: () => void }) {
  return (
    <div className="flex flex-col gap-1 border-t border-white/15 pt-3">
      <p className={LABEL}>{label}</p>
      {pages.map((page) => (
        <ScrambleLink key={page.href} href={page.href} label={page.label} onClick={onNavigate} className={ITEM} />
      ))}
    </div>
  );
}
