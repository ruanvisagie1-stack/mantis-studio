import { HeroFilm } from "@/components/home/hero-film";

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
export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-hero pt-32 text-foreground">
      <HeroFilm />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/80 via-black/55 to-transparent"
      />

      <div className="hero-statement relative px-6 pb-28 sm:px-10 sm:pb-28 lg:pb-32">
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
            className="mt-6 max-w-2xl text-pretty font-sans text-base leading-snug text-white/85 sm:mt-8 sm:text-xl"
          >
            Designed by hand. Accelerated by AI. Built to spec in Johannesburg.
          </p>
        </div>
      </div>
    </section>
  );
}
