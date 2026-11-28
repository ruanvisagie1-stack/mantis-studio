import type { ReactNode } from "react";
import type { Answer } from "@/lib/answers";
import { Reveal } from "@/components/reveal";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { ReachMap } from "@/components/services/reach-map";
import { MeetIcon } from "@/components/services/meet-icon";

// One chapter of a service page (owner's pick C, 2026-11-28): the prose
// broken into pieces a reader can scan. The heading is a small numbered
// label on phones; from lg the sticky chapter marker (chapter-index.tsx)
// shows it, so it is kept for screen readers only. The first sentence is a
// large lead that brightens word by word as it scrolls in, the rest plain
// body text. List items are hairline rows and tags one dotted line (owner's
// pick C, 2026-11-28: fewer boxes). The copy itself is unchanged, only split
// and laid out.

const BODY = "max-w-3xl font-sans text-lg leading-relaxed text-foreground/70";

function afterLine(text: string, icon?: Answer["afterIcon"], className = "font-sans text-sm text-foreground/70") {
  return (
    <p key={text} className={`${className} ${icon ? "flex items-center gap-3" : ""}`}>
      {icon === "google-meet" && <MeetIcon className="size-6 shrink-0 text-foreground" />}
      {text}
    </p>
  );
}
const STAGGER_S = 0.07;
const HAIRLINE = "border-[rgba(30,30,30,0.18)]";

/** An anchor id from a chapter title, shared with the chapter index. */
export function chapterId(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The first sentence, then the rest of the paragraph. */
function splitLead(text: string): [string, string] {
  const match = text.match(/^([^]+?[.!?])\s+([^]+)$/);
  return match ? [match[1], match[2]] : [text, ""];
}

function ChapterShell({ id, number, title, children }: { id: string; number: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-32 flex-col gap-6">
      <h2 className="flex items-baseline gap-3 font-sans text-base font-medium text-foreground/60 lg:sr-only">
        <span className="font-mono text-xs tracking-[0.15em] text-brand-ink">{String(number).padStart(2, "0")}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ServiceChapter({ answer, number }: { answer: Answer; number: number }) {
  const [opening, ...paragraphs] = answer.paragraphs;
  const [lead, rest] = opening ? splitLead(opening) : ["", ""];
  return (
    <ChapterShell id={chapterId(answer.title)} number={number} title={answer.title}>
      {lead && (
        <ScrollRevealText
          as="p"
          text={lead}
          granularity="word"
          scramble={false}
          className="max-w-3xl font-display text-2xl leading-[1.2] tracking-[-0.03em] text-foreground sm:text-[32px]"
        />
      )}
      {[rest, ...paragraphs].filter(Boolean).map((paragraph) => (
        <p key={paragraph} className={BODY}>
          {paragraph}
        </p>
      ))}
      {answer.items && answer.visual === "reach-map" && (
        <div className="hidden py-4 sm:block">
          {/* The closing line moves under the map's rows (owner, 2026-11-28). */}
          <ReachMap items={answer.items} note={answer.after?.map((p) => afterLine(p, answer.afterIcon))} />
        </div>
      )}
      {answer.items && (
        <ul className={`border-t ${HAIRLINE} ${answer.visual ? "sm:hidden" : ""}`}>
          {answer.items.map((item, i) => (
            <li key={item.label}>
              <Reveal
                delay={i * STAGGER_S}
                y={12}
                className={`grid gap-1 border-b ${HAIRLINE} py-4 font-sans text-base leading-snug sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:gap-8`}
              >
                <strong className="font-medium text-foreground">{item.label}</strong>
                {/* The detail was written to follow the label inline
                    (", designed…" / ": remotely…"), so its joining
                    punctuation goes now that it has its own column. */}
                <span className="text-foreground/70 first-letter:uppercase">{item.text.replace(/^[:,]\s*/, "")}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
      {answer.after?.map((paragraph) => (
        <div key={paragraph} className={answer.visual === "reach-map" ? "sm:hidden" : undefined}>
          {afterLine(paragraph, answer.afterIcon, BODY)}
        </div>
      ))}
      {answer.tags && (
        <Reveal y={8} className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
          <span className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-foreground/60">{answer.tags.label}</span>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-sans text-lg text-foreground">
            {answer.tags.items.map((tag, i) => (
              <li key={tag} className="flex items-baseline gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-brand">
                    ·
                  </span>
                )}
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </ChapterShell>
  );
}

/** "How a project runs" as numbered rows: each step's "Label: text" split
 *  into a title and its detail. */
export function ServiceSteps({ title, items, number }: { title: string; items: string[]; number: number }) {
  return (
    <ChapterShell id={chapterId(title)} number={number} title={title}>
      <ol className="flex flex-col">
        {items.map((item, i) => {
          const cut = item.indexOf(": ");
          const label = cut > 0 ? item.slice(0, cut) : "";
          const text = cut > 0 ? item.slice(cut + 2) : item;
          return (
            <li key={item}>
              <Reveal
                delay={i * STAGGER_S}
                y={16}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-y-1 border-t border-[rgba(30,30,30,0.18)] py-6 sm:grid-cols-[4rem_12rem_minmax(0,1fr)]"
              >
                <span className="font-mono text-xs tracking-[0.15em] text-brand-ink sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
                {label && (
                  <span className="font-display text-2xl leading-tight tracking-[-0.03em] text-foreground">{label}</span>
                )}
                <p className={`col-start-2 font-sans text-base first-letter:uppercase leading-relaxed text-foreground/70 sm:col-start-auto sm:pt-1 ${label ? "" : "sm:col-span-2"}`}>
                  {text}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </ChapterShell>
  );
}
