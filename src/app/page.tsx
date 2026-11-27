import { Hero } from "@/components/home/hero";
import { Positioning } from "@/components/home/positioning";
import { ThreeScreensBand } from "@/components/home/three-screens-band";
import { ServicesPreview } from "@/components/home/services-preview";
import { HowWeWorkPreview } from "@/components/home/how-we-work-preview";
import { AboutTeaser } from "@/components/home/about-teaser";
import type { Metadata } from "next";
import { businessJsonLd } from "@/lib/business-json-ld";

// What and where in the title, the terms people search (search report F1, 2026-11-27).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Web Design and Development in Johannesburg | Mantis Studio",
  description:
    "Mantis Studio, led by Ruan Visagie, designs and builds websites in Johannesburg from R5,000, plus product and UX design, AI agents and automation, and 3D renders.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: businessJsonLd }} />
      <Hero />
      <Positioning />
      <ThreeScreensBand />
      <ServicesPreview />
      <HowWeWorkPreview />
      <AboutTeaser />
    </>
  );
}
