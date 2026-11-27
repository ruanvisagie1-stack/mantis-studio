import type { Answer } from "@/lib/answers";

/** One plain question-and-answer block (lib/answers.ts): the heading is the
 *  question a customer asks, the answer starts in its first sentence. */
export function AnswerBlock({ answer, dark = false }: { answer: Answer; dark?: boolean }) {
  const heading = dark ? "text-background" : "text-foreground";
  // Sized to the Home page's section text (owner, 2026-11-27).
  const body = `font-sans text-lg leading-relaxed sm:text-xl ${dark ? "text-background/70" : "text-foreground/70"}`;
  return (
    <div className="flex flex-col gap-4">
      <h2 className={`font-display font-medium text-2xl tracking-[-0.01em] sm:text-3xl ${heading}`}>{answer.title}</h2>
      {answer.paragraphs.map((paragraph) => (
        <p key={paragraph} className={body}>
          {paragraph}
        </p>
      ))}
      {answer.items && (
        <ul className={`flex list-disc flex-col gap-3 pl-6 ${body}`}>
          {answer.items.map((item) => (
            <li key={item.label}>
              <strong className={`font-medium ${heading}`}>{item.label}</strong>
              {item.text}
            </li>
          ))}
        </ul>
      )}
      {answer.after?.map((paragraph) => (
        <p key={paragraph} className={body}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
