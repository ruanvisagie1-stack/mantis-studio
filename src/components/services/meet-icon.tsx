/** Google Meet's camera mark as a one-colour line icon, redrawn from the
 *  owner's reference (2026-11-28) on a 1200 grid. It inherits the text
 *  colour, so it prints in the same ink as the line it sits on. */
export function MeetIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 1200"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={48}
      strokeLinejoin="round"
      className={className}
    >
      <path d="M72 407 L312 168 H840 Q912 168 912 240 V960 Q912 1032 840 1032 H144 Q72 1032 72 960 Z" />
      <path d="M312 168 V1032 M72 407 H672 V792 H72" />
      <path d="M684 600 L1110 238 Q1150 210 1150 255 V945 Q1150 990 1110 962 Z" />
    </svg>
  );
}
