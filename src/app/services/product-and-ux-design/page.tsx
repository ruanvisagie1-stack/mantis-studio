import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { PORTFOLIOS } from "@/lib/content";
import { WebPageJsonLd } from "@/components/web-page-json-ld";
import { PageTheme } from "@/components/page-theme";

// Product and UX design (owner's brief, 2026-11-27). The project grid and
// its case studies come from lib/case-studies.ts (the owner's UI/UX deck).
export const metadata: Metadata = {
  alternates: { canonical: "/services/product-and-ux-design" },
  title: "Product and UX Design in Johannesburg | Mantis Studio",
  description:
    "Product, UX and UI design for platforms, dashboards and mobile apps, from user flows to a component system the build team can ship.",
};

/** The full portfolio PDF, which holds all five case studies. */
const fullPortfolio = PORTFOLIOS[PORTFOLIOS.length - 1];

export default function ProductAndUxDesignPage() {
  return (
    <>
      <PageTheme name="product" />
      <WebPageJsonLd path="/services/product-and-ux-design" name="Product and UX Design in Johannesburg" />
      <ServiceDetailPage
        page={{
          title: "We watch how people really work first, then design the flows, screens and system that make the hard parts feel obvious.",
          hero: {
            base: "/services/product-and-ux-design/hero-androids",
            alt: "Two half-built androids with calm ivory faces and open mechanical skulls lean toward each other against a pale grey wall, the taller one bowing its head over the other, their aluminium frames, hoses and wiring exposed below.",
          },
          // Product's own shapes (stack-shapes.tsx 15-16), none used on another page (owner, 2026-11-29).
          shapeStart: 15,
          intro:
            "Mantis Studio designs digital products and the interfaces people use every day: platforms, dashboards and mobile apps. The work starts with how people actually use the product, then turns that into clear flows, screens and a component system the build team can ship.",
          sections: [
            {
              title: "What product and UX design covers",
              paragraphs: [
                "Product design looks at the whole product: who uses it, what they need to get done and how each flow gets them there. UX and UI design shape the screens themselves: layout, hierarchy, interaction, and the component system that keeps every screen consistent.",
              ],
            },
          ],
          work: { title: "Five projects. One way of working." },
          link: {
            href: fullPortfolio.href,
            label: `The full case studies are in the portfolio (PDF, ${fullPortfolio.detail.split(",")[0]}) →`,
            external: true,
          },
          steps: {
            title: "How a project runs",
            items: [
              "Align: who the product is for, what they need to get done, and what success looks like.",
              "Structure: user flows and wireframes, checked against real tasks before any visual design.",
              "Design: the interface and a component system, so every screen stays consistent.",
              "Handoff: specs and support for the build team, through launch and after.",
            ],
          },
        }}
      />
    </>
  );
}
