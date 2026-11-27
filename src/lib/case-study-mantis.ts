import type { CaseStudy, Shot } from "./case-studies";

// The studio's own site as a case study (added 2026-11-27 so the Mantis
// Studio card has a page of its own). Kept apart from case-studies.ts to
// keep that file under the size limit. Screens are 1440-wide captures of
// the live site; copy is a draft from the project's own records
// (docs/PRODUCT.md, TASK.md) for the owner to review.

const DIR = "/services/product-and-ux-design/work/mantis-studio";
const page = (name: string, alt: string): Shot => ({ src: `${DIR}/${name}.webp`, alt, width: 1440, height: 713 });
/** The hero band only: the rest of a page capture is the next section's blank start. */
const hero = (name: string, alt: string): Shot => ({ src: `${DIR}/${name}-hero.webp`, alt, width: 1440, height: 536 });

export const MANTIS_STUDY: CaseStudy = {
  slug: "mantis-studio",
  name: "Mantis Studio",
  title: "Designing and building my own studio site.",
  category: "Website",
  blurb: "My own studio site: brand, art direction, design and a hand-coded Next.js build, by one person.",
  facts: [
    { label: "Type", value: "Website · Brand · Development" },
    { label: "Scope", value: "14 pages · Motion · Custom build" },
    { label: "Client", value: "Mantis Studio (own studio)" },
    { label: "Timeline", value: "Aug – Sep 2026" },
    { label: "Role", value: "Designer and developer" },
    { label: "Stack", value: "Next.js · Tailwind · GSAP · Lenis" },
  ],
  goal: "Give the studio a home that shows the work and proves the craft: a site that is a portfolio piece in its own right.",
  challenge:
    "One person doing brand, art direction, copy, design and code, for a services list that runs from web and UX design to 3D and quality work.",
  outcome:
    "A 14-page site built from scratch in Next.js, with its own visual system, motion, and a case study for every UX project.",
  cover: page("home", "The Mantis Studio home page: “Not everything that evolves is human.” over a film of green cell cultures."),
  sections: [
    {
      kind: "figure",
      kicker: "Pages",
      title: "One visual system, a different world on every page.",
      text: "Each page opens on its own art-directed hero, then settles into the same type, spacing and single green accent.",
      shots: [
        hero("services", "The Services page: a light wall reading Mantis Studio Services beside a mantis."),
        hero("web-design", "The Web Design page: a billboard reading Turning sketches into websites."),
        hero("about", "The Who We Are page: a lit cube with the mantis studio logo."),
      ],
    },
    {
      kind: "steps",
      kicker: "Process",
      title: "From moodboard to code, one set of hands.",
      items: [
        { label: "Direction", text: "A FigJam moodboard set the tone: editorial type, quiet colour and one green accent." },
        { label: "Brand", text: "Four rounds of logo exploration ended in the mantis head mark and the stacked wordmark." },
        {
          label: "Motion",
          text: "Smooth scrolling, scroll reveals and a cable that runs through every page, coded by hand with GSAP and Lenis.",
        },
        { label: "Build", text: "Next.js and Tailwind, with the case study template every UX project in this portfolio now uses." },
      ],
    },
    {
      kind: "outcome",
      title: "Outcome.",
      text: "A studio site that is its own proof of work: designed, art-directed and coded by one person.",
      stats: [
        { value: "14", label: "Pages" },
        { value: "5", label: "Service pages" },
        { value: "1", label: "Designer and developer" },
      ],
      delivered: [
        "Brand mark and wordmark",
        "An art-directed hero for every page",
        "Motion system: scroll reveals and the cable",
        "Five service pages",
        "Case study template for UX work",
        "Next.js build with sitemap and metadata",
      ],
      reflection: [
        "Being my own client meant every decision was mine, which made writing the rules down matter more, not less.",
        "Next I want to measure it: real visitor data on which pages lead to an enquiry.",
      ],
    },
  ],
};
