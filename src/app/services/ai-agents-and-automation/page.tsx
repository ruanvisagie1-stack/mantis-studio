import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { AgentFlow } from "@/components/services/agent-flow";
import { WebPageJsonLd } from "@/components/web-page-json-ld";
import { PageTheme } from "@/components/page-theme";

// AI agents and automation (owner's brief, 2026-11-27): only what the
// studio delivers today, the four items the owner listed.
export const metadata: Metadata = {
  alternates: { canonical: "/services/ai-agents-and-automation" },
  title: "AI Agents and Automation in Johannesburg | Mantis Studio",
  description:
    "Chat assistants, WhatsApp bots, booking and quote automation, and internal tools built around your own procedures, for small businesses in Johannesburg and beyond.",
};

export default function AiAgentsAndAutomationPage() {
  return (
    <>
      <PageTheme name="agents" />
      <WebPageJsonLd path="/services/ai-agents-and-automation" name="AI Agents and Automation in Johannesburg" />
      <ServiceDetailPage
        page={{
          title: "Quiet colleagues that never clock out. Agents and automations that answer, book, quote and follow up the way your business already does.",
          feature: <AgentFlow />,
          hero: {
            base: "/services/ai-agents-and-automation/hands-gold",
            alt: "Two transparent robotic hands, their motors and gears visible through clear casings, pass a yellow glass disc between them as more discs float around on a pale grey backdrop.",
          },
          // AI's own shapes (stack-shapes.tsx 17-19), none used on another page (owner, 2026-11-29).
          shapeStart: 17,
          intro:
            "Mantis Studio sets up AI assistants and automations that take repetitive work off your team: answering customer questions, handling bookings and quotes, and running routine tasks the way your business already does them.",
          sections: [
            {
              title: "What we build",
              paragraphs: [],
              items: [
                {
                  label: "Chat assistants",
                  text: " on your website that answer customer questions from your own information, day or night",
                },
                {
                  label: "WhatsApp bots",
                  text: " that reply to enquiries, share information and hand over to a person when needed",
                },
                {
                  label: "Booking and quote automation",
                  text: " that collects the details, books the slot or prepares the quote, and sends it to the right person",
                },
                {
                  label: "Internal tools",
                  text: " built around your own procedures and protocols, so routine admin follows the same steps every time",
                },
              ],
            },
            {
              title: "How it helps a business",
              paragraphs: [
                "Most small businesses lose hours to the same questions, the same admin and slow replies to new enquiries. An assistant handles the routine part around the clock and passes anything that needs judgement to a person, so customers get faster answers and your team spends its time on the work only they can do.",
                "This is what the industry calls agentic experience design: deciding what the AI does on its own, what it checks with a person first, and making sure customers can always tell which one they are talking to.",
              ],
            },
          ],
          steps: {
            title: "How a project runs",
            items: [
              "Map: the questions, tasks and procedures worth automating, and where a person must stay in the loop.",
              "Design: the conversations and flows, written in your business's own voice.",
              "Build and test: set up on your website, WhatsApp or internal systems, and tested against real enquiries before launch.",
              "Support: monitoring and adjustments after launch, as your procedures change.",
            ],
          },
        }}
      />
    </>
  );
}
