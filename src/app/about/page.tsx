import type { Metadata, Viewport } from "next";
import { PALETTE } from "@/lib/palette";
import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ValuesList } from "@/components/about/values-list";
import { RouterMachine } from "@/components/cables/router-machine";
import { ToolkitLightbox } from "@/components/about/toolkit-lightbox";
import { closingSectionClass, sectionKickerClass, sectionKickerDarkClass } from "@/lib/kicker";
import { LiquidImage } from "@/components/liquid-image";
import { PORTFOLIOS } from "@/lib/content";
import { WebPageJsonLd } from "@/components/web-page-json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Who We Are | Mantis Studio",
  description: "Mantis Studio is an independent design studio in Johannesburg, led by Ruan Visagie, with 14 years of QA/QC behind it.",
};

// The page opens on a black hero, so the mobile status bar matches it.
export const viewport: Viewport = { themeColor: PALETTE.black };

// Three values, each a literal read of a piece of copy already established
// elsewhere on the site — not concepts borrowed from anywhere else — so the
// "Who We Are" page reinforces the same story instead of introducing a new
// one: "Held to Spec" is the hero tagline and the Align/Design half of How
// We Work, "One Set of Hands" is the homepage Approach statement, "Still
// Watching After Launch" is the Support step. Icons are the Lottie
// glyphs in ValuesList/LottieIcon (variant per row position), not
// per-value custom art, so this array only needs to carry copy.
const values = [
  {
    title: "Held to Spec",
    description:
      "Nothing ships until it holds up under inspection: an instinct carried over from 14 years of client and in-house compliance audits on a fabrication floor, now applied to interfaces instead of steel.",
  },
  {
    title: "One Set of Hands",
    description:
      "Fewer hands, fewer handoffs. One person carries every project from first sketch to launch, so nothing gets diluted in a handoff that never happens.",
  },
  {
    title: "Still Watching After Launch",
    description:
      "Live doesn’t mean done. QA, fixes, and small iterations continue for as long as a project needs someone actually paying attention to it.",
  },
];

const bio = [
  "Mantis Studio is an independent design studio in Johannesburg, South Africa, led by Ruan Visagie. We design and build websites, digital products, AI agents and automation, and 3D renders and AI visuals, carrying every project from first sketch to launch.",
  // Owner's wording (2026-11-28), in one voice: "we" for the studio, Ruan by name.
  "Before design, Ruan spent 14 years in QA/QC across energy, mining, and fabrication, running client and in-house compliance audits. That standard comes with us: considered work, clear communication, and nothing shipped until it holds up.",
];

export default function AboutPage() {
  return (
    <>
      <WebPageJsonLd path="/about" name="Who We Are" />
      {/* Hero: a 21:9 still (docs/about-hero-prompt.md), the partner of the
          Services hero: a warm lightbox cube in a dark hall, "Who We Are" on
          its left face and the Mantis Studio logo on its right. Same
          layout as Services: from lg it covers the 75svh band, weighted a
          little right of centre where the cube stands; below lg the whole
          image shows at full width under the nav so neither face is
          cropped. It is the page's first paint, so it loads eagerly at high
          priority. The page's h1 follows in the bio below. */}
      <section className="relative overflow-hidden bg-black pt-[90px] lg:min-h-[75svh] lg:pt-0">
        {/* Greyscale until the pointer paints the colour back in
            (components/liquid-image.tsx). */}
        <LiquidImage
          src="/about/hero-1440.webp"
          srcSet="/about/hero-900.webp 900w, /about/hero-1440.webp 1440w, /about/hero-2560.webp 2560w"
          // Reason: same as Services: from lg, when the band is narrower
          // than 21:9 the image is scaled to its height (~177vh wide).
          sizes="(min-width: 1024px) and (max-aspect-ratio: 2357/1000) 177vh, 100vw"
          alt="A glowing warm-white lightbox cube in a dark, empty industrial hall. Its left face reads Who We Are in black type; its right face shows the Mantis Studio logo, a mantis-face symbol above the words mantis studio."
          fetchPriority="high"
          decoding="async"
          className="relative block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[60%_50%]"
        />
      </section>

      {/* The bio beside Router 3: the page's cable starts at its port
          (presets.ts) and runs down to the server's middle port. Text on
          the left (left-aligned beside the machine from lg; centred when
          stacked), the router on the right, vertically centred on the
          copy. On phones the router follows the bio, so its cable drops
          straight on toward Our Values. The router is kept out of the
          Reveal: a transformed ancestor would move it under its cable. */}
      <section className="bg-background px-gutter pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
            {/* The page's h1, styled as the shared boxed section label. */}
            <h1 className={sectionKickerClass}>Who We Are</h1>
            {/* Same scroll-scrubbed scramble reveal and sentence-case type as
              the homepage "The Approach" statement. */}
            <div className="mt-8 flex flex-col gap-8">
              {bio.map((paragraph) => (
                <ScrollRevealText
                  key={paragraph}
                  as="p"
                  text={paragraph}
                  className="font-sans text-2xl leading-snug text-foreground sm:text-3xl"
                />
              ))}
            </div>
          </Reveal>
          <RouterMachine id="router-3" className="mx-auto w-[72%] max-w-xs lg:w-full lg:max-w-sm" />
        </div>
      </section>

      {/* Off-white like the page's other light sections (bg-background),
          between the bio above and the black Toolkit & Roles below. */}
      <section className="relative overflow-hidden bg-background px-gutter py-24 text-foreground sm:py-32">
        <Reveal className="relative mx-auto max-w-5xl text-center">
          <h2 className="font-display font-normal text-4xl tracking-[-0.03em] sm:text-5xl">Our Values</h2>
          <ValuesList values={values} />
        </Reveal>
      </section>

      {/* Toolkit & Roles: the clickable lightbox (components/about/
          toolkit-lightbox.tsx) cycles Tools, Workflow and Positioning on
          its face. Full bleed, starting right under Our Values (no black
          strip above it): the label sits over the photo's dark ceiling,
          top left, clear of the lightbox face; the portfolio link mirrors
          it at the bottom right, on the floor, in the same content column
          and the same pill. The photo is the whole section, so the footer
          follows it directly. */}
      <section className={`${closingSectionClass} relative`}>
        <h2 className="sr-only">Toolkit &amp; Roles</h2>
        <ToolkitLightbox />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto max-w-5xl px-gutter pt-8 sm:pt-12">
          <span className={sectionKickerDarkClass}>Toolkit &amp; Roles</span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-5xl justify-end px-gutter pb-5 sm:pb-7">
          <a
            href={PORTFOLIOS[1].href}
            target="_blank"
            rel="noreferrer"
            // Reason: it sits on the floor the lightbox lights up, so it gets
            // the label's pill shape with a darker, blurred backing (spelled
            // out, not the kicker class, so only one background applies).
            className={`tap-target relative pointer-events-auto inline-block w-fit rounded-md bg-black/55 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-background backdrop-blur-md transition-colors duration-300 hover:bg-black/75 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ring`}
          >
            View the full portfolio &rarr;
          </a>
        </div>
      </section>
    </>
  );
}
