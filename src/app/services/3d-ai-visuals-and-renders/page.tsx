import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/service-detail";
import type { GalleryItem } from "@/components/services/render-gallery";
import { WebPageJsonLd } from "@/components/web-page-json-ld";
import { PageTheme } from "@/components/page-theme";

// 3D & AI visuals and renders (owner's brief, 2026-11-27). Client names
// stay private. Gallery sources: image-src/3d-visuals (README.txt maps each
// export to its original).
export const metadata: Metadata = {
  alternates: { canonical: "/services/3d-ai-visuals-and-renders" },
  title: "3D Renders and AI Visuals in Johannesburg | Mantis Studio",
  description:
    "Interior and architectural renders from floor plans and drawings, product renders, and AI generated images and video, made in Blender and 3ds Max with Higgsfield.",
};

const G = "/services/3d-ai-visuals-and-renders/gallery";

// Titles and descriptions drafted from each image (2026-11-28), for the
// owner to correct. `made`: the owner's own list of how each was made
// (2026-11-28). The mantis video leads (owner, 2026-11-28).
const gallery: GalleryItem[] = [
  {
    video: {
      src: `${G}/mantis-macro.mp4`,
      poster: `${G}/mantis-macro-poster.jpg`,
    },
    title: "Mantis, up close",
    description: "A slow macro move onto a praying mantis's compound eye.",
    made: { how: "Prompt written by Claude, generated in Seedance 2.5.", tools: ["Claude", "Seedance 2.5"] },
    kind: "AI video",
    alt: "A slow macro shot of a green praying mantis's head, moving in close on its compound eye.",
  },
  {
    base: `${G}/open-plan-living`,
    title: "Open-plan living",
    description: "A living and dining room in warm wood and plaster, with a raw stone column, paper lanterns and a knotted red sofa.",
    made: { how: "3ds Max floor plan with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["3ds Max", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Open-plan living and dining room with sheer curtains, a raw stone column, paper pendant lamps, a deep red knotted sofa and a marble kitchen wall.",
  },
  {
    base: `${G}/kitchen-island`,
    title: "Kitchen island",
    description: "A marble island lit from below, under sculptural pendants and a curved plaster ceiling.",
    made: { how: "3ds Max kitchen plan with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["3ds Max", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Kitchen with a marble island lit from below, sculptural black pendant lights, a fluted bronze cabinet and a curved plaster ceiling.",
  },
  {
    base: `${G}/lounge-corner`,
    title: "Lounge corner",
    description: "A boucle chair and a palm-print sofa set against a classical bust on fluted plinths.",
    made: { how: "Blender with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["Blender", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Lounge corner with a boucle chair, a palm-print modular sofa and a green velvet sofa, below a classical bust on fluted plinths.",
  },
  {
    base: `${G}/terrace-sunset`,
    title: "Rooftop terrace",
    description: "Outdoor seating and olive trees at sunset, looking over the sea to a mountain peak.",
    made: { how: "AI generated image: Higgsfield integration, then refined with Nano Banana Pro.", tools: ["Higgsfield", "Nano Banana Pro"] },
    kind: "AI visual",
    alt: "Rooftop terrace at sunset with outdoor sofas, olive trees and a small dog, looking over the sea towards a mountain peak.",
  },
  {
    base: `${G}/round-lounge-sunset`,
    title: "Round lounge",
    description: "A curved leather sofa, a fireplace and a telescope behind full-height glass at dusk.",
    made: { how: "3ds Max floor plan with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["3ds Max", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Round lounge with a curved leather sofa, a fireplace and a telescope, behind floor-to-ceiling glass over the sea at dusk.",
  },
  {
    video: {
      src: `${G}/glass-spider-robot.mp4`,
      poster: `${G}/glass-spider-robot-poster.jpg`,
    },
    title: "Glass spider robot",
    description: "A small transparent robot with a red light inside, walking across a black reflective floor.",
    made: { how: "Prompt written by Claude, generated in Seedance 2.5.", tools: ["Claude", "Seedance 2.5"] },
    kind: "AI video",
    alt: "A small transparent spider robot with a red light inside walks across a black reflective floor.",
  },
  {
    base: `${G}/bedroom-pool`,
    title: "Bedroom and pool",
    description: "A bedroom opening onto an infinity pool, boulders and a flat-topped mountain.",
    made: { how: "AI generated image: Higgsfield integration, then refined with Nano Banana Pro.", tools: ["Higgsfield", "Nano Banana Pro"] },
    kind: "AI visual",
    alt: "Bedroom opening onto an infinity pool, with boulders, the ocean and a flat-topped mountain beyond.",
  },
  {
    base: `${G}/kitchen-living`,
    title: "Kitchen and living",
    description: "Fluted wood cabinetry, two islands and warm under-shelf light beneath a curved ceiling.",
    made: { how: "3ds Max kitchen plan with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["3ds Max", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Kitchen and living space with fluted wood cabinetry, two islands, warm under-shelf lighting and a curved ceiling.",
  },
  {
    base: `${G}/living-sea-view`,
    title: "Living room, sea view",
    description: "Patterned cushions, leather pouffes and lantern pendants, opening onto the sea and mountains.",
    made: { how: "3ds Max floor plan with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["3ds Max", "Higgsfield", "Nano Banana Pro"] },
    kind: "Interior render",
    alt: "Open living room with patterned cushions, leather pouffes and lantern pendants, opening onto a view of the sea and mountains.",
  },
  {
    base: `${G}/coffee-table-detail`,
    title: "Coffee table styling",
    description: "Design books and a dark ceramic sculpture on a glass table over a checked rug.",
    made: { how: "AI generated image: Higgsfield integration, then refined with Nano Banana Pro.", tools: ["Higgsfield", "Nano Banana Pro"] },
    kind: "AI visual",
    alt: "Close-up of a glass coffee table styled with design books and a dark ceramic sculpture, on a black and white checked rug.",
  },
  {
    video: {
      src: `${G}/glass-profiles.mp4`,
      poster: `${G}/glass-profiles-poster.jpg`,
    },
    title: "Glass profiles",
    description: "Layered green glass head profiles on a light table, studied through two magnifying glasses.",
    made: { how: "Prompt written by Claude, generated in Seedance 2.5.", tools: ["Claude", "Seedance 2.5"] },
    kind: "AI video",
    alt: "Layered green glass cut-outs of a head in profile on a light table beside a pencil sketch, examined through two magnifying glasses.",
  },
  {
    base: `${G}/sculpture-still`,
    title: "Bubble-gum bust",
    description: "A classical bust blowing a pink bubble, lit like a product shot.",
    made: { how: "Blender with Higgsfield integration, then refined with Nano Banana Pro.", tools: ["Blender", "Higgsfield", "Nano Banana Pro"] },
    kind: "Product still",
    focus: "72% 50%",
    alt: "A white classical bust blowing a pink bubble-gum bubble, on a dark plinth against a soft beige wall.",
  },
  {
    base: `${G}/mantis-workshop`,
    title: "Mantis workshop",
    description: "A maker assembling a large green robotic mantis at a workbench.",
    made: { how: "Prompt written by Claude, generated in Higgsfield with GPT Image 2.6 Sunburst.", tools: ["Claude", "Higgsfield", "GPT Image 2.6 Sunburst"] },
    kind: "AI visual",
    focus: "60% 50%",
    alt: "A man assembling a large green robotic praying mantis on a workbench, in a workshop beside a garden window.",
  },
  {
    base: `${G}/mantis-production`,
    title: "Mantis production",
    description: "A team building robotic mantises on steel tables in a bright production hall.",
    made: { how: "Prompt written by Claude, generated in Higgsfield with GPT Image 2.6 Sunburst.", tools: ["Claude", "Higgsfield", "GPT Image 2.6 Sunburst"] },
    kind: "AI visual",
    alt: "A team building a large green robotic praying mantis on steel tables in a bright production hall beside tall tanks.",
  },
];

export default function ThreeDAiVisualsPage() {
  return (
    <>
      <PageTheme name="visuals" />
      <WebPageJsonLd path="/services/3d-ai-visuals-and-renders" name="3D & AI Visuals & Renders in Johannesburg" />
      <ServiceDetailPage
        page={{
          title: "Walk through it before a single brick is laid. Floor plans and briefs turned into photoreal renders, images and film.",
          hero: {
            base: "/services/3d-ai-visuals-and-renders/hero",
            alt: "A man with a shaved head looks into the camera through a clear cylindrical visor ringed in black, a red circuit board wired with coloured leads mounted inside it beside his cheek, against a pale ribbed backdrop.",
          },
          // 3D's own shapes (stack-shapes.tsx 20-22), none used on another page (owner, 2026-11-29).
          shapeStart: 20,
          intro:
            "Mantis Studio turns floor plans, client drawings and briefs into photorealistic renders, images and video. You describe what you see; I do the creative work, then model, generate and deliver it in your direction and style.",
          gallery: { title: "Selected work", items: gallery },
          sections: [
            {
              title: "What renders and visuals cover",
              paragraphs: [],
              items: [
                {
                  label: "Interior and architectural renders",
                  text: " from floor plans and drawings, so your clients see the space before it is built, the way interior designers present a scheme",
                },
                {
                  label: "Product renders",
                  text: " and 3D visuals for brands, products and launches",
                },
                {
                  label: "AI images and video",
                  text: " generated from your brief, for campaigns, social media and websites",
                },
              ],
            },
            {
              title: "How it is made",
              paragraphs: [
                "Spaces and products are modelled in Blender and 3ds Max, then lit, textured and rendered. Higgsfield is used alongside them for AI generated images and video, so a project can move from still renders to motion in the same style.",
              ],
            },
          ],
          steps: {
            title: "How a project runs",
            items: [
              "Brief: your plans, drawings, references and the style you have in mind.",
              "Model: the space or product built in 3D from your drawings.",
              "Render and generate: images and video in your chosen style, with review rounds.",
              "Deliver: final files sized for print, web and social.",
            ],
          },
        }}
      />
    </>
  );
}
