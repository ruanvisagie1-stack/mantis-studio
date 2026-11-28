import type { Answer } from "@/lib/answers";

/** One FAQ entry: the question as people ask it, and the answer block shown on the page. */
export type FaqEntry = { question: string; answer: Answer };

/** The same words the AnswerBlock renders, as plain text. */
function answerText({ paragraphs, items = [], after = [] }: Answer): string {
  const lines = items.map(({ label, text }) => `${label}${text}`);
  return [...paragraphs, ...lines, ...after].join(" ");
}

/** FAQPage JSON-LD for answers already visible on the page (Google requires
 *  that), ready for a <script type="application/ld+json">. */
export function faqJsonLd(entries: FaqEntry[]): string {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answerText(answer) },
    })),
  };
  return JSON.stringify(faq).replace(/</g, "\\u003c");
}
