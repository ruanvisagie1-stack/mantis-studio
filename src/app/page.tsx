import { Hero } from "@/components/home/hero";
import { Positioning } from "@/components/home/positioning";
import { ThreeScreensBand } from "@/components/home/three-screens-band";
import { ServicesPreview } from "@/components/home/services-preview";
import { ScopeTrack } from "@/components/home/scope-track";
import { HowWeWorkPreview } from "@/components/home/how-we-work-preview";
import { AboutTeaser } from "@/components/home/about-teaser";
import type { Metadata } from "next";
import { businessJsonLd } from "@/lib/business-json-ld";
import { PageTheme } from "@/components/page-theme";
// What and where in the title, the terms people search (search report F1, 2026-11-27).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // Its own title, not the Web Design page's (UI/UX audit, 2026-11-29: the two competed in search).
  title: "Mantis Studio | Design and Development Studio in Johannesburg",
  description:
    "Mantis Studio, led by Ruan Visagie, designs and builds websites in Johannesburg from R5,000, plus product and UX design, AI agents and automation, and 3D renders.",
};

export default function Home() {
  return (
    <>
      <PageTheme name="home" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: businessJsonLd }} />
      <Hero />
      <Positioning />
      <ThreeScreensBand />
      <ServicesPreview />
      <ScopeTrack />
      <HowWeWorkPreview />
      <AboutTeaser />
    </>
  );
}
