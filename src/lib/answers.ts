// Plain answers to the questions customers ask Google before hiring
// (search-work/changes.json C1 to C5, approved by the owner 2026-11-27).
// Shared by the Services page, the home page and the two service pages,
// so a price or a timeline only ever changes in one place.

/** A bold label and the text after it; `text` carries its own leading
 *  punctuation (": from R5,000", ", designed for…"). */
export type AnswerItem = { label: string; text: string };

/** Paragraphs, then an optional bullet list, then optional closing paragraphs. */
export type Answer = {
  title: string;
  paragraphs: string[];
  items?: AnswerItem[];
  after?: string[];
  /** Optional chips summarising the answer (service pages only, 2026-11-28). */
  tags?: { label: string; items: string[] };
  /** Optional drawing that shows the items from sm up (service pages,
   *  2026-11-28); phones keep the plain list. */
  visual?: "reach-map";
  /** Optional icon before the closing paragraphs (owner, 2026-11-28). */
  afterIcon?: "google-meet";
};

export const whoWeWorkWith =
  "small businesses that need their first proper website, businesses ready for a redesign, startups, agencies that need design and build work done under their name, and engineering and manufacturing companies";

const pricingIntro =
  "Every project starts with a free consultation and a fixed quote, so you know the cost before any work begins.";

const pricingItems: AnswerItem[] = [
  { label: "Starter website, 3 to 4 pages", text: ": from R5,000" },
  { label: "Custom website, 5 to 8 pages", text: ": R15,000 to R20,000" },
];

const hourlyRate =
  "Work beyond the agreed scope is billed at an hourly rate, which depends on the size of the project and the type of website. The rate is available on request.";

const timing = "A basic small business website takes 3 to 5 days, depending on what it needs. A custom build takes 1 to 2 weeks.";

const slowdowns =
  "What slows a project down most is waiting on feedback and content: images, logos and the written copy for the site. So when a project starts, I ask for everything up front: domain access, logos, photos and a written brief of what the site needs to say, and I keep an open line with the client throughout.";

export const costAnswer: Answer = {
  title: "How much does a website cost?",
  paragraphs: [pricingIntro],
  items: pricingItems,
  after: [hourlyRate],
};

export const includesAnswer: Answer = {
  title: "What a custom website includes",
  paragraphs: [],
  items: [
    { label: "Custom imagery and video", text: ", designed and produced for your brand" },
    { label: "Motion design and animation", text: " that guide the eye through each page" },
    { label: "Scroll effects", text: " that reveal content as visitors move down the site" },
    { label: "Interactive elements", text: " that respond to every hover, tap and click" },
  ],
  after: [
    "Each feature is planned around your content and your visitors, so the motion supports the message rather than distracting from it.",
  ],
};

export const timeAnswer: Answer = { title: "How long does a website take?", paragraphs: [timing, slowdowns] };

/** "Where we work", one version for the Services page and every service
 *  page: a one-line answer, then how each region works (owner's rewrite
 *  request, 2026-11-27). */
export const whereAnswer: Answer = {
  title: "Where we work",
  paragraphs: ["Mantis Studio is based in Johannesburg and works with clients across South Africa and abroad."],
  items: [
    { label: "Johannesburg and Gauteng", text: ": in person or remotely, whichever suits the project." },
    { label: "Cape Town and the Western Cape", text: ": remotely, with in-person meetings when we are in Cape Town." },
    { label: "The rest of South Africa", text: ": remotely." },
    { label: "The UK, Europe and the United States", text: ": remotely." },
  ],
  visual: "reach-map",
  after: ["Remote projects run on Google Meet calls."],
  afterIcon: "google-meet",
};

export const whoAnswer: Answer = { title: "Who we work with", paragraphs: [`Mostly ${whoWeWorkWith}.`] };

/** The service pages use the same "Where we work" as the Services page. */
export const whereSection: Answer = whereAnswer;

/** Pricing without the website price list, for the non-website services. */
export const quoteSection: Answer = { title: "How pricing works", paragraphs: [pricingIntro], after: [hourlyRate] };

/** The sections the web design page shares with the answers above. */
export const sharedServiceSections: Answer[] = [
  {
    title: "Who it is for",
    paragraphs: [`We work with ${whoWeWorkWith}.`],
    tags: {
      label: "Who we work with",
      items: ["Small businesses", "Redesigns", "Startups", "Agencies", "Engineering and manufacturing"],
    },
  },
  whereSection,
  { ...costAnswer, title: "How pricing works" },
  includesAnswer,
  { title: "How long it takes", paragraphs: [`${timing} ${slowdowns}`] },
];
