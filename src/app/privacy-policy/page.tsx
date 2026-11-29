import type { Metadata } from "next";
import { closingSectionClass, sectionKickerClass } from "@/lib/kicker";
import { ScrambleInText } from "@/components/scramble-in-text";
import { Reveal } from "@/components/reveal";
import { studio } from "@/lib/content";
import { WebPageJsonLd } from "@/components/web-page-json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy | Mantis Studio",
  description: "How Mantis Studio collects, uses, and protects your information.",
};

const LAST_UPDATED = "21 September 2026";

const sections = [
  {
    title: "Who this policy covers",
    body: `This policy applies to visitors of ${studio.name} (run by Ruan Visagie) and anyone who contacts the studio by email, phone, or WhatsApp. It explains what information is collected through this site and how it’s used.`,
  },
  {
    title: "What information is collected",
    body: "Only what’s given voluntarily: name, email address, and message content submitted through a contact form or email, or a phone number if you reach out by phone or WhatsApp. Downloading the portfolio PDF or browsing the site doesn’t collect any personal information beyond standard, anonymous server logs (the kind any web host keeps for security and uptime).",
  },
  {
    title: "How it’s used",
    body: "Solely to respond to your enquiry, discuss a potential project, or deliver what you asked for. Nothing submitted through this site is sold, rented, or used for marketing you didn’t ask for.",
  },
  {
    title: "Cookies and tracking",
    body: "This site uses Vercel Web Analytics to understand traffic: which pages get visited, roughly where from, and how the site performs. It’s cookieless: it doesn’t set any cookie, doesn’t build a profile of you, and can’t track you across other sites. It doesn’t use advertising pixels or ad retargeting of any kind. The hosting infrastructure separately keeps basic technical logs (IP address, browser type, timestamps) for security and reliability. This is the same baseline any web host keeps, and it isn’t used to profile or track individuals.",
  },
  {
    title: "Third parties",
    body: "Messages sent by email or WhatsApp are handled by those platforms (Google, Meta) under their own privacy policies. Vercel Web Analytics (see above) and the site’s hosting are both provided by Vercel Inc., which processes data only to serve the site and generate aggregate traffic stats. That data isn’t shared with anyone else for their own purposes.",
  },
  {
    title: "How long information is kept",
    body: "Enquiry details are kept only as long as needed to respond to you or, if a project goes ahead, for the life of that working relationship. Ask at any time and anything on file will be deleted, unless the studio is legally required to keep it longer (e.g. for tax records).",
  },
  {
    title: "Your rights",
    body: `Wherever you’re based, you can ask to see, correct, or delete any personal information ${studio.name} holds about you. South African visitors have these rights under POPIA; EU/UK visitors under GDPR. To make a request, email ${studio.email}.`,
  },
  {
    title: "Changes to this policy",
    body: "This policy may be updated occasionally as the studio’s tools or practices change. The date below always reflects the current version.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <WebPageJsonLd path="/privacy-policy" name="Privacy Policy" />
      <section className="bg-hero px-gutter pt-40 pb-16 sm:pt-48">
        <Reveal className="mx-auto max-w-3xl">
          {/* The same boxed label as the service and case study page tops (2026-11-29). */}
          <p className={sectionKickerClass}>
            Legal
          </p>
          <ScrambleInText
            as="h1"
            text="Privacy Policy"
            className="mt-6 block font-display font-normal text-4xl leading-tight tracking-[-0.03em] text-foreground sm:text-6xl"
          />
          <p className="mt-4 font-sans text-sm text-black-700">
            Last updated {LAST_UPDATED}
          </p>
        </Reveal>
      </section>

      <section className={`${closingSectionClass} px-gutter py-24 sm:py-32`}>
        <Reveal className="mx-auto flex max-w-3xl flex-col gap-12">
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-3">
              <ScrambleInText
                as="h2"
                text={section.title}
                className="font-display font-medium text-xl tracking-[-0.01em] text-background"
              />
              {/* 16px with 1.6 leading at every size, capped near 75 characters a line (66ch ran ~90 in Switzer). */}
              <p className="max-w-xl font-sans text-base leading-relaxed text-on-moss-700">
                {section.body}
              </p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
