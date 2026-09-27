import Link from "next/link";
import type { Metadata } from "next";
import { sectionKickerClass } from "@/lib/kicker";

export const metadata: Metadata = {
  title: "Page not found | Mantis Studio",
};

// The site's own 404 (any unknown address, or notFound()): the site's nav
// and footer come from the root layout; this is the off-white page body on
// the shared content column, a plain explanation and the two ways back.
const LINK =
  "tap-target relative w-fit font-mono text-xs uppercase tracking-[0.15em] text-foreground transition-colors duration-300 hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ring";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end bg-background px-6 pb-24 pt-40 sm:px-10 sm:pb-32">
      <div className="mx-auto w-full max-w-6xl">
        <p className={sectionKickerClass}>Error 404</p>
        <h1 className="mt-6 max-w-3xl text-balance font-display text-5xl font-normal leading-[0.95] tracking-[-0.03em] sm:text-7xl">
          Page not found.
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base text-foreground/70 sm:text-lg">
          The link may be out of date, or the page has moved.
        </p>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
          <Link href="/" className={LINK}>
            Back to home &rarr;
          </Link>
          <Link href="/services" className={LINK}>
            See services &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
