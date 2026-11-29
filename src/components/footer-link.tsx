"use client";

import Link from "next/link";
import { Children, type ReactNode } from "react";
import { useScramble } from "@/components/scramble-link";

type FooterLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean | string;
  external?: boolean;
  /** Paid or affiliate link: adds rel="sponsored" (external links only). */
  sponsored?: boolean;
};

// After madeinevolve.com's footer (owner, 2026-11-29): on hover the label
// scrambles and decodes back while the link dims (.footer-link in
// globals.css). The label is plain text, so the scramble works on the
// joined string (e.g. "LinkedIn" plus its arrow).
export function FooterLink({ href, children, className, download, external, sponsored }: FooterLinkProps) {
  const label = Children.toArray(children).join("");
  const { textRef, scramble, scrambleOnHover } = useScramble(label);
  const linkClassName = `footer-link ${className ?? ""}`.trim();
  const events = { onPointerEnter: scrambleOnHover, onFocus: scramble };
  const content = <span ref={textRef}>{children}</span>;

  if (download) {
    return (
      <a href={href} download={download} className={linkClassName} {...events}>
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
        {...events}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName} {...events}>
      {content}
    </Link>
  );
}
