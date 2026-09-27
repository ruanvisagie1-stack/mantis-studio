import { LiveClock } from "@/components/live-clock";
import { FooterLink } from "@/components/footer-link";
import { MachineBay } from "@/components/cables/machine-bay";
import { studio } from "@/lib/content";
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
// The footer stays in the open black left of the lightbox server: from lg
// it ends at 64vw (the box starts at ~70vw, machines.ts), measured from
// the page column's left edge. Brand and columns sit side by side from
// xl, stacked below.
// 2026-09-27 pass: the lightbox frame shrank (54% -> 40% wide), so the
// band dropped from 40.5vw to 30vw tall and lost the dead black above the
// bottom bar; the content moved onto the page column; links got 44px tap
// rows on phones.

const LABEL = "font-mono text-[12px] uppercase tracking-[0.22em] text-brand";
const LINKS = "flex flex-col items-start font-sans text-[14px] leading-5 text-off-white/70 sm:gap-[18px]";
/** 44px tap rows on phones; the reference's 38px rhythm from sm. */
const LINK_HIT = "py-3 sm:py-0";
const META = "font-mono text-[12px] uppercase tracking-[0.12em] text-off-white/55";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <MachineBay lead={<ContactCta />}>
      <div className="relative flex flex-1 flex-col justify-between gap-14 lg:max-w-[calc(64vw-max(2.5rem,(100vw-72rem)/2))]">
        <div className="flex flex-col gap-12 xl:flex-row xl:justify-between">
          <div className="flex max-w-[19rem] flex-col items-start">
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

          <div className="grid grid-cols-2 gap-x-10 sm:grid-cols-[repeat(2,minmax(8.5rem,auto))] sm:gap-x-16">
            <div className="flex flex-col gap-6">
              <p className={LABEL}>Studio</p>
              <nav aria-label="Footer" className={LINKS}>
                <FooterLink href="/services" className={LINK_HIT}>Services</FooterLink>
                <FooterLink href="/about" className={LINK_HIT}>Who We Are</FooterLink>
                <FooterLink href="/portfolio.pdf" download className={LINK_HIT}>
                  Portfolio
                </FooterLink>
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <p className={LABEL}>Connect</p>
              <div className={LINKS}>
                <FooterLink href={studio.social.linkedin} external className={LINK_HIT}>
                  LinkedIn
                </FooterLink>
                <FooterLink href={studio.social.instagram} external className={LINK_HIT}>
                  Instagram
                </FooterLink>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-4 border-t border-off-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between ${META}`}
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
