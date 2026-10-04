import type { ReactNode } from "react";
import { LiveClock } from "@/components/live-clock";
import { InstagramIcon, LinkedInIcon } from "@/components/icons";
import { FooterLink } from "@/components/footer-link";
import { MachineBay } from "@/components/cables/machine-bay";
import { PORTFOLIOS, studio } from "@/lib/content";
import { ContactCta } from "@/components/home/contact-cta";

// Layout after the user's reference, breathing-footer.framer.website,
// measured live at 1440px (2026-09-27): a brand block (mark and a
// one-line tagline) beside link columns with accent
// labels, a divider, and a copyright bar pinned to the bottom, on a plain
// black band (the reference's drifting glows and a plus-mark grid were
// tried and removed by request, 2026-09-27, as was its rounded top edge,
// which let the page background show at the corners).
// Type and rhythm follow the reference: 14px links 38px apart, 12px
// wide-tracked labels, 12px bottom bar. The reference's "Let's talk"
// button and an Email link were dropped by request: the contact block
// above the footer already offers email and WhatsApp.
// Audit pass: only real link groups get a column (the old "Info" column
// mixed a link with plain text), so Privacy, the location and the live
// clock moved to the bottom bar, and the tagline no longer repeats there.
// The footer stays in the open black left of the footer machine: from lg
// it ends at 54vw (the glass pavilion starts at ~58vw, machines.ts),
// measured from the page column's left edge.
// 2026-09-27 pass: the lightbox frame shrank (54% -> 40% wide), so the
// band dropped from 40.5vw to 30vw tall and lost the dead black above the
// bottom bar; the content moved onto the page column; links got 44px tap
// rows on phones.
// 2026-10-03 compaction (user: "long footer, big sections of black"):
// brand and link columns now share one row from lg (was xl), so at
// 1024-1279 the brand no longer stacks above the links; the content is
// narrowed from 64vw to 54vw so the two link columns sit together
// instead of spanning the band; tighter row gaps. ~140px shorter at lg.

const LABEL = "font-mono text-[12px] uppercase tracking-[0.22em] text-brand";
const LINKS = "flex flex-col items-start font-sans text-[14px] leading-5 text-off-white/70 sm:gap-[18px]";
/** 44px tap rows on phones; the reference's 38px rhythm from sm. */
const LINK_HIT = "py-3 sm:py-0";
/** 14px marks beside the Connect labels, matching the 14px link text. */
const ICON = "size-3.5 shrink-0";

/** A brand mark that is a solid glyph on transparent (public/brand/tools),
 *  used as a mask over currentColor so it matches its label and flips with
 *  it on hover (FooterLink renders its children twice). */
function MaskMark({ src }: { src: string }) {
  return (
    <span
      aria-hidden
      className={`${ICON} bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]`}
      style={{ maskImage: `url(${src})` }}
    />
  );
}

/** Label with its mark after the word, so the column's labels stay
 *  left-aligned. */
function Labelled({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      {children}
      {icon}
    </span>
  );
}
const META ="font-mono text-[12px] uppercase tracking-[0.12em] text-off-white/55";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <MachineBay lead={<ContactCta />}>
      <div className="relative flex flex-1 flex-col justify-between gap-10 lg:max-w-[calc(54vw-max(2.5rem,(100vw-72rem)/2))] lg:gap-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-10">
          <div className="flex max-w-[19rem] flex-col items-start lg:max-w-[14rem] xl:max-w-[16rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/mantis-studio-white.svg"
              alt="Mantis Studio"
              width={32}
              height={48}
              className="block h-12 w-auto"
            />
            <p className="mt-5 font-sans text-[14px] leading-[1.6] text-off-white/70">
              Design and development studio in {studio.location.split(",")[0]}. Built to outlast time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 sm:grid-cols-[repeat(2,minmax(7.5rem,auto))] sm:gap-x-12 xl:gap-x-16">
            <div className="flex flex-col gap-6">
              <p className={LABEL}>Studio</p>
              <nav aria-label="Footer" className={LINKS}>
                <FooterLink href="/services" className={LINK_HIT}>Services</FooterLink>
                <FooterLink href="/about" className={LINK_HIT}>Who We Are</FooterLink>
                {PORTFOLIOS.map((portfolio) => (
                  <FooterLink key={portfolio.href} href={portfolio.href} external className={LINK_HIT}>
                    {portfolio.label}
                  </FooterLink>
                ))}
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <p className={LABEL}>Connect</p>
              <div className={LINKS}>
                <FooterLink href={studio.social.linkedin} external className={LINK_HIT}>
                  <Labelled icon={<LinkedInIcon className={ICON} />}>LinkedIn</Labelled>
                </FooterLink>
                <FooterLink href={studio.social.instagram} external className={LINK_HIT}>
                  <Labelled icon={<InstagramIcon className={ICON} />}>Instagram</Labelled>
                </FooterLink>
                <FooterLink href={studio.affiliate.contra} external sponsored className={LINK_HIT}>
                  <Labelled icon={<MaskMark src="/brand/tools/contra.png" />}>Contra</Labelled>
                </FooterLink>
                <FooterLink href={studio.affiliate.higgsfield} external sponsored className={LINK_HIT}>
                  <Labelled icon={<MaskMark src="/brand/tools/higgsfield.png" />}>Higgsfield</Labelled>
                </FooterLink>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-4 border-t border-off-white/10 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8 ${META}`}
        >
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              &copy; {year} {studio.name}
            </span>
            <FooterLink href="/privacy-policy" className={LINK_HIT}>Privacy Policy</FooterLink>
          </p>
          <p className="flex items-center gap-3">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
            {studio.location.split(",")[0]}
            <LiveClock className="text-off-white" />
          </p>
        </div>
      </div>
    </MachineBay>
  );
}
