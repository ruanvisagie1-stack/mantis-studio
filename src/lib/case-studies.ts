// The Product & UX case studies, one page each at
// /services/product-and-ux-design/<slug>. Copy and visuals come from the
// owner's UI/UX portfolio in Figma (M-series deck, 2026-11-27); screens were
// exported from it into public/services/product-and-ux-design/work/<slug>/.

import { MANTIS_STUDY } from "./case-study-mantis";

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** The export already carries its own card and corners: no frame. */
  bare?: boolean;
};

export type CaseSection =
  | {
      kind: "figure";
      kicker: string;
      title: string;
      text?: string;
      shots: Shot[];
      /** A wide strip of phone screens: scrolls sideways on phones. */
      strip?: boolean;
    }
  | {
      kind: "compare";
      kicker: string;
      title: string;
      text?: string;
      labels: [string, string];
      rows: { stage?: string; before: string; after: string }[];
    }
  | {
      kind: "spotlight";
      kicker: string;
      title: string;
      text: string;
      shot: Shot;
      /** Marker positions are % of the shot. */
      notes: { title: string; text: string; x: number; y: number }[];
    }
  | {
      kind: "steps";
      kicker: string;
      title: string;
      text?: string;
      items: { label: string; text: string }[];
    }
  | {
      kind: "outcome";
      title: string;
      text: string;
      stats: { value: string; label: string }[];
      delivered: string[];
      reflection: string[];
    };

export type CaseStudy = {
  slug: string;
  name: string;
  /** The page's one-line brief, its h1 subtitle. */
  title: string;
  /** Card label and blurb on the Product & UX page: a plain overview, no
   *  figures (owner, 2026-11-28; the numbers live in the case study). */
  category: string;
  blurb: string;
  facts: { label: string; value: string }[];
  goal: string;
  challenge: string;
  outcome: string;
  /** Shown beside the visuals when they are not the shipped UI. */
  note?: string;
  cover: Shot;
  sections: CaseSection[];
};

const shot = (slug: string, name: string, width: number, height: number, alt: string, caption?: string): Shot => ({
  src: `/services/product-and-ux-design/work/${slug}/${name}.webp`,
  alt,
  width,
  height,
  caption,
});

/** Client marks (white on transparent, public/clients/), keyed by the
 *  "Client" fact; shown on a dark chip in the case study header. */
export const CLIENT_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "Studio Mos": { src: "/clients/studio-mos.png", width: 124, height: 124 },
  "Malkoppi Creative Development": { src: "/clients/malkoppi.png", width: 193, height: 60 },
  "Mantis Studio (own studio)": { src: "/brand/mantis-studio-white.svg", width: 2378, height: 3521 },
};

const TEAM = { label: "Team", value: "Product designers, PM, developers" };

const testing = (users: string, result: string): CaseSection => ({
  kind: "steps",
  kicker: "Testing",
  title: "Tested, shared, redesigned.",
  text: `${users} users worked through the hi-fi prototype. Every difficulty they hit fed straight back into the screens.`,
  items: [
    { label: "Test", text: `${users} users worked through the hi-fi designs.` },
    {
      label: "Share",
      text: "Every difficulty users hit was communicated to the PM, developers and the product design team.",
    },
    { label: "Redesign", text: "The screens people struggled with were rebuilt around what they needed to finish the task." },
    { label: "Result", text: result },
  ],
});

const CRM = "crm-platform";
const CULT = "cult-fitness";
const HR = "clarityhr";
const INV = "recurring-invoices";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: CRM,
    name: "CRM Platform",
    title: "Rebuilding a SaaS dashboard from the ground up.",
    category: "SaaS",
    blurb: "A cluttered SaaS dashboard redesigned around clear navigation, so people can sign up, review data and find what they need.",
    facts: [
      { label: "Type", value: "SaaS · Web app · Full redesign" },
      { label: "Scope", value: "9 flows · Sidebar-first navigation" },
      { label: "Client", value: "Studio Mos" },
      { label: "Timeline", value: "Sep – Dec 2025" },
      { label: "Role", value: "UI/UX designer, freelance" },
      TEAM,
    ],
    goal: "Make the dashboard usable again. Employees struggled to sign up, review data or find what they needed.",
    challenge:
      "Too many functions and no visual hierarchy: confusing sign-up, hard-to-read tables, buried actions and no consistent visual language.",
    outcome:
      "A redesigned web app: clear dashboards, restructured sign-up, user management, roles and permissions, reports, and a full component system.",
    cover: { ...shot(CRM, "hero", 1163, 693, "The CRM Platform invite and sign-up screen on a laptop."), bare: true },
    sections: [
      {
        kind: "figure",
        kicker: "Process",
        title: "Structure first, then surface.",
        text: "From a cluttered, navigation-heavy dashboard to a flat, task-first system: audit, structure, flows, then hi-fi design.",
        shots: [
          { ...shot(CRM, "ia-before", 1568, 1063, "Before: seven nested steps from Home to Permissions to change one user's permissions."), bare: true },
          { ...shot(CRM, "ia-after", 1568, 1063, "After: User management in the sidebar opens Roles and permissions in two clicks."), bare: true },
        ],
      },
      {
        kind: "compare",
        kicker: "Before and after",
        title: "Cluttered and navigation-heavy, then clear and systematic.",
        labels: ["The original system", "The redesigned system"],
        rows: [
          { before: "No visual hierarchy: everything competes for attention", after: "A dashboard built around real workflows and tasks" },
          { before: "7+ clicks on average to finish a core task", after: "Sidebar navigation: a flat hierarchy, 2 clicks to any feature" },
          { before: "Unrelated features mixed into the same views", after: "Single-purpose views, no context switching" },
          { before: "No empty states, error patterns or loading feedback", after: "Empty, error and loading states in every flow" },
        ],
      },
      {
        kind: "figure",
        kicker: "Flows",
        title: "Every flow mapped, every state designed.",
        text: "Each screen was annotated with its UX rationale before build.",
        shots: [
          shot(CRM, "dashboard", 1440, 1185, "The CRM dashboard.", "KPI cards, monthly onboarding progress and a status table: one view answers “who is behind, and why?”"),
          shot(CRM, "users-empty", 1568, 980, "The empty user list with an Invite First Employee button.", "Every list has a designed empty state with one clear next action. Nothing is ever a blank screen."),
        ],
      },
      {
        kind: "spotlight",
        kicker: "Spotlight",
        title: "User management, up close.",
        text: "The screen admins use most, rebuilt so every core task takes two clicks.",
        shot: shot(CRM, "spotlight", 1563, 975, "The User Management screen: sidebar, search and filters, and a table of employees with status chips and row actions."),
        notes: [
          { title: "Sidebar-first navigation", text: "Every section is one click from anywhere: the core of the 7 → 2 clicks result.", x: 16.8, y: 17.4 },
          { title: "Find before you scroll", text: "Search and filters sit above the table, scoped to the list you’re in.", x: 40.8, y: 18.7 },
          { title: "Status you can scan", text: "Status chips carry text labels, so meaning never relies on colour alone.", x: 58.7, y: 28.1 },
          { title: "Actions where the data is", text: "View, edit and delete live on each row instead of in separate admin screens.", x: 78.6, y: 28.1 },
        ],
      },
      {
        kind: "figure",
        kicker: "Screens",
        title: "Every screen has one job.",
        text: "Login, then the dashboard, users and reports: welcome and account creation, editing a user, and assigning and tracking training.",
        shots: [
          shot(CRM, "login", 1440, 900, "The CRM sign-in screen."),
          shot(CRM, "training", 1568, 1151, "An employee's training view with modules grouped by status."),
          shot(CRM, "reports", 1440, 900, "Reports and analytics with KPI cards and charts."),
        ],
      },
      {
        kind: "outcome",
        title: "Outcome.",
        text: "Fewer errors and fewer points of interaction, with every core task down to two clicks.",
        stats: [
          { value: "~60%", label: "Navigation depth reduced" },
          { value: "7 → 2", label: "Clicks per core task" },
          { value: "100%", label: "Error and empty state coverage" },
        ],
        delivered: [
          "9 user flows, end to end",
          "Sidebar-first dashboard system",
          "Simplified sign-up and onboarding",
          "Data tables, reports and analytics",
          "Empty and error states",
          "Full component library",
        ],
        reflection: [
          "Cutting core tasks from 7 clicks to 2 came from removing structure, not adding shortcuts.",
          "Designing every empty and error state up front meant engineering never had to guess, and that’s now how I start every product.",
        ],
      },
    ],
  },
  {
    slug: CULT,
    name: "CULT Fitness",
    title: "A fitness app designed for the moment of use.",
    category: "iOS app",
    blurb: "A fitness app for Malkoppi that brings workouts, progress, nutrition and profile into one focused experience, built for quick glances mid-workout.",
    facts: [
      { label: "Type", value: "iOS app · UI/UX design · Design system" },
      { label: "Scope", value: "14 hi-fi screens · 6 core flows" },
      { label: "Client", value: "Malkoppi Creative Development" },
      { label: "Timeline", value: "Jan – Mar 2026" },
      { label: "Role", value: "UI/UX designer, contract" },
      TEAM,
    ],
    goal: "Bring workouts, progress, nutrition and profile into one clean, focused experience that works mid-session.",
    challenge:
      "Existing apps are cluttered and bury the features people use most, right when they’re sweating and need information fast.",
    outcome:
      "A dark-mode design system and 14 hi-fi screens across 6 core flows, iterated from 7 wireframes through a documented discovery process.",
    cover: { ...shot(CULT, "hero-screens", 1652, 1497, "Three CULT Fitness screens: Workout Complete in front, with Home and Your Streak behind."), bare: true },
    sections: [
      {
        kind: "steps",
        kicker: "Process",
        title: "Designed for the moment of use.",
        text: "Research, wireframes and a design system, iterated into 14 production-quality screens.",
        items: [
          {
            label: "Research",
            text: "Three competitor apps audited for navigation depth, workout logging friction, progress visibility and onboarding drop-off: where each one makes you stop mid-workout.",
          },
          { label: "Wireframes", text: "Seven lo-fi wireframes, signed off before any visual design." },
          { label: "Design system", text: "Dark mode, built for quick glances mid-workout: Inter, a custom icon set and a component library." },
          { label: "Hi-fi screens", text: "14 hi-fi screens across 6 core flows." },
        ],
      },
      {
        kind: "figure",
        kicker: "Wireframes",
        title: "From wireframe.",
        text: "Seven lo-fi screens, from log in to home, signed off before hi-fi.",
        strip: true,
        shots: [shot(CULT, "wireframes", 1568, 546, "Seven grey lo-fi wireframes: log in, welcome, goal, weight, body metrics, workouts and home.")],
      },
      {
        kind: "figure",
        kicker: "Onboarding",
        title: "To design.",
        text: "Onboarding in the dark CULT system: sign in, welcome, goal, Apple Health and height.",
        strip: true,
        shots: [shot(CULT, "onboarding", 1568, 546, "Five dark hi-fi onboarding screens with lime buttons.")],
      },
      {
        kind: "figure",
        kicker: "Core app",
        title: "Built for the workout.",
        text: "The core loop: pick a workout, track it live, finish strong and keep the streak going.",
        strip: true,
        shots: [shot(CULT, "core", 1568, 546, "Six dark hi-fi screens: home, workouts, live session, workout complete, profile and streak.")],
      },
      testing("Ten", "A faster onboarding flow and fewer interaction points, so users make fewer errors mid-workout."),
      {
        kind: "figure",
        kicker: "Design system",
        title: "Design system.",
        text: "Lime for action and violet for achievements on a near-black base. Inter for the interface, Menlo for live data.",
        shots: [
          {
            ...shot(CULT, "system", 1568, 581, "Colour tokens, type scale and components: buttons, inputs, action tiles, live timer and streak calendar."),
            bare: true,
          },
        ],
      },
      {
        kind: "outcome",
        title: "Outcome.",
        text: "A faster onboarding flow and fewer interaction points, so users make fewer errors mid-workout.",
        stats: [
          { value: "14", label: "Hi-fi screens" },
          { value: "6", label: "Core flows" },
          { value: "10", label: "Users tested" },
        ],
        delivered: [
          "7 lo-fi wireframes",
          "14 production-quality hi-fi screens",
          "Onboarding: goal, weight, body metrics",
          "Workout tracking and active sessions",
          "Progress and streak views",
          "Dark-mode design system",
          "User testing with 10 users, screens redesigned",
        ],
        reflection: [
          "Designing for someone mid-set changed every decision: bigger targets, fewer words, one primary action per screen.",
          "Testing with 10 users showed where they struggled, and rebuilding those screens around their needs is what made the app work in the moment it’s used.",
        ],
      },
    ],
  },
  {
    slug: HR,
    name: "ClarityHR",
    title: "Redesigning the employee onboarding experience.",
    category: "Web app",
    blurb: "An onboarding platform that guides new hires from offer to full productivity, replacing scattered emails and spreadsheets with one clear journey.",
    facts: [
      { label: "Type", value: "HR · Web app · UI/UX design" },
      { label: "Scope", value: "16 flows · 8 hi-fi screens" },
      { label: "Client", value: "Studio Mos" },
      { label: "Timeline", value: "Apr – Sep 2025" },
      { label: "Role", value: "UI/UX designer, freelance" },
      TEAM,
    ],
    goal: "Fix a broken onboarding process. New hires were overwhelmed, unclear on their role and disengaged before their first week was done.",
    challenge:
      "No structured journey. Profile setup, team intros, training and tool access lived in disconnected emails and spreadsheets.",
    outcome:
      "A full onboarding platform: 16 user flows from authentication to a unified dashboard, lo-fi wireframes and 8 hi-fi screens.",
    cover: { ...shot(HR, "hero", 844, 783, "The ClarityHR dashboard on a desktop monitor."), bare: true },
    sections: [
      {
        kind: "steps",
        kicker: "Research",
        title: "Research & insights.",
        text: "A competitive audit of five HRM platforms found too many tabs on day one, long paths to a first login and no guided journey. How might we give every new employee a clear, structured journey, from offer acceptance to a confident first 30 days? Six friction points from discovery shaped all 16 flows.",
        items: [
          { label: "01", text: "No guided journey existed" },
          { label: "02", text: "Role documentation was manual" },
          { label: "03", text: "Team introductions were absent" },
          { label: "04", text: "Learning paths lived elsewhere" },
          { label: "05", text: "Zero progress indicators" },
          { label: "06", text: "Day-one anxiety was universal" },
        ],
      },
      {
        kind: "compare",
        kicker: "Journey",
        title: "Understood before it was designed.",
        text: "Discovery, architecture, wireframes, then hi-fi: from a scattered process to a structured 30-day journey.",
        labels: ["Before", "After"],
        rows: [
          { stage: "Day 0 · Offer accepted", before: "Welcome pack arrives as scattered emails and spreadsheets.", after: "Welcome screen with a personal onboarding checklist." },
          { stage: "Day 1 · First login", before: "No guided setup: profile and access are requested by email.", after: "Profile setup, then tools and system access in one flow." },
          { stage: "Week 1 · Meet the team", before: "Team introductions are left to chance.", after: "Meet your team: cards by department, one click to connect." },
          { stage: "Weeks 2–3 · Learn the role", before: "Role docs and training live in other tools, with no path.", after: "Role & responsibilities plus a 5-module learning path." },
          { stage: "Day 30 · Fully onboarded", before: "Nobody can see progress or what’s left.", after: "Dashboard confirms onboarding is complete." },
        ],
      },
      {
        kind: "figure",
        kicker: "Screens",
        title: "From first login to fully onboarded.",
        shots: [
          shot(HR, "welcome", 1568, 980, "The welcome screen with a four-step onboarding checklist and progress card."),
          shot(HR, "team", 1568, 980, "Meet your team: colleague cards filtered by department."),
          shot(HR, "learning", 1568, 980, "Your learning path: five modules with progress and due date."),
        ],
      },
      {
        kind: "spotlight",
        kicker: "Spotlight",
        title: "Day 30, up close.",
        text: "The final screen of the onboarding journey: where a new hire lands once everything is done.",
        shot: shot(HR, "spotlight", 1599, 1022, "The ClarityHR dashboard after onboarding: a completion banner, four KPI cards, an empty pipeline and the sidebar."),
        notes: [
          { title: "Journey closes with a next step", text: "A completion banner confirms day 30 and links to a full summary, so nobody is left guessing.", x: 77, y: 12.1 },
          { title: "Status at a glance", text: "Four KPI cards answer the first-week questions: pipeline, quota, activity and accounts.", x: 20, y: 19.8 },
          { title: "Empty, not broken", text: "No deals yet? The table explains why and offers one clear action: import from Salesforce.", x: 39.5, y: 60 },
          { title: "Progress stays reachable", text: "Onboarding and the learning path stay in the sidebar after day 30, with completion shown.", x: 17.2, y: 48 },
        ],
      },
      testing("25–30", "Faster onboarding, with fewer errors and fewer points of interaction for new hires."),
      {
        kind: "outcome",
        title: "Outcome.",
        text: "Faster onboarding for new hires, with fewer errors and fewer steps to get set up.",
        stats: [
          { value: "16", label: "User flows" },
          { value: "25–30", label: "Users tested" },
          { value: "6", label: "Friction points addressed" },
        ],
        delivered: [
          "16 user flows, end to end",
          "Lo-fi wireframe library",
          "8 hi-fi screens, splash to dashboard",
          "Reusable component system",
          "Annotated developer handoff",
          "User testing with 25–30 users, screens redesigned",
        ],
        reflection: [
          "Mapping the first 30 days showed the problem wasn’t missing features but missing order.",
          "Testing with 25–30 users showed where people got stuck, and redesigning those screens around what they needed taught me real user empathy.",
        ],
      },
    ],
  },
  {
    slug: INV,
    name: "Recurring Invoices",
    title: "Recurring invoices for an SME accounting platform.",
    category: "SaaS feature",
    blurb: "Recurring invoices for an SME accounting platform: repeat invoices sent automatically, with full control over what goes out, to whom and when.",
    facts: [
      { label: "Type", value: "SaaS feature · UX design · Accounting" },
      { label: "Scope", value: "Make recurring · Schedules · Alerts" },
      { label: "Client", value: "Studio Mos" },
      { label: "Timeline", value: "Mar – Jul 2026" },
      { label: "Role", value: "UX designer, freelance" },
      TEAM,
    ],
    goal: "Let small businesses automate repeat invoices without losing control of what gets sent, to whom, and when.",
    challenge:
      "Automation can quietly send the wrong invoice. The feature had to extend the existing invoice creator and still handle rejections, bounces and edits safely.",
    outcome:
      "A “Make recurring” flow, a schedule management view and pre-send notifications, plus failure states for Peppol rejections and email bounces.",
    note: "Concept recreation · not the shipped UI",
    cover: shot(INV, "make", 1568, 980, "An invoice draft with the Make recurring panel and its Set up schedule button."),
    sections: [
      {
        kind: "figure",
        kicker: "Flows",
        title: "Automation that stays in your control.",
        text: "New surfaces inside an existing invoicing product, designed around never sending the wrong invoice: make recurring, schedules, pre-send alerts and safe edits.",
        strip: true,
        shots: [
          shot(INV, "flow", 1568, 534, "State flow: draft, make recurring, scheduled, pre-send alert, sent, then delivered, or rejected, paused and fixed."),
        ],
      },
      {
        kind: "compare",
        kicker: "Failure states",
        title: "Designing for what breaks.",
        text: "Four ways recurring invoicing can go wrong, and the screen that handles each one.",
        labels: ["What can go wrong", "How the design responds"],
        rows: [
          { before: "A Peppol e-invoice is rejected", after: "Status in the title, a plain-language cause, ranked fixes and a timestamped delivery log." },
          { before: "An invoice email bounces", after: "The schedule pauses for that customer only, with one clear path to fix and resend." },
          { before: "An edit changes invoices already sent", after: "Edits apply forward only. Sent invoices are never rewritten, and the user sees which runs change." },
          { before: "Automation sends without anyone noticing", after: "A pre-send alert two days before every run, with time to pause, edit or skip." },
        ],
      },
      {
        kind: "spotlight",
        kicker: "Spotlight",
        title: "When delivery fails, up close.",
        text: "How a Peppol rejection is explained and resolved.",
        shot: shot(INV, "spotlight", 1599, 1022, "A failed invoice: a red rejection banner, three ranked fixes and a delivery log."),
        notes: [
          { title: "Status in the title", text: "The invoice says what went wrong before you read anything else.", x: 45, y: 11 },
          { title: "Plain-language cause", text: "The banner names the problem and what was paused, without leading with error codes.", x: 90, y: 21 },
          { title: "Ranked fixes", text: "Three ways forward, the recommended one first, each with its own action.", x: 20.6, y: 35.8 },
          { title: "A full delivery log", text: "Every step from send to rejection is timestamped, so support never has to guess.", x: 83, y: 32.7 },
        ],
      },
      {
        kind: "figure",
        kicker: "Screens",
        title: "From one invoice to a safe schedule.",
        shots: [
          shot(INV, "list", 1568, 980, "The recurring invoices list with status chips for active, rejected, bounced and paused schedules."),
          shot(INV, "schedule", 1568, 980, "A schedule's detail: the invoice timeline and its schedule settings."),
        ],
      },
      {
        kind: "outcome",
        title: "Outcome.",
        text: "Automation people can trust: every send is visible before it happens, and every failure has a way back.",
        stats: [
          { value: "4", label: "Surfaces designed" },
          { value: "8", label: "Key screens" },
          { value: "3", label: "Failure states" },
        ],
        delivered: [
          "4 surfaces: make recurring, schedules, alerts, safe edits",
          "8 key screens inside the existing invoice creator",
          "3 failure states: Peppol rejection, bounce, edit",
        ],
        reflection: [
          "Automation only works if people trust it, so the failure states mattered more than the happy path.",
          "Starting from “what could go wrong” shaped the whole flow, and next time I’d bring real support tickets into discovery from day one.",
        ],
      },
    ],
  },
  MANTIS_STUDY,
];

export const caseStudyHref = (slug: string) => `/services/product-and-ux-design/${slug}`;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
