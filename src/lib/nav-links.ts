/** The lead service page, linked from the bar, its Services dropdown, the
 *  site menu and the footer. */
export const WEB_DESIGN_HREF = "/services/web-design-and-development";

export type ServicePage = { href: string; label: string };

/** The other service pages, in the Services dropdown's order (owner's
 *  names, 2026-11-27). Also listed in the sitemap. */
export const CORE_SERVICE_PAGES: ServicePage[] = [
  { href: "/services/product-and-ux-design", label: "UX Design & Product Design" },
  { href: "/services/ai-agents-and-automation", label: "AI Agents & Automation" },
  { href: "/services/3d-ai-visuals-and-renders", label: "3D, AI Visuals & Renders" },
];

export const EXTRA_SERVICE_PAGES: ServicePage[] = [
  { href: "/services/quality-and-delivery", label: "Quality & Delivery" },
];

/** Every service page but the lead one, for the site menu and the Web
 *  Design page's "Other services" boxes (owner's names and order,
 *  2026-11-29). `detail` is a one-line summary of each page. */
export const OTHER_SERVICE_PAGES: (ServicePage & { detail: string })[] = [
  { ...CORE_SERVICE_PAGES[0], detail: "Platforms, dashboards and apps, from user flows to a component system." },
  { ...CORE_SERVICE_PAGES[1], detail: "Chat assistants, WhatsApp bots, and booking and quote automation." },
  { ...CORE_SERVICE_PAGES[2], detail: "Interior, architectural and product renders, and AI images and video." },
  { ...EXTRA_SERVICE_PAGES[0], detail: "ISO 9001 systems, audits, QC inspections and project delivery." },
];

/** Every service page with its summary, the core one first: the "Other
 *  services" boxes at the end of each service page show all but the page
 *  you are on (owner, 2026-11-29). */
export const ALL_SERVICE_PAGES: (ServicePage & { detail: string })[] = [
  { href: WEB_DESIGN_HREF, label: "Web Design & Development", detail: "Marketing sites and web interfaces, designed and built by one person." },
  ...OTHER_SERVICE_PAGES,
];
