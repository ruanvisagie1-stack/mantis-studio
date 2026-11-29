"use client";

import { useActionState, useRef } from "react";
import { sendEnquiry } from "@/app/actions/contact";
import { LIMITS, type ContactState } from "@/lib/contact-form";

// The enquiry form (owner, 2026-11-29): on the home contact block (dark)
// and the Web Design page's contact card (light). Sends through a server
// action (app/actions/contact.ts). Inputs are 16px so phones don't zoom
// in on focus. Errors are tied to their fields (aria-describedby) and the
// result is announced (role="status"/"alert").

const STYLES = {
  dark: {
    label: "text-on-moss-700",
    field: "border-off-white/25 bg-white/[0.04] text-off-white placeholder:text-on-moss-500 focus-visible:border-brand",
    error: "text-[#FF8A7A]",
    button: "bg-off-white text-near-black hover:bg-brand",
    note: "text-on-moss-700",
  },
  light: {
    label: "text-black-700",
    field: "border-near-black/25 bg-white text-near-black placeholder:text-black-500 focus-visible:border-brand-ink",
    error: "text-[#B0492A]",
    button: "bg-near-black text-off-white hover:bg-brand-ink",
    note: "text-black-700",
  },
} as const;

const LABEL = "font-sans text-sm tracking-[-0.01em]";
const FIELD =
  "w-full rounded-[6px] border px-4 py-3 font-sans text-base outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand/40";

const INITIAL: ContactState = { status: "idle" };

type ContactFormProps = { tone?: "dark" | "light"; className?: string };

export function ContactForm({ tone = "dark", className = "" }: ContactFormProps) {
  const [state, action, pending] = useActionState(sendEnquiry, INITIAL);
  // When the visitor first saw the form. Kept across the remount after a
  // failed send, so a quick fix-and-resend never reads as a bot.
  const startedAt = useRef(0);
  const s = STYLES[tone];

  if (state.status === "sent") {
    return (
      <p role="status" className={`max-w-xl font-sans text-lg leading-relaxed ${s.note} ${className}`}>
        Thanks, we have your enquiry and will reply by email.
      </p>
    );
  }

  const errors = state.status === "error" ? (state.fields ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;
  const field = (name: "name" | "email" | "message") => ({
    id: `contact-${name}`,
    name,
    defaultValue: values?.[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `${FIELD} ${s.field}`,
  });
  const fieldError = (name: "name" | "email" | "message") =>
    errors[name] && (
      <p id={`contact-${name}-error`} className={`font-sans text-sm ${s.error}`}>
        {errors[name]}
      </p>
    );

  return (
    // key: a failed send remounts the fields with the values it returned.
    <form key={JSON.stringify(values ?? "")} action={action} noValidate className={`flex w-full max-w-xl flex-col gap-5 ${className}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className={`${LABEL} ${s.label}`}>Name</label>
          <input {...field("name")} type="text" autoComplete="name" required maxLength={LIMITS.name} />
          {fieldError("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className={`${LABEL} ${s.label}`}>Email</label>
          <input {...field("email")} type="email" autoComplete="email" required maxLength={LIMITS.email} />
          {fieldError("email")}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className={`${LABEL} ${s.label}`}>About the project</label>
        <textarea
          {...field("message")}
          rows={4}
          required
          maxLength={LIMITS.message}
          placeholder="What you need, and roughly when."
          className={`${FIELD} ${s.field} resize-y`}
        />
        {fieldError("message")}
      </div>

      {/* Spam trap: hidden from people and screen readers, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {/* Stamped on mount, not during render, so server and client HTML match. */}
      <input
        type="hidden"
        name="startedAt"
        ref={(el) => {
          if (!el) return;
          if (!startedAt.current) startedAt.current = Date.now();
          el.value = String(startedAt.current);
        }}
      />

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={pending}
          className={`min-h-11 cursor-pointer rounded-full px-6 py-3 font-sans text-sm tracking-[-0.01em] transition-[background-color,color,scale] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60 ${s.button}`}
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        {state.status === "error" && (
          <p role="alert" className={`font-sans text-sm ${s.error}`}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
