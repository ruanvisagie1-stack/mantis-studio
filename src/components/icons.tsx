// Shared outline icons (hand-plotted paths, matching the site's existing
// icon style — not a third-party icon library). Extracted here since
// EmailIcon now renders in both the footer's icon row and the Contact CTA
// buttons.
const ICON_STROKE = 1.6;

export function EmailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        fill="none"
      />
      <path
        d="M4.5,7 12,13 19.5,7"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M8.5,4.5 C9.3,4.5 10.3,6.8 10.3,7.6 C10.3,8.4 8.9,9 8.6,9.7 C9.5,12.3 11.7,14.5 14.3,15.4 C15,15.1 15.6,13.7 16.4,13.7 C17.2,13.7 19.5,14.7 19.5,15.5 C19.5,17.5 18.3,19.5 16,19.5 C11,19.5 4.5,13 4.5,8 C4.5,5.7 6.5,4.5 8.5,4.5 Z"
        stroke="currentColor"
        strokeWidth={ICON_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// The previous hand-plotted bubble+squiggle read as an asymmetric blob at
// small sizes, not recognizably WhatsApp, and didn't match the clean
// stroke-only style of the other icons in this file (it filled its inner
// path solid instead of stroking it). Replaced with the standard minimal
// WhatsApp glyph — a speech-bubble-with-tail outline plus the handset "S"
// curve — stroked the same way as EmailIcon/PhoneIcon for visual
// consistency across all three.
export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      stroke="currentColor"
      strokeWidth={ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8,11 V16" />
      <path d="M8,8 V8.01" />
      <path d="M12,16 V12.5" />
      <path d="M12,12.5 A2,2 0 0 1 16,12.5 V16" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      stroke="currentColor"
      strokeWidth={ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M16.5,7.5 V7.51" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      stroke="currentColor"
      strokeWidth={ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3,21 4.65,17.2 A9,9 0 1 1 8.05,20.1 Z" />
      <path d="M9,10 A0.5,0.5 0 0 0 10,10 V9 A0.5,0.5 0 0 0 9,9 V10 A5,5 0 0 0 14,15 H15 A0.5,0.5 0 0 0 15,14 H14 A0.5,0.5 0 0 0 14,15" />
    </svg>
  );
}
