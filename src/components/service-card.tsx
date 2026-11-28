import type { CSSProperties, ReactNode } from "react";

// The service card and service icons, shared by the home page services
// stack (components/home/services-stack.tsx) and the Services page layer
// labels (components/services/exploded-stack.tsx), so a service looks
// the same everywhere.

// Eighth pass (2026-10-21, the user's pick, style A of three): plain UI
// line icons with familiar metaphors instead of drawings of objects: a pen
// nib, </>, a component grid, a cursor, a person and a spark, a cube and
// sliders. One weight (1.25 on a 24 grid, about 2px at the 40px slot),
// round caps and joins, grey on the bare card (ninth pass below). One glyph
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
      strokeWidth={1.25}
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
  /** The closing Customized card: a brand ink green card instead of the page colour. */
  dark?: boolean;
  /** Narrow slot below sm (the Services exploded-stack labels on phones, ~180px
   *  wide): no icon, tighter padding, smaller type and long words may
   *  wrap, so the text column isn't squeezed and can't push the page wider
   *  than the screen. From sm it matches the normal card. */
  compact?: boolean;
};

// Ninth pass (2026-11-28, the user's pick): Brilean's service card, measured
// off brilean.com at 1600px. A flat card in the page's own colour with a 1px
// grey hairline, 16px radius and 24px padding, no shadow and no disc: a bare
// 40px grey icon, 48px of air, then a large light title (28px, 1.15 leading,
// -0.05em tracking) over a 16px brief in full ink, 16px apart. The closing
// Customized card keeps the same build in brand ink green.
// The cards aren't links, so they carry no hover lift that would promise one.
export function ServiceCard({ title, description, icon, dark = false, compact = false }: ServiceCardProps) {
  return (
    <div
      className={`flex items-center rounded-[16px] border sm:p-6 ${
        compact ? "p-3 [overflow-wrap:anywhere]" : "p-5"
      } ${
        dark
          ? "border-[rgba(247,241,237,0.2)] bg-brand-ink"
          : "border-[rgba(30,30,30,0.18)] bg-background"
      }`}
    >
      <div
        className={`mr-5 h-10 w-10 shrink-0 sm:mr-12 sm:block ${compact ? "hidden" : "block"} ${
          dark ? "text-off-white/70" : "text-foreground/60"
        }`}
        // The Customized sliders punch their knobs out in the card's own colour.
        style={{ "--disc": dark ? "var(--brand-ink)" : "var(--background)" } as CSSProperties}
      >
        {icon}
      </div>
      <div className="flex min-w-0 max-w-[30rem] flex-col gap-2 sm:gap-4">
        <h3
          className={`font-display font-normal leading-[1.15] tracking-[-0.05em] sm:text-[28px] ${
            compact ? "text-lg" : "text-2xl"
          } ${dark ? "text-off-white" : "text-foreground"}`}
        >
          {title}
        </h3>
        <p
          className={`font-sans leading-[1.2] tracking-[-0.01em] ${compact ? "text-sm" : "text-base"} sm:text-base ${
            dark ? "text-off-white/85" : "text-foreground"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
