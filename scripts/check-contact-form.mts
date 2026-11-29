// Self-check for the contact form rules. Run: node --experimental-strip-types scripts/check-contact-form.mts
import assert from "node:assert";
import { validateContact, looksLikeBot } from "../src/lib/contact-form.ts";
const ok = validateContact({ name: " Ann ", email: "ann@site.co.za", message: "We need a new website soon." });
assert.deepEqual(ok.errors, {}); assert.equal(ok.fields.name, "Ann");
const bad = validateContact({ name: "", email: "nope", message: "hi" });
assert.ok(bad.errors.name && bad.errors.email && bad.errors.message);
assert.ok(validateContact({ name: "A", email: "a@b.co", message: "x".repeat(3001) }).errors.message);
assert.ok(validateContact({ name: 5, email: null, message: undefined }).errors.name);
const now = 100000;
assert.equal(looksLikeBot("", now - 5000, now), false);
assert.equal(looksLikeBot("acme", now - 5000, now), true);
assert.equal(looksLikeBot("", now - 1000, now), true);
assert.equal(looksLikeBot("", "", now), false); assert.equal(looksLikeBot("", "abc", now), true);
console.log("contact-form checks passed");
