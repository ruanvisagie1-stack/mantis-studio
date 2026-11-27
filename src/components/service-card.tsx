import type { CSSProperties, ReactNode } from "react";

// The service card and service icons, shared by the home page services
// stack (components/home/services-stack.tsx) and the Services page layer
// labels (components/services/exploded-stack.tsx), so a service looks
// the same everywhere.

// Eighth pass (2026-10-21, the user's pick, style A of three): plain UI
// line icons with familiar metaphors instead of drawings of objects: a pen
// nib, </>, a component grid, a cursor, a person and a spark, a cube and
// sliders. One weight (1.5 on a 24 grid, about 2px at the 32px slot),
// round caps and joins, brand ink green on the Off-white disc. One glyph
// per primaryServices entry, same fixed order, plus the closing
// "Customized" card. (Earlier passes drew octagon plates, then line
// drawings of the interactive Hairline drafts' objects.)
//
// Decorative only — each sits beside its service's visible title text — so
// every svg is `aria-hidden="true"`.
function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const serviceIcons = [
  // Web Design — a pen nib over a rule.
  <LineIcon key="0">
    <path d="M12 3 L17 10 L14.5 18 H9.5 L7 10 Z" />
    <circle cx="12" cy="11" r="1.4" />
    <path d="M12 3 V9.6 M9 21 H15" />
  </LineIcon>,
  // Web Development — code brackets around a slash.
  <LineIcon key="1">
    <path d="M8 7.5 L3.5 12 L8 16.5 M16 7.5 L20.5 12 L16 16.5 M13.6 5.5 L10.4 18.5" />
  </LineIcon>,
  // Product Design — four diamond tiles: a component set.
  <LineIcon key="2">
    <path d="M12 3.5 l3.2 3.2 -3.2 3.2 -3.2 -3.2z M6 9.5 l3.2 3.2 -3.2 3.2 -3.2 -3.2z M18 9.5 l3.2 3.2 -3.2 3.2 -3.2 -3.2z M12 15.5 l3.2 3.2 -3.2 3.2 -3.2 -3.2z" />
  </LineIcon>,
  // UI/UX Design — a pointer clicking.
  <LineIcon key="3">
    <path d="M7 4.5 V18 L10.4 14.6 L12.8 20 L15 19 L12.6 13.6 H17.4 Z" />
    <path d="M15.5 4.5 l1.2 -1.6 M18.4 7 l1.8 -0.8 M18.6 10.4 l1.9 0.3" />
  </LineIcon>,
  // AI Agents & Automation — a person beside an AI spark.
  <LineIcon key="4">
    <circle cx="8" cy="8.5" r="2.6" />
    <path d="M3.5 19 a4.5 4.5 0 0 1 9 0" />
    <path d="M17.5 5 Q18 8.5 21.5 9 Q18 9.5 17.5 13 Q17 9.5 13.5 9 Q17 8.5 17.5 5Z" />
  </LineIcon>,
  // 3D, AI Visuals & Renders — an isometric cube.
  <LineIcon key="5">
    <path d="M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z M4 7.5 L12 12 L20 7.5 M12 12 V21" />
  </LineIcon>,
  // Customized — three sliders at different settings.
  <LineIcon key="6">
    <path d="M6 4 V20 M12 4 V20 M18 4 V20" />
    <circle cx="6" cy="14" r="2" fill="var(--disc)" />
    <circle cx="12" cy="8" r="2" fill="var(--disc)" />
    <circle cx="18" cy="16" r="2" fill="var(--disc)" />
  </LineIcon>,
];

type ServiceCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  /** Disc colour behind the icon. */
  disc: string;
  /** Icon colour on the disc (default white; dark on a light disc). */
  ink?: string;
  /** The closing Customized card: a brand ink green card instead of white. */
  dark?: boolean;
  /** Narrow slot below sm (the Services exploded-stack labels on phones, ~180px
   *  wide): no icon disc, tighter padding, smaller type and long words may
   *  wrap, so the text column isn't squeezed to ~33px and can't push the
   *  page wider than the screen. From sm it matches the normal card. */
  compact?: boolean;
};

// A service as a floating white card (ref: rollover-cards.framer.website,
// the user's pick): a hairline-bordered white card with a 22px radius, a
// solid disc carrying the service's line icon, then the title and its
// one-line brief. Nothing else: no labels, numbers or barcodes. A soft
// offset shadow lifts it off the off-white page so the stack reads as
// cards floating beside the machine. Every disc is Off-white with a brand
// ink green icon (lib/service-accents.ts); the closing Customized card is
// the odd one out: a brand ink green card (the icons' own green, lighter
// than Crescimento, user's call 2026-10-09) with off-white copy at 85%
// so the brief keeps 4.8:1, closing the stack. The cards
// aren't links, so they carry no hover lift that would promise one.
export function ServiceCard({ title, description, icon, disc, ink, dark = false, compact = false }: ServiceCardProps) {
  return (
    <div
      className={`flex items-center rounded-[22px] border sm:gap-5 sm:p-3.5 sm:pr-7 ${
        compact ? "gap-0 p-3 [overflow-wrap:anywhere]" : "gap-4 p-3 pr-6"
      } ${
        dark
          ? "border-[rgba(247,241,237,0.16)] bg-brand-ink shadow-[0_1px_2px_rgba(39,105,65,0.2),0_18px_36px_-16px_rgba(39,105,65,0.55)]"
          : "border-[rgba(30,30,30,0.1)] bg-white shadow-[0_1px_2px_rgba(30,30,30,0.05),0_18px_36px_-18px_rgba(30,30,30,0.3)]"
      }`}
    >
      <div
        className={`h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full sm:flex sm:h-14 sm:w-14 ${
          compact ? "hidden" : "flex"
        } ${
          dark ? "text-brand-ink" : "text-white"
        }`}
        style={{ background: disc, color: ink, "--disc": disc } as CSSProperties}
      >
        <div className="h-8 w-8">{icon}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <h3
          className={`font-display font-medium leading-tight tracking-[-0.02em] sm:text-xl ${compact ? "text-base" : "text-lg"} ${
            dark ? "text-off-white" : "text-foreground"
          }`}
        >
          {title}
        </h3>
        <p
          className={`font-sans text-sm leading-snug sm:text-base ${dark ? "text-off-white/85" : "text-foreground/70"}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
