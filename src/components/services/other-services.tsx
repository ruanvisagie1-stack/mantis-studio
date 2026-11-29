"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { ScrambleInText } from "@/components/scramble-in-text";
import { sectionKickerClass } from "@/lib/kicker";
import { ALL_SERVICE_PAGES, WEB_DESIGN_HREF } from "@/lib/nav-links";

// The end of every service page (owner, 2026-11-29): a pick of every other
// service, as Saapro-style numbered boxes, the page you are on left out.
// A case study counts as its UX page. Each box is one link that turns Moss
// on hover.
export function OtherServices() {
  const pathname = usePathname();
  const pages = ALL_SERVICE_PAGES.filter((page) => pathname !== page.href && !pathname.startsWith(`${page.href}/`));
  const onWeb = pathname === WEB_DESIGN_HREF;
  return (
    <section className="bg-background px-gutter pb-24 text-foreground sm:pb-32">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-5">
          <ScrambleInText as="p" text="Other services" className={sectionKickerClass} />
          <h2 className="max-w-2xl font-display text-3xl font-normal leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            {onWeb ? "Need more than a website?" : "Explore our other services"}
          </h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pages.map((page, i) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="group flex h-full min-h-44 flex-col justify-between gap-8 rounded-[20px] bg-box p-6 transition-colors duration-300 hover:bg-moss hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ring motion-reduce:transition-none"
              >
                <span className="flex items-center justify-between font-sans text-sm tracking-[-0.01em] opacity-60">
                  {String(i + 1).padStart(3, "0")}
                  <span aria-hidden className="text-lg transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                    &rarr;
                  </span>
                </span>
                <span className="flex flex-col gap-2">
                  <span className="font-display text-2xl leading-[1.1] tracking-[-0.03em] sm:text-3xl">{page.label}</span>
                  <span className="font-sans text-base leading-snug opacity-70">{page.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
