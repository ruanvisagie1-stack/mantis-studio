import localFont from "next/font/local";
import { Fragment_Mono, JetBrains_Mono } from "next/font/google";

// Precise, neutral Swiss-style grotesque (Fontshare, already self-hosted
// here) chosen to match Perplexity's own brand typography (perplexity.ai's
// live brand guidelines, reviewed 2026-09-15: a single variable "Perplexity
// Sans" grotesque — a custom Grilli Type cut of FK Grotesk — drives both
// headlines and body copy, rather than separate display/body faces). FK
// Grotesk itself is a paid, non-licensable typeface for this project, and
// Switzer is already in the same neutral-grotesque family, so it now
// carries BOTH `--font-display` and `--font-sans` (see globals.css) instead
// of pairing with a separate display face.
export const switzer = localFont({
  src: [
    {
      path: "../fonts/switzer/Switzer-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../fonts/switzer/Switzer-VariableItalic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

// Perplexity's guidelines also use their Mono for callouts/accents
// throughout the brand, not just code — this site does the same (kickers,
// pills, step numbers), so the mono carries real brand weight. Perplexity
// Mono itself reads as condensed/geometric/technical, closer to this
// site's own ISO-audit/fabrication-floor voice than JetBrains Mono's
// developer-tool character (ligatures, rounded terminals, dotted zero).
// Fragment Mono (Fontshare, available directly via next/font/google) is
// the closest freely-licensable match: tighter, geometric, single weight
// (400 — every `font-mono` usage on this site is already unbolded, so
// that's not a constraint). Reviewed 2026-09-18 against
// live.standards.site/perplexity/type.
export const fragmentMono = Fragment_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Kept as the navigation bar's own mono, at the user's explicit request —
// every other `font-mono` usage site-wide now resolves to Fragment Mono
// above, but SiteNav opts back into this one via the `font-mono-nav`
// utility (see globals.css) instead of `font-mono`.
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-nav",
  display: "swap",
});
