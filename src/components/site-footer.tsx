import Link from "next/link";
import { LiveClock } from "@/components/live-clock";
import { studio } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream/10 bg-background px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <nav className="flex flex-col gap-2">
            <a
              href="/portfolio.pdf"
              download
              className="font-sans text-sm text-cream/80 hover:text-cream"
            >
              _Portfolio
            </a>
            <Link href="/services" className="font-sans text-sm text-cream/80 hover:text-cream">
              _Services
            </Link>
            <Link href="/about" className="font-sans text-sm text-cream/80 hover:text-cream">
              _About
            </Link>
          </nav>

          <div className="flex flex-col gap-2 sm:items-end sm:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage">
              Connect
            </p>
            <a
              href={`mailto:${studio.email}`}
              className="font-sans text-sm text-cream/80 hover:text-cream"
            >
              {studio.email}
            </a>
            <a
              href={studio.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-sans text-sm text-cream/80 hover:text-cream"
            >
              LinkedIn
            </a>
            <a
              href={studio.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-sans text-sm text-cream/80 hover:text-cream"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-cream/10 pt-6 font-mono text-xs uppercase tracking-[0.1em] text-cream/50 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {studio.name}
          </p>
          <p>
            {studio.location} <LiveClock className="text-sage" />
          </p>
        </div>
      </div>
    </footer>
  );
}
