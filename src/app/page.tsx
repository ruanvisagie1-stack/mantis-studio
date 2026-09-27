import { Hero } from "@/components/home/hero";
import { Positioning } from "@/components/home/positioning";
import { ServicesPreview } from "@/components/home/services-preview";
import { HowWeWorkPreview } from "@/components/home/how-we-work-preview";
import { AboutTeaser } from "@/components/home/about-teaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <ServicesPreview />
      <HowWeWorkPreview />
      <AboutTeaser />
    </>
  );
}
