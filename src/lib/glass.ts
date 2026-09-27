// Frosted glass surfaces (the nav pill's recipe: translucent fill +
// backdrop blur + faint border). Used for cards that page cables run
// behind, so the cables soften into a blur under the copy instead of
// crossing it sharply. Surface only: callers add their own radius, padding
// and layout.

/** Light glass on the white page. */
export const GLASS_LIGHT =
  "border border-foreground/10 bg-background/55 shadow-[0_24px_48px_-32px_rgb(0_0_0/0.35)] backdrop-blur-[18px]";
