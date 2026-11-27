import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CASE_STUDIES, caseStudyHref } from "@/lib/case-studies";

// /sitemap.xml: every public page. Add new routes here when they ship.
const PAGES: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/web-design-and-development", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/product-and-ux-design", priority: 0.8, changeFrequency: "monthly" },
  ...CASE_STUDIES.map((study) => ({ path: caseStudyHref(study.slug), priority: 0.7, changeFrequency: "monthly" as const })),
  { path: "/services/ai-agents-and-automation", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/3d-ai-visuals-and-renders", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/quality-and-delivery", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
