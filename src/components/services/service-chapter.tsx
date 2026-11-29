import { ScrambleInText } from "@/components/scramble-in-text";
import type { ReactNode } from "react";
import type { Answer } from "@/lib/answers";
import { Reveal } from "@/components/reveal";
import { ReachMap } from "@/components/services/reach-map";
import { MeetIcon } from "@/components/services/meet-icon";
import { StackBox } from "@/components/services/stack-box";

// One chapter of a service page (owner's pick C, 2026-11-28): the prose
// broken into pieces a reader can scan. The heading is a small numbered
// label on phones; from lg the sticky chapter marker (chapter-index.tsx)
// shows it, so it is kept for screen readers only. The first sentence is a
// large static lead, the rest plain body text: the word-by-word scroll
// reveal is kept for the page's main heading only (owner, 2026-11-29).
// Chapters are set apart by space alone (owner removed the hairline, 2026-11-29). List items are hairline rows and tags one dotted line (owner's
// pick C, 2026-11-28: fewer boxes). The copy itself is unchanged, only split
// and laid out.

// max-w-2xl: about 75 characters a line at 18px, the readable measure.
const BODY = "max-w-2xl font-sans text-lg leading-relaxed text-black-700";
/** Inside a stacked box (stack-box.tsx), measured off saapro.ae's boxes
 *  (owner, 2026-11-29): every line the same 16px regular at full ink,
 *  1.3 leading, no lead sentence set larger, no dimmed grey. */
const STACK_BODY = "max-w-xl font-sans text-base font-normal leading-[1.5] text-foreground";
const STACK_LEAD = STACK_BODY;

function afterLine(text: string, icon?: Answer["afterIcon"], className = "font-sans text-base text-black-700") {
  return (
    <p key={text} className={`${className} ${icon ? "flex items-center gap-3" : ""}`}>
      {icon === "google-meet" && <MeetIcon className="size-6 shrink-0 text-foreground" />}
      {text}
    </p>
  );
}
const STAGGER_S = 0.07;
/** Past this many rows a list gets a wide box, so each row stays on one line
 *  and the box stays short enough to stack (Quality page, 2026-11-29). */
const LONG_LIST = 4;
const HAIRLINE = "border-[rgba(30,30,30,0.18)]";

/** Rand prices underlined, so they stand out in a row (owner, 2026-11-29). */
const PRICE = /(R[\d,]+(?: to R[\d,]+)?)/;
function markPrices(text: string): ReactNode {
  return text.split(PRICE).map((part, i) =>
    i % 2 ? (
      <span key={i} className="underline decoration-1 underline-offset-4">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** An anchor id from a chapter title, shared with the chapter index. */
export function chapterId(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The first sentence, then the rest of the paragraph. */
function splitLead(text: string): [string, string] {
  const match = text.match(/^([^]+?[.!?])\s+([^]+)$/);
  return match ? [match[1], match[2]] : [text, ""];
}

/** Set on a page whose chapters stack as boxes (stack-box.tsx). */
/** `shapeStart`: the first shape of the page's boxes (Quality uses its own set). */
export type StackOptions = { total: number; shapeStart?: number };

type ShellProps = { id: string; number: number; title: string; stack?: StackOptions; wide?: boolean; children: ReactNode };

function ChapterShell({ id, number, title, stack, wide, children }: ShellProps) {
  if (stack) {
    // The anchor and the chapter marker's trigger sit on a plain span in
    // the flow: a stuck box reports where it is stuck, not where it sits.
    // -mb-5 cancels the column's gap for it.
    return (
      <>
        <span id={id} aria-hidden className="-mb-5 block h-0 scroll-mt-32" />
        <StackBox index={number - 1} total={stack.total} title={<ScrambleInText text={title} />} wide={wide} shape={(stack.shapeStart ?? 0) + number - 1}>
          {children}
        </StackBox>
      </>
    );
  }
  return (
    <section id={id} className="flex scroll-mt-32 flex-col gap-6">
      {/* Full ink and 18px: at 16px and 60% it read weaker than the body under it (2026-11-29). */}
      <h2 className="flex items-baseline gap-3 font-sans text-lg font-medium text-foreground lg:sr-only">
        <span className="font-mono text-xs tracking-[0.15em] text-brand-ink">{String(number).padStart(2, "0")}</span>
        <ScrambleInText text={title} />
      </h2>
      {children}
    </section>
  );
}

export function ServiceChapter({ answer, number, stack }: { answer: Answer; number: number; stack?: StackOptions }) {
  const [opening, ...paragraphs] = answer.paragraphs;
  const [lead, rest] = opening ? splitLead(opening) : ["", ""];
  const body = stack ? STACK_BODY : BODY;
  const muted = stack ? "text-foreground" : "text-black-700";
  return (
    <ChapterShell id={chapterId(answer.title)} number={number} title={answer.title} stack={stack} wide={answer.visual === "reach-map" || (answer.items?.length ?? 0) > LONG_LIST}>
      {/* Quieter than it was (owner, 2026-11-29: 8 big dark leads on the
          Web Design page read as bold text throughout): 20/22px at 85% ink,
          a step above the 18px body, so the chapter titles lead. */}
      {lead && (
        <p className={stack ? `${STACK_LEAD} ${answer.visual ? "lg:max-w-none" : ""}` : "max-w-2xl font-sans text-xl leading-[1.45] tracking-[-0.01em] text-pretty text-black-700 sm:text-[22px]"}>
          {lead}
        </p>
      )}
      {[rest, ...paragraphs].filter(Boolean).map((paragraph) => (
        <p key={paragraph} className={body}>
          {paragraph}
        </p>
      ))}
      {answer.items && answer.visual === "reach-map" && (
        <div className={`hidden sm:block ${stack ? "" : "py-4"}`}>
          {/* The closing line moves under the map's rows (owner, 2026-11-28). */}
          <ReachMap compact={Boolean(stack)} items={answer.items} note={answer.after?.map((p) => afterLine(p, answer.afterIcon, `font-sans text-base ${muted}`))} />
        </div>
      )}
      {answer.items && (
        <ul className={`${stack ? "" : `border-t ${HAIRLINE}`} ${answer.visual ? "sm:hidden" : ""}`}>
          {answer.items.map((item, i) => (
            <li key={item.label}>
              <Reveal
                delay={i * STAGGER_S}
                y={12}
                className={`grid gap-1 font-sans leading-snug ${stack ? "py-2 text-base leading-[1.45] sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-6" : `border-b ${HAIRLINE} py-4 text-base sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:gap-8`}`}
              >
                <strong className={`text-foreground ${stack ? "font-normal" : "font-medium"}`}>{item.label}</strong>
                {/* The detail was written to follow the label inline
                    (", designed…" / ": remotely…"), so its joining
                    punctuation goes now that it has its own column. */}
                <span className={`leading-relaxed first-letter:uppercase ${muted}`}>{markPrices(item.text.replace(/^[:,]\s*/, ""))}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
      {answer.after?.map((paragraph) => (
        <div key={paragraph} className={answer.visual === "reach-map" ? "sm:hidden" : undefined}>
          {afterLine(paragraph, answer.afterIcon, body)}
        </div>
      ))}
      {answer.tags &&
        (stack ? (
          // In a box: the label underlined and a step up, each tag its own
          // pill (owner, 2026-11-29: "better labelling").
          <div className="flex flex-col gap-3 pt-2">
            <span className="w-fit font-sans text-lg text-foreground underline decoration-1 underline-offset-4">{answer.tags.label}</span>
            <ul className="flex flex-wrap gap-2">
              {answer.tags.items.map((tag) => (
                <li key={tag} className="rounded-full bg-off-white px-3.5 py-1.5 font-sans text-sm leading-none text-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          // Label above the list, and each dot trails its tag, so a wrapped
          // line never starts with a stray dot (owner's review, 2026-11-29).
          <Reveal y={8} className="flex flex-col gap-3 pt-2">
            <span className="font-sans text-sm tracking-[-0.01em] text-black-700">{answer.tags.label}</span>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 font-sans text-lg text-foreground">
              {answer.tags.items.map((tag, i) => (
                <li key={tag} className="flex items-baseline gap-3">
                  {tag}
                  {i < answer.tags!.items.length - 1 && (
                    <span aria-hidden className="text-brand">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
    </ChapterShell>
  );
}

/** A step's "Label: text" split into its label and detail. */
function splitStep(item: string): [string, string] {
  const cut = item.indexOf(": ");
  return cut > 0 ? [item.slice(0, cut), item.slice(cut + 2)] : ["", item];
}

/** "How a project runs" as numbered rows: each step's "Label: text" split
 *  into a title and its detail. In a stacked box the steps run as one
 *  timeline instead (owner, 2026-11-29: the rows did not read as separate
 *  phases): a line across the box with a Moss dot per phase, each phase its
 *  own column under it. */
export function ServiceSteps({ title, items, number, stack }: { title: string; items: string[]; number: number; stack?: StackOptions }) {
  if (stack) {
    return (
      <ChapterShell id={chapterId(title)} number={number} title={title} stack={stack} wide>
        <ol className="grid gap-x-6 gap-y-8 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const [label, text] = splitStep(item);
            return (
              <li key={item} className="relative flex flex-col gap-2 border-t border-foreground/25 pt-5">
                <span aria-hidden className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-moss" />
                <span className="font-sans text-sm tracking-[-0.01em] text-black-700">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                {label && <span className="font-display text-2xl leading-tight tracking-[-0.03em] text-foreground">{label}</span>}
                <p className={`${STACK_BODY} first-letter:uppercase`}>{text}</p>
              </li>
            );
          })}
        </ol>
      </ChapterShell>
    );
  }
  return (
    <ChapterShell id={chapterId(title)} number={number} title={title}>
      <ol className="flex flex-col">
        {items.map((item, i) => {
          const [label, text] = splitStep(item);
          return (
            <li key={item}>
              <Reveal
                delay={i * STAGGER_S}
                y={16}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-y-1 border-t border-[rgba(30,30,30,0.18)] py-6 sm:grid-cols-[4rem_12rem_minmax(0,1fr)]"
              >
                <span className="font-mono text-xs tracking-[0.15em] text-brand-ink sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
                {label && <span className="font-display text-2xl leading-tight tracking-[-0.03em] text-foreground">{label}</span>}
                <p className={`col-start-2 font-sans text-base first-letter:uppercase leading-relaxed text-black-700 sm:col-start-auto sm:pt-1 ${label ? "" : "sm:col-span-2"}`}>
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
