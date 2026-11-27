/** The lead service page, linked from the bar, its Services dropdown, the
 *  site menu and the footer. */
export const WEB_DESIGN_HREF = "/services/web-design-and-development";

export type ServicePage = { href: string; label: string };

/** The other service pages, in the Services dropdown's order (owner's
 *  names, 2026-11-27). Also listed in the sitemap. */
export const CORE_SERVICE_PAGES: ServicePage[] = [
  { href: "/services/product-and-ux-design", label: "Product & UX Design" },
  { href: "/services/ai-agents-and-automation", label: "AI Agents & Automation" },
  { href: "/services/3d-ai-visuals-and-renders", label: "3D & AI Visuals & Renders" },
];

export const EXTRA_SERVICE_PAGES: ServicePage[] = [
  { href: "/services/quality-and-delivery", label: "Quality & Delivery" },
];
