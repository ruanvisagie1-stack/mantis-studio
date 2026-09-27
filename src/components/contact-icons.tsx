import { EmailIcon, WhatsAppIcon } from "@/components/icons";
import { studio } from "@/lib/content";
import { iconButtonClassName, iconButtonLightClassName, iconGlyphClassName } from "@/lib/icon-button";

// A short line plus icon-only Email / WhatsApp buttons, in the same square
// style as the footer's social links. Used by the home contact block (on
// black) and the Services closing contact card (on white). The button labels live
// in aria-label since the buttons show only icons.

const whatsappEnquiry = `Hi, I’d like to enquire about your services.`;
const whatsappHref = `https://wa.me/${studio.phoneHref.replace("+", "")}?text=${encodeURIComponent(whatsappEnquiry)}`;

type ContactIconsProps = {
  /** dark = on black, light = on a light surface. */
  tone?: "dark" | "light";
  className?: string;
};

export function ContactIcons({ tone = "dark", className = "" }: ContactIconsProps) {
  const button = tone === "dark" ? iconButtonClassName : iconButtonLightClassName;
  const text = tone === "dark" ? "text-off-white/70" : "text-near-black/70";
  return (
    <div className={`flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 ${className}`}>
      <p className={`font-sans text-sm ${text}`}>Start a conversation by email or WhatsApp</p>
      <div className="flex gap-3">
        <a href={`mailto:${studio.email}`} aria-label="Email Mantis Studio" className={button}>
          <EmailIcon className={iconGlyphClassName} />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Message Mantis Studio on WhatsApp"
          className={button}
        >
          <WhatsAppIcon className={iconGlyphClassName} />
        </a>
      </div>
    </div>
  );
}
