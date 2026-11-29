import { ChevronsDown } from "lucide-react";
import { EmailIcon, LinkedInIcon, PhoneIcon } from "@/components/icons";
import { HeroFilm, NOTCH_LINK } from "@/components/home/hero-film";
import { HeroWipe } from "@/components/home/hero-wipe";
import { studio } from "@/lib/content";

// Reason: the film replaces the halftone dot circle, which was a
// placeholder until real hero imagery existed.
//
// Statement (2026-09-27, the user's pick, a mix of their line and a
// positioning subline): bottom left on the page's content column, white
// over a black gradient rising from the bottom (80% -> 55% -> 0 over the
// lower 70%), sized so white text passes contrast on every shot of the
// film, including its brightest (checked on six frames: headline >= 3.7:1,
// subline >= 8:1). It rises in once the intro overlay leaves
// (.hero-statement in globals.css waits for html[data-intro]). The h1
// keeps a screen-reader prefix so the page's main heading still names
// the studio.
//
// Frame (owner, 2026-11-29, after saapro.ae): the hero is a rounded card
// inset 12px in a Moss frame (Sand until the owner switched it, 2026-11-29), with a Moss notch cut into its bottom-left
// corner holding LinkedIn, phone, email and the film's Pause (hero-film.tsx), and a "scroll down" cue at the
// bottom centre (sm and up; on phones it would meet the notch). The
// section is taller than the screen and the card sticky, so the mantis
// head wipe (hero-wipe.tsx) plays out before the page moves on.
export function Hero() {
  return (
    <section className="relative bg-moss motion-safe:h-[180svh]">
      <div className="sticky top-0 h-svh overflow-hidden p-3">
        <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-[20px] bg-hero pt-32 text-foreground">
          <HeroFilm
            notchLinks={
              <>
                <a
                  href={studio.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Mantis Studio on LinkedIn"
                  className={NOTCH_LINK}
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={`tel:${studio.phoneHref}`}
                  aria-label={`Call Mantis Studio on ${studio.phone}`}
                  className={NOTCH_LINK}
                >
                  <PhoneIcon />
                </a>
                <a
                  href={`mailto:${studio.email}`}
                  aria-label="Email Mantis Studio"
                  className={NOTCH_LINK}
                >
                  <EmailIcon />
                </a>
              </>
            }
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/80 via-black/55 to-transparent"
          />

          <div className="hero-statement relative px-gutter pb-28 sm:pb-28 lg:pb-32">
            <div className="mx-auto max-w-6xl">
              <h1
                data-reveal
                className="max-w-5xl text-balance font-display text-[2.75rem] font-normal leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl lg:text-8xl"
              >
                <span className="sr-only">Mantis Studio: </span>
                Not everything that evolves is human.
              </h1>
              <p
                data-reveal
                style={{ ["--d" as string]: "0.25s" }}
                className="mt-6 max-w-2xl text-pretty font-sans text-base leading-[1.5] text-white/85 sm:mt-8 sm:text-xl"
              >
                Designed by hand. Accelerated by AI. Built to evolve.
              </p>
            </div>
          </div>

          <div
            aria-hidden
            className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-sans text-sm tracking-[-0.01em] text-white/80 sm:flex"
          >
            Scroll down
            <ChevronsDown className="size-4" strokeWidth={1.5} />
          </div>
        </div>
        <HeroWipe />
      </div>
    </section>
  );
}
