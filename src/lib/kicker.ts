// Shared style for the small boxed section-intro label ("WHAT WE DO",
// "WHO WE ARE", "HOW WE WORK") used across the homepage sections.
export const sectionKickerClass =
  "inline-block w-fit rounded-md bg-foreground/[0.06] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-foreground";

/** The same label on a black section. */
export const sectionKickerDarkClass =
  "inline-block w-fit rounded-md bg-background/10 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-background";

/** Every page's last section runs straight into the pure black footer
 *  band (cables/machine-bay.tsx), so it shares its black. */
export const closingSectionClass = "bg-black text-background";
