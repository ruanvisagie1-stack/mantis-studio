export const studio = {
  name: "MANTIS.STUDIO",
  location: "Johannesburg, South Africa",
  email: "ruan.visagie1@gmail.com",
  phone: "+27 82 300 7854",
  phoneHref: "+27823007854",
  social: {
    linkedin: "https://www.linkedin.com/in/ruan-visagie-607045a3/",
    instagram: "https://www.instagram.com/mantis.studio.designs/",
  },
};

export const positioningTags = [
  "Problem-Solver",
  "Agentic-Experiences",
  "System-Thinker",
];

// Self-rated skills from Ruan's own portfolio deck — present as a self-assessment,
// not a verified/third-party metric.
export const skills = [
  { label: "Responsive Design", value: 92 },
  { label: "Project Management", value: 90 },
  { label: "Wireframing", value: 89 },
  { label: "Prototyping", value: 88 },
  { label: "Testing", value: 88 },
  { label: "UI Design", value: 86 },
  { label: "Design Systems", value: 82 },
  { label: "UX Research", value: 79 },
  { label: "Visual Identity", value: 78 },
  { label: "HTML & CSS", value: 73 },
  { label: "AI Specialist", value: 72 },
];

export const tools = ["Figma", "Framer", "Claude Code"];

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
    description: "End-to-end design for digital products, from flows to component systems.",
  },
  {
    title: "UI/UX Design",
    description: "Research-backed interface design focused on clarity and usability.",
  },
  {
    title: "3D Renders",
    description: "Dimensional visuals for products, brands, and interface storytelling.",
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
      "Every project starts with an audit, not an opinion — goals, constraints, and who the work actually has to convince, established before a single pixel moves.",
  },
  {
    title: "Design",
    description:
      "Structure first, then surface: flows and hierarchy get settled before visual polish, so the direction holds up once real content and edge cases arrive.",
  },
  {
    title: "Build",
    description:
      "Shipped in working slices, not one long reveal — each pass gets checked against the brief the same way a weld gets checked against spec.",
  },
  {
    title: "Support",
    description:
      "Live doesn't mean done. QA, fixes, and small iterations continue after launch for as long as the project needs someone watching it.",
  },
];

export type CustomizedCard = {
  title: string;
  description: string;
  closingStatement: string;
};

export const customizedCard: CustomizedCard = {
  title: "Customized",
  description: "Mix and match — pick only the services your project actually needs.",
  closingStatement:
    "There's no fixed package here. Every engagement is scoped around what the project needs — one service or all five, run in whatever order gets it shipped.",
};

export const secondaryServices: Service[] = [
  { title: "Project Management", description: "Running the process end to end, on schedule." },
  { title: "QA/QC Services", description: "Test plans and process documentation for delivery teams." },
  {
    title: "Client Audits",
    description: "ISO 9001 and ISO 3834 audits, brought over from a decade on the fabrication floor.",
  },
];
