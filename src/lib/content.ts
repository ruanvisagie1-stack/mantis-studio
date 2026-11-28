export const studio = {
  name: "Mantis Studio",
  location: "Johannesburg, South Africa",
  email: "info@mantisstudio.co.za",
  phone: "+27 82 300 7854",
  phoneHref: "+27823007854",
  social: {
    linkedin: "https://www.linkedin.com/company/145242391",
    instagram: "https://www.instagram.com/mantis_studio_design/",
    /** Google Business Profile "write a review" link (owner, 2026-11-27). */
    googleReview: "https://g.page/r/CbG9OUXrN5jJECE/review",
  },
  /** Affiliate / referral links (tracked by their URL parameters, so
   *  noreferrer is safe). */
  affiliate: {
    higgsfield: "https://higgsfield.ai?fpr=ruan-9dc901",
    contra:
      "https://contra.com/ruan_visagie_5x0ndylr?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=ruan_visagie_5x0ndylr",
  },
};

export type Portfolio = { href: string; label: string; detail: string };

/** The two portfolio PDFs (public/portfolio/), short first. They open in
 *  a new tab to read, not download (nav dropdown, menu, footer, About). */
export const PORTFOLIOS: Portfolio[] = [
  {
    href: "/portfolio/ruan-visagie-portfolio-selected-work.pdf",
    label: "Selected work",
    detail: "17 pages, ~5 min read",
  },
  {
    href: "/portfolio/ruan-visagie-portfolio-full.pdf",
    label: "Full portfolio",
    detail: "40 pages, all five case studies",
  },
];

/** WhatsApp chat link with a pre-filled enquiry (contact icons, nav menu). */
export const whatsappHref = `https://wa.me/${studio.phoneHref.replace("+", "")}?text=${encodeURIComponent(
  "Hi, I’d like to enquire about your services.",
)}`;

// Role nouns (what the person is), each backed by a service or credential
// on the site, rather than a mix of roles and service names.
export const positioningTags = [
  "Problem Solver",
  "Systems Thinker",
  "Creative Developer",
  "Agentic Experience Designer",
  "3D Visualizer",
  "Quality Auditor",
];

export type Tool = {
  name: string;
  /** One-colour SVG mark in public/brand/tools/ (Simple Icons). Tools
   *  without one show a typographic monogram instead. */
  icon?: string;
  /** Monogram shown when there is no icon. */
  monogram?: string;
};

export type ToolGroup = { label: string; tools: Tool[] };

// Ordered by discipline (user's list, 2026-09-27; Webflow replaced 3ds
// Max, and 3ds Max came back 2026-11-28 with the owner's mark). Webflow and Higgsfield marks were cut out of the user's app-icon
// renders (image-src/toolkit/logos/) as one-colour alpha PNGs, so they
// print in the same ink as the Simple Icons SVGs.
export const toolGroups: ToolGroup[] = [
  {
    label: "Design & 3D",
    tools: [
      { name: "Figma", icon: "/brand/tools/figma.png" },
      { name: "Affinity", icon: "/brand/tools/affinity.png" },
      { name: "Blender", icon: "/brand/tools/blender.svg" },
      { name: "3ds Max", icon: "/brand/tools/3dsmax.png" },
    ],
  },
  {
    label: "Build",
    tools: [
      { name: "Framer", icon: "/brand/tools/framer.svg" },
      { name: "Webflow", icon: "/brand/tools/webflow.png" },
      { name: "Next.js", icon: "/brand/tools/nextdotjs.svg" },
      { name: "Tailwind", icon: "/brand/tools/tailwindcss.svg" },
    ],
  },
  {
    label: "Code & AI",
    tools: [
      { name: "GSAP", icon: "/brand/tools/gsap.svg" },
      { name: "Claude", icon: "/brand/tools/claude.svg" },
      { name: "Higgsfield", icon: "/brand/tools/higgsfield.png" },
      // Nano Banana Pro, short so it fits one line; mark from the owner (2026-11-28).
      { name: "Nano Banana", icon: "/brand/tools/nano-banana.png" },
    ],
  },
];

export type WorkflowStep = { stage: string; line: string; tools: string[] };

// How the tools chain together: a zoomed-in view of the studio process
// (processSteps below), with every tool placed at the stage it serves.
// Step 05 ties to the QA/QC background and the Quality Auditor role.
export const workflowSteps: WorkflowStep[] = [
  { stage: "Brief & research", line: "Audit the goals, map the problem.", tools: ["Claude", "Figma"] },
  { stage: "Design", line: "Structure first, then surface.", tools: ["Figma", "Affinity"] },
  { stage: "Visualise", line: "3D, renders and motion.", tools: ["Blender", "3ds Max", "Higgsfield"] },
  {
    stage: "Build",
    line: "Prototype to production.",
    tools: ["Framer", "Webflow", "Next.js", "GSAP", "Claude Code"],
  },
  { stage: "Check & ship", line: "Nothing ships until it holds up.", tools: ["QA", "Audit"] },
];

export type Service = {
  title: string;
  description: string;
};

export const primaryServices: Service[] = [
  {
    title: "Web Design",
    description: "Visual direction and interface design for marketing and product sites.",
  },
  {
    title: "Web Development",
    description: "Building the sites and interfaces designed, from prototype to production.",
  },
  {
    title: "Product Design",
    description: "End to end design for digital products, from flows to component systems.",
  },
  {
    title: "UI/UX Design",
    description: "Research based interface design focused on clarity and usability.",
  },
  {
    title: "AI Agents & Automation",
    description: "Chat assistants, WhatsApp bots, booking and quote automation, and internal tools built around your procedures.",
  },
  {
    title: "3D & AI Visuals & Renders",
    description: "Interior, architectural and product renders, plus AI generated images and video.",
  },
];

export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Align",
    description:
      "Every project starts with an audit, not an opinion: goals, constraints, and who the work actually has to convince, established before a single pixel moves.",
  },
  {
    title: "Design",
    description:
      "Structure first, then surface: flows and hierarchy get settled before visual polish, so the direction holds up once real content and edge cases arrive.",
  },
  {
    title: "Build",
    description:
      "Shipped in working slices, not one long reveal. Each pass is checked against the brief before it’s called finished, not after.",
  },
  {
    title: "Support",
    description:
      "Live doesn’t mean done. QA, fixes, and small iterations continue after launch for as long as the project needs someone watching it.",
  },
];

export type CustomizedCard = {
  title: string;
  description: string;
  closingStatement: string;
};

export const customizedCard: CustomizedCard = {
  title: "Customized",
  description: "Mix and match: pick only the services your project actually needs.",
  closingStatement:
    "Every engagement is scoped around what the project needs: one service or all six, run in whatever order gets it shipped.",
};

export const secondaryServices: Service[] = [
  { title: "Project Management", description: "Running the process end to end, on schedule." },
  { title: "QA/QC Services", description: "Test plans and process documentation for delivery teams." },
  {
    title: "Client Audits",
    description: "ISO 9001 and ISO 3834 audits, brought over from 14 years on the fabrication floor.",
  },
];
