import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/work/case-study-page";
import { CASE_STUDIES, caseStudyHref, getCaseStudy } from "@/lib/case-studies";

// One static page per case study in lib/case-studies.ts; any other slug 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/product-and-ux-design/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: `${study.name}: ${study.title.replace(/\.$/, "")} | Mantis Studio`,
    description: `${study.goal} ${study.outcome}`,
    alternates: { canonical: caseStudyHref(study.slug) },
  };
}

export default async function CaseStudyRoute({ params }: PageProps<"/services/product-and-ux-design/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
