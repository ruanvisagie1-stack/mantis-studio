import Link from "next/link";
import type { ReactNode } from "react";

type FooterLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean | string;
  external?: boolean;
  /** Paid or affiliate link: adds rel="sponsored" (external links only). */
  sponsored?: boolean;
};

// The label renders twice — once visible, once as an `aria-hidden` duplicate
// used purely for the hover sweep (see .footer-link in globals.css) — so
// screen readers only ever hear it once.
export function FooterLink({ href, children, className, download, external, sponsored }: FooterLinkProps) {
  const content = (
    <>
      <span className="footer-link_label">{children}</span>
      <span className="footer-link_dup" aria-hidden="true">
        {children}
      </span>
    </>
  );
  const linkClassName = `footer-link ${className ?? ""}`.trim();

  if (download) {
    return (
      <a href={href} download={download} className={linkClassName}>
        {content}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel={sponsored ? "sponsored noopener noreferrer" : "noreferrer"}
        className={linkClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {content}
    </Link>
  );
}
