// The contact form's rules, shared by the form (contact-form.tsx) and the
// server action that sends it (app/actions/contact.ts). Pure, so the same
// checks run in the browser's attributes and on the server.

export const LIMITS = { name: 100, email: 200, message: 3000 } as const;
/** A person needs longer than this to fill the form; bots don't. */
export const MIN_FILL_MS = 3000;

export type ContactFields = { name: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; message: string; fields?: FieldErrors; values?: ContactFields };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trimmed fields and, when any is wrong, a plain-English error for each. */
export function validateContact(raw: Record<string, unknown>): { fields: ContactFields; errors: FieldErrors } {
  const text = (key: keyof ContactFields) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");
  const fields = { name: text("name"), email: text("email"), message: text("message") };
  const errors: FieldErrors = {};
  if (!fields.name) errors.name = "Please add your name.";
  else if (fields.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (!EMAIL.test(fields.email) || fields.email.length > LIMITS.email) errors.email = "Please add an email we can reply to.";
  if (fields.message.length < 10) errors.message = "Tell us a little about the project (a sentence or two).";
  else if (fields.message.length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters.`;
  return { fields, errors };
}

/** True when the hidden trap was filled or the form came back too fast.
 *  No stamp at all passes: with JavaScript off the form still posts but is
 *  never stamped, and that visitor must not lose their enquiry. */
export function looksLikeBot(trap: unknown, startedAt: unknown, now: number): boolean {
  if (typeof trap === "string" && trap.length > 0) return true;
  if (startedAt === "" || startedAt === undefined || startedAt === null) return false;
  const started = Number(startedAt);
  return !Number.isFinite(started) || now - started < MIN_FILL_MS;
}
