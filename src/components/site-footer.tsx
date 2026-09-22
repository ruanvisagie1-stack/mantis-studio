import Link from "next/link";
import { LiveClock } from "@/components/live-clock";
import { FooterLink } from "@/components/footer-link";
import { studio } from "@/lib/content";

// Layout read live off sstr.tech's own footer: a bordered three-column grid
// (wordmark, "[ Pages ]", "[ Contact ]") over a bordered bottom row
// (copyright / legal / meta), plus a small row of outline icon buttons.
// The bracket eyebrows are literal "[ ]" characters in the site's existing
// mono eyebrow style rather than sstr's custom SVG bracket glyph — visually
// equivalent, no new asset needed. No subscribe field, by request; only the
// email and WhatsApp icon buttons carry over from their email/WhatsApp/
// Telegram row, since this studio doesn't use Telegram.
const ICON_STROKE = 1.6;

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        fill="none"
      />
      <path
        d="M4.5,7 12,13 19.5,7"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M6.5,18.5 4.5,19.5 5.5,16.3 A7.2,7.2 0 1 1 9.6,19.4 Z"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M9.3,9.4 C9.3,11.8 11.9,14.4 14.3,14.4 15.1,14.4 15.4,13.1 14.9,12.7 14.4,12.3 13.6,11.8 13.2,11.9 12.9,12 12.7,12.4 12.4,12.4 12.1,12.4 10.9,11.7 10.9,10.5 10.9,10.2 11.3,10 11.4,9.7 11.5,9.3 11,8.5 10.6,8 10.2,7.5 8.9,7.6 9.3,9.4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

const iconButtonClassName =
  "flex h-11 w-11 items-center justify-center rounded-[10px] border border-background/20 text-background transition-colors hover:border-background/50 hover:bg-background/10";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${studio.phoneHref.replace("+", "")}`;

  return (
    <footer className="border-t border-background/10 bg-teal px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid gap-10 border-b border-background/10 pb-10 sm:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="font-display font-semibold text-2xl uppercase tracking-tight text-background">
              Mantis<span className="text-panel">.</span>Studio
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-background/50">
              [ Pages ]
            </p>
            <nav className="flex flex-col gap-2 font-sans text-sm text-background/80">
              <FooterLink href="/portfolio.pdf" download>
                Portfolio
              </FooterLink>
              <FooterLink href="/services">Services</FooterLink>
              <FooterLink href="/about">Who We Are</FooterLink>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-background/50">
              [ Contact ]
            </p>
            <div className="flex flex-col gap-2 font-sans text-sm text-background/80">
              <FooterLink href={`mailto:${studio.email}`}>{studio.email}</FooterLink>
              <FooterLink href={`tel:${studio.phoneHref}`}>{studio.phone}</FooterLink>
              <FooterLink href={studio.social.linkedin} external>
                LinkedIn
              </FooterLink>
              <FooterLink href={studio.social.instagram} external>
                Instagram
              </FooterLink>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href={`mailto:${studio.email}`}
            aria-label="Email Mantis Studio"
            className={iconButtonClassName}
          >
            <EmailIcon />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Message Mantis Studio on WhatsApp"
            className={iconButtonClassName}
          >
            <WhatsAppIcon />
          </a>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-background/10 pt-6 font-mono text-xs uppercase tracking-[0.1em] text-background/50 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {studio.name}
          </p>
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <p>
              {studio.location} <LiveClock className="text-background" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
