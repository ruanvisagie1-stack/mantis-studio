// Shared by the intro loader (components/intro-loader.tsx) and the gate
// script in app/layout.tsx, which runs before first paint.

/** sessionStorage key set once the intro has played in this tab session. */
export const INTRO_SEEN_KEY = "mantis-intro-seen";

/**
 * Inline <head> script: marks <html data-intro="skip"> before the page
 * paints when the intro already played this session or the visitor prefers
 * reduced motion, so the overlay never flashes (globals.css hides it).
 * Storage can throw in locked-down browsers; the intro then simply plays.
 */
export const INTRO_GATE_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;
