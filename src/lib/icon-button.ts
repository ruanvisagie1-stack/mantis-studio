// Square, icon-only link buttons: thin outline that lifts and takes the
// accent on hover/focus. Shared by the footer's social links and the
// contact links (components/contact-icons.tsx) so they read as one set.
// 44px square, the minimum comfortable touch target.
//
// The brand green only works as a colour on dark (6.2:1 on Black, 2.4:1
// on Off-white), so the light-surface variant takes Brand ink instead.
const iconButtonBase =
  "flex h-11 w-11 items-center justify-center border transition-[translate,scale,border-color,color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ring motion-reduce:transition-none";

/** On black. */
export const iconButtonClassName = `${iconButtonBase} border-off-white/20 text-off-white hover:border-brand hover:text-brand`;

/** On light surfaces (e.g. the Mist spec plates). */
export const iconButtonLightClassName = `${iconButtonBase} border-near-black/25 text-near-black hover:border-brand-ink hover:text-brand-ink`;

/** Icon size inside the button. */
export const iconGlyphClassName = "h-[22px] w-[22px]";
