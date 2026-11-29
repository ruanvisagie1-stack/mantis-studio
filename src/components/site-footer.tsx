import { LiveClock } from "@/components/live-clock";
import { FooterLink } from "@/components/footer-link";
import { FooterBand } from "@/components/footer-band";
import { PORTFOLIOS, studio } from "@/lib/content";
import { ContactCta } from "@/components/home/contact-cta";
import { WEB_DESIGN_HREF } from "@/lib/nav-links";
import { SITE_UPDATED } from "@/lib/site";

// The visible twin of the home page's JSON-LD dateModified (Google wants
// the date on the page too; geo audit G-DATES, 2026-11-27). UTC so server
// and browser format the same day.
const updatedLabel = new Date(`${SITE_UPDATED}T00:00:00Z`).toLocaleDateString("en-ZA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// After macmillan.studio's footer (owner, 2026-11-29; replaces the
// breathing-footer column layout of 2026-09-27, kept in
// backup/saapro-type-macmillan-footer-2026-11-29/): a full-screen Moss band
// (footer-band.tsx), a live clock in the top corner, the wordmark set
// huge across the width in two staggered lines, then one row in the
// reference's style (place and coordinates, socials with arrows, contact,
// copyright). Everything the old footer carried stays, in a quiet second
// row: the studio links, portfolios, affiliates, Privacy and the
// Updated date Google reads.
// The top right corner belongs to the fixed logo and the bottom right to
// the menu button (site-nav.tsx), so the clock sits top left and both rows
// keep clear of the button on the right.

// Johannesburg's city-centre coordinates, the reference's location line.
const COORDS = "26.2041° S, 28.0473° E";
const ROW = "font-sans text-lg leading-[1.3] tracking-[-0.01em] text-sprout sm:text-xl";
const QUIET = "font-sans text-sm leading-5 tracking-[-0.01em] text-on-moss-500";
/** 44px tap rows on phones. */
const LINK_HIT = "py-2.5 sm:py-0";

/** An external link with the reference's trailing arrow. */
function Out({ href, children, sponsored }: { href: string; children: string; sponsored?: boolean }) {
  return (
    <FooterLink href={href} external sponsored={sponsored} className={LINK_HIT}>
      {children}&nbsp;&#8599;
    </FooterLink>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const city = studio.location.split(",")[0];

  return (
    <FooterBand lead={<ContactCta />}>
      <p className={`flex items-center gap-2 ${ROW}`}>
        <span aria-hidden className="size-2.5 bg-sprout/60" />
        <LiveClock />
        <span>SAST</span>
      </p>

      {/* The wordmark as type, lowercase bold like the lockup; the name
          is read once, by the copyright line below. */}
      <p
        aria-hidden
        className="my-auto select-none py-12 font-sans text-[22vw] font-bold leading-[0.8] tracking-[-0.05em] text-sprout"
      >
        <span className="block">mantis</span>
        <span className="block text-right">.studio</span>
      </p>

      <div className="flex flex-col gap-8 sm:pr-20">
        <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end ${ROW}`}>
          <p>
            {city}&mdash;{COORDS}
          </p>
          <div className="flex flex-col items-start">
            <Out href={studio.social.linkedin}>LinkedIn</Out>
            <Out href={studio.social.instagram}>Instagram</Out>
            {/* Every page ends here, so past clients find it wherever they finish reading. */}
            <Out href={studio.social.googleReview}>Review us</Out>
          </div>
          <div className="flex min-w-0 flex-col items-start">
            {/* Visible as text so Google can match it to the Business Profile. */}
            <FooterLink href={`tel:${studio.phoneHref}`} className={LINK_HIT}>
              {studio.phone}
            </FooterLink>
            {/* break-all: the address is wider than the column on a 320px phone. */}
            <FooterLink href={`mailto:${studio.email}`} className={`${LINK_HIT} max-w-full break-all`}>
              {studio.email}
            </FooterLink>
          </div>
          <p>
            &copy;{year} {studio.name}
          </p>
        </div>

        <div className={`flex flex-col gap-3 border-t border-cream/15 pt-5 lg:flex-row lg:items-center lg:justify-between ${QUIET}`}>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
            <FooterLink href={WEB_DESIGN_HREF} className={LINK_HIT}>Web Design</FooterLink>
            <FooterLink href="/#services" className={LINK_HIT}>Services</FooterLink>
            <FooterLink href="/about" className={LINK_HIT}>Who We Are</FooterLink>
            {PORTFOLIOS.map((portfolio) => (
              <FooterLink key={portfolio.href} href={portfolio.href} external className={LINK_HIT}>
                {portfolio.label}
              </FooterLink>
            ))}
            <Out href={studio.affiliate.contra} sponsored>Contra</Out>
            <Out href={studio.affiliate.higgsfield} sponsored>Higgsfield</Out>
          </nav>
          <p className="flex flex-wrap items-center gap-x-5">
            <FooterLink href="/privacy-policy" className={LINK_HIT}>Privacy Policy</FooterLink>
            <span>
              Updated <time dateTime={SITE_UPDATED}>{updatedLabel}</time>
            </span>
          </p>
        </div>
      </div>
    </FooterBand>
  );
}
