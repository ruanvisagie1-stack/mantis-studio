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
};

// Browser chrome: the mobile address bar / status bar takes the site's
// off-white (the body colour), and the page declares itself light, so an
// OS dark mode doesn't restyle form controls or scrollbars on it.
export const viewport: Viewport = {
  themeColor: PALETTE.offWhite,
  colorScheme: "light",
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
