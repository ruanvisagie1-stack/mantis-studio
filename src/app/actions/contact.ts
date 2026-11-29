"use server";

import { Resend } from "resend";
import { studio } from "@/lib/content";
import { looksLikeBot, validateContact, type ContactState } from "@/lib/contact-form";

// Sends a contact form enquiry to the studio inbox through Resend (owner's
// pick, 2026-11-29). Env: RESEND_API_KEY (required), CONTACT_TO (defaults to
// the studio email), CONTACT_FROM (a sender on a domain verified in Resend;
// until one is, Resend's test sender only delivers to the account's own
// address). The visitor's address goes in Reply-To, so "Reply" answers them.
//
// shortcut: spam is stopped by a hidden trap field and a minimum fill time,
// with no per-IP rate limit; add one (e.g. Upstash) if bots get through.

const FALLBACK_FROM = "Mantis Studio <onboarding@resend.dev>";

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(formData);
  // Bots get a quiet "sent": telling them they were caught only helps them adapt.
  if (looksLikeBot(raw.company, raw.startedAt, Date.now())) return { status: "sent" };

  const { fields, errors } = validateContact(raw);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "A few details need fixing.", fields: errors, values: fields };
  }

  const fallback = `Something went wrong sending that. Please email ${studio.email} instead.`;
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry not sent.");
    return { status: "error", message: fallback, values: fields };
  }

  try {
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM || FALLBACK_FROM,
      to: process.env.CONTACT_TO || studio.email,
      replyTo: fields.email,
      subject: `New enquiry from ${fields.name}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}\n\nSent from the contact form on mantisstudio.co.za`,
    });
    if (error) {
      console.error("[contact] Resend refused the enquiry:", error);
      return { status: "error", message: fallback, values: fields };
    }
  } catch (err) {
    console.error("[contact] Sending failed:", err);
    return { status: "error", message: fallback, values: fields };
  }
  return { status: "sent" };
}
