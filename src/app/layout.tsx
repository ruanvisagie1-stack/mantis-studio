import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fragmentMono, switzer } from "@/lib/fonts";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CableHarness } from "@/components/cables/cable-harness";
import { IntroLoader } from "@/components/intro-loader";
import { INTRO_GATE_SCRIPT } from "@/lib/intro-loader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { PALETTE } from "@/lib/palette";

// Link previews (WhatsApp, LinkedIn, iMessage, Slack). The share image is
// the Services hero cropped to 1200x630 (app/opengraph-image.jpg and
// twitter-image.jpg, picked up by file convention). metadataBase turns it
// into an absolute URL on the launch domain. Only shared fields live here:
// pages keep their own title/description.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mantis Studio",
  // meta name="author" + link rel="author" on every page: Google asks who
  // made the content (geo audit G-BYLINE, 2026-11-27).
  authors: [{ name: "Ruan Visagie", url: "/about" }],
  description:
    "Mantis Studio: design and development studio. Web design, web development, product design, UI/UX design.",
  openGraph: {
    type: "website",
    siteName: "Mantis Studio",
    locale: "en_ZA",
  },
  twitter: {
    card: "summary_large_image",
  },
  // If the site is added to the iOS home screen, this makes it launch as
  // its own standalone app instead of a bookmarked Safari tab. "black-
  // translucent" draws the page under the status bar (matching
  // viewport-fit=cover below) rather than pushing content down behind an
  // opaque bar, so the fixed nav's own top padding (env(safe-area-inset-top),
  // .site-nav-frame in globals.css) is what clears the status bar.
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Mantis Studio",
  },
  other: {
    // Next's `appleWebApp.capable` (this version) only emits the standard
    // mobile-web-app-capable tag below; iOS versions before 17.4 need the
    // apple- prefixed one too, so it's added by hand.
    "apple-mobile-web-app-capable": "yes",
  },
};

// Browser chrome: the mobile status bar takes the colour at the very top
// of the page, which is the Mist hero band on Home and Privacy (Services
// and Who We Are open on black and override this in their own viewport
// export). The site is light-only, so one value serves both OS schemes,
// and colorScheme stops an OS dark mode restyling controls/scrollbars.
// viewportFit "cover" paints the page under the notch / Dynamic Island and
// home indicator instead of letterboxing it in the body colour. Content is
// padded back out with env(safe-area-inset-*): px-gutter on every section,
// .site-nav-frame on the fixed nav, the footer's bottom (globals.css).
export const viewport: Viewport = {
  themeColor: PALETTE.mist,
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${switzer.variable} ${fragmentMono.variable} h-full antialiased`}
      // The intro gate script sets data-intro before hydration.
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint so a repeat visit (or reduced motion)
            never flashes the intro overlay. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE_SCRIPT }} />
        <noscript>
          <style>{`.intro-loader{display:none}.hero-statement [data-reveal]{opacity:1!important;animation:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <IntroLoader />
          {/* Skip link: the first Tab stop on every page, hidden until
              focused, so keyboard users can jump past the nav. */}
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteNav />
          {/* Positioned wrapper so the cable harness overlay can span the
              page content and footer in one coordinate space. */}
          <div className="relative flex flex-1 flex-col">
            {/* tabIndex -1: the skip link can move focus here. It is a
                landmark, not a control, so it shows no focus ring. */}
            <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
              {children}
            </main>
            {/* Every page's cables end in the footer, at the machine in
                its bottom right corner (see cables/machine-bay.tsx). */}
            <SiteFooter />
            <CableHarness />
          </div>
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
