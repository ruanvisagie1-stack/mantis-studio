import type { Metadata, Viewport } from "next";
import { PALETTE } from "@/lib/palette";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { costAnswer, sharedServiceSections, whereAnswer } from "@/lib/answers";
import { faqJsonLd } from "@/lib/faq-json-ld";
import { WebPageJsonLd } from "@/components/web-page-json-ld";

// One page for both services (owner's call, 2026-11-27), merged from the
// approved C1 and C2 copy in search-work/changes.json.
export const metadata: Metadata = {
  alternates: { canonical: "/services/web-design-and-development" },
  title: "Web Design and Development in Johannesburg | Mantis Studio",
  description:
    "Websites designed and built by one person for small businesses, startups and engineering firms in Johannesburg, Gauteng, Cape Town and overseas.",
};

// The page opens on the black hero, so the mobile status bar matches it.
export const viewport: Viewport = { themeColor: PALETTE.black };

// Pricing, where, who and how long as FAQ markup for AI search, moved from
// the Services page and the home page (owner, 2026-11-28). Each answer is the text shown on this
// page, as Google requires.
const sharedSection = (title: string) => sharedServiceSections.find((section) => section.title === title);
const whoSection = sharedSection("Who it is for");
const timeSection = sharedSection("How long it takes");
const webFaq = faqJsonLd([
  { question: costAnswer.title, answer: costAnswer },
  { question: "Where does Mantis Studio work?", answer: whereAnswer },
  ...(whoSection ? [{ question: "Who does Mantis Studio work with?", answer: whoSection }] : []),
  ...(timeSection ? [{ question: "How long does a website take?", answer: timeSection }] : []),
]);

export default function WebDesignAndDevelopmentPage() {
  return (
    <>
      <WebPageJsonLd path="/services/web-design-and-development" name="Web Design and Development in Johannesburg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webFaq }} />
      <ServiceDetailPage
        page={{
          contact: true,
          title: "Web Design and Development in Johannesburg",
          intro:
            "Mantis Studio designs and builds websites for businesses in Johannesburg, Gauteng and Cape Town, across South Africa, and for clients in the UK, Europe and the United States. Your site is designed and developed by the same person, from the first sketch to launch, so nothing is lost in a handoff between designer and developer.",
          sections: [
            {
              title: "What web design covers",
              paragraphs: [
                "Visual direction and interface design for marketing and product sites: the structure of each page, the layout, type, colour, and how the site works on a phone. Structure first, then surface: the flows and hierarchy get settled before the visual polish, so the design holds up once real content arrives.",
              ],
            },
            {
              title: "What we build",
              paragraphs: [
                "Marketing websites, product sites and web interfaces, and redesigns of existing sites. Builds are done in Framer, Webflow or Next.js, with GSAP for motion, picked to suit the project and who will update it after launch.",
              ],
              tags: { label: "Built with", items: ["Framer", "Webflow", "Next.js", "GSAP"] },
            },
            ...sharedServiceSections,
          ],
          steps: {
            title: "How a project runs",
            items: [
              "Align: goals, constraints and who the site has to convince, agreed before any design starts.",
              "Design: page structure and flows first, then the visual design.",
              "Build: the same person builds the design, in working slices checked against the brief before it is called finished. That habit comes from 14 years running QA/QC and compliance audits before design.",
              "Support: QA, fixes and small changes after launch, for as long as the site needs someone watching it.",
            ],
          },
          router: {
            id: "router-4",
            side: "right",
            className: "w-56 self-end sm:w-64 lg:w-80 lg:self-end lg:-mb-6",
          },
          hero: {
            base: "/services/web-design-and-development/hero",
            alt: "A huge LED screen on a black truss in a dark, empty steel hall. On its left, a glowing neon outline of a praying mantis on black; across a warm white panel, the words Turning sketches into, completed on a deep green panel by Websites in bright green, between faded Wireframes, Interfaces, Prototypes and Launches, with the Mantis Studio logo top right.",
          },
        }}
      />
    </>
  );
}
