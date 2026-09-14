import { LiveClock } from "@/components/live-clock";
import { studio } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-sage pt-32 text-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-56 h-[380px] w-[380px] rounded-full opacity-40 sm:top-64 sm:h-[520px] sm:w-[520px]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(circle, black 0%, black 55%, transparent 75%)",
          color: "var(--background)",
        }}
      />

      <div className="relative flex items-center justify-between px-6 font-mono text-xs uppercase tracking-[0.15em] sm:px-10">
        <span>
          {studio.location} <LiveClock />
        </span>
        <span>Design &amp; Development Studio</span>
      </div>

      <div className="relative mt-16 px-6 sm:px-10">
        <h1 className="max-w-4xl font-display text-6xl uppercase leading-[0.95] tracking-tight sm:text-8xl">
          Design, held to spec.
        </h1>
        <p className="mt-8 max-w-lg font-sans text-lg text-background/80">
          MANTIS.STUDIO is a design and development practice run by Ruan
          Visagie: web design, product design, and UI/UX, built with the
          discipline of an ISO-audited fabrication floor.
        </p>
      </div>

      <div className="relative mt-16 bg-background px-6 py-6 font-display text-4xl uppercase text-cream sm:px-10 sm:text-6xl">
        Mantis<span className="text-sage">.</span>Studio
      </div>
    </section>
  );
}
