import type { CaseSection, Shot } from "@/lib/case-studies";

// The scrolling right-hand column of a case study (case-study-page.tsx):
// one renderer per section kind in lib/case-studies.ts.

const LABEL = "font-mono text-xs uppercase tracking-[0.2em]";
const BODY = "font-sans text-sm leading-relaxed text-foreground/70 sm:text-base";
/** Screens sit on white cards with a hairline and a soft lift. */
export const FRAME =
  "overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-20px_rgba(0,0,0,0.18)]";

const pad = (n: number) => String(n).padStart(2, "0");

export function ShotImage({ shot, className = "" }: { shot: Shot; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full ${className}`}
    />
  );
}

function Header({ index, kicker, title, text }: { index: number; kicker: string; title: string; text?: string }) {
  return (
    <header className="flex max-w-2xl flex-col gap-4">
      <p className={`${LABEL} flex items-center gap-2 text-foreground/70`}>
        <span aria-hidden className="size-1.5 bg-brand" />
        {pad(index)} · {kicker}
      </p>
      <h2 className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {text && <p className={BODY}>{text}</p>}
    </header>
  );
}

function Figure({ section }: { section: Extract<CaseSection, { kind: "figure" }> }) {
  const { shots, strip } = section;
  if (strip) {
    return (
      // Phone strips are too wide to read at phone width: they scroll sideways.
      <div className="-mr-gutter overflow-x-auto pr-gutter sm:mr-0 sm:pr-0">
        <ShotImage shot={shots[0]} className="min-w-[52rem] rounded-2xl sm:min-w-0" />
      </div>
    );
  }
  const grid = shots.length > 1;
  // Screens of one shape line up on their own; only mixed shapes need the shared crop.
  const sameShape = shots.every((s) => s.width * shots[0].height === shots[0].width * s.height);
  return (
    <div className={grid ? "grid gap-x-4 gap-y-8 sm:grid-cols-2" : ""}>
      {shots.map((shot, i) => {
        // An odd last screen takes the full row, so no tile is left ragged.
        const wide = grid && shots.length % 2 === 1 && i === shots.length - 1;
        // Screens in a grid share one crop so their tops line up.
        const cropped = grid && !shot.bare && !sameShape;
        return (
          <figure key={shot.src} className={`flex flex-col gap-3 ${wide ? "sm:col-span-2" : ""}`}>
            <div className={shot.bare ? "" : FRAME}>
              <ShotImage
                shot={shot}
                className={cropped ? `object-cover object-top ${wide ? "aspect-[16/9]" : "aspect-[16/10]"}` : ""}
              />
            </div>
            {shot.caption && <figcaption className="font-sans text-sm text-foreground/70">{shot.caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}

function Compare({ section }: { section: Extract<CaseSection, { kind: "compare" }> }) {
  const [beforeLabel, afterLabel] = section.labels;
  return (
    <div className="flex flex-col gap-3">
      <div aria-hidden className={`${LABEL} hidden grid-cols-2 gap-3 text-foreground/70 sm:grid`}>
        <span className="px-5">{beforeLabel}</span>
        <span className="px-5">{afterLabel}</span>
      </div>
      <ul className="flex flex-col gap-3">
        {section.rows.map((row) => (
          <li key={row.before} className="flex flex-col gap-2">
            {row.stage && <p className={`${LABEL} px-1 text-foreground/80`}>{row.stage}</p>}
            <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
              <p className={`rounded-xl bg-foreground/[0.05] px-5 py-4 ${BODY}`}>
                <span className={`${LABEL} mb-1 block text-[0.7rem] text-foreground/70 sm:hidden`}>{beforeLabel}</span>
                {row.before}
              </p>
              <p className="relative rounded-xl bg-white px-5 py-4 font-sans text-sm leading-relaxed text-foreground ring-1 ring-brand/40 sm:text-base">
                <span className={`${LABEL} mb-1 block text-[0.7rem] text-brand-ink sm:hidden`}>{afterLabel}</span>
                {row.after}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Spotlight({ section }: { section: Extract<CaseSection, { kind: "spotlight" }> }) {
  return (
    <div className="flex flex-col gap-10">
      <div className="relative">
        <ShotImage shot={section.shot} />
        {/* Numbered markers on the screen, keyed to the notes below. */}
        {section.notes.map((note, i) => (
          <span
            key={note.title}
            aria-hidden
            className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand font-mono text-[0.7rem] text-black ring-4 ring-white/80 sm:size-8 sm:text-xs"
            style={{ left: `${note.x}%`, top: `${note.y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {section.notes.map((note, i) => (
          <li key={note.title} className="flex gap-4">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-xs text-foreground">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-foreground">{note.title}</h3>
              <p className={BODY}>{note.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Steps({ section }: { section: Extract<CaseSection, { kind: "steps" }> }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {section.items.map((item, i) => {
        // Numbered-only items ("01") need no second label.
        const named = !/^\d+$/.test(item.label);
        return (
          <li key={item.label + item.text} className="flex flex-col gap-3 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
            <span className={`${LABEL} text-foreground/70`}>
              {pad(i + 1)}
              {named && <span className="text-foreground"> · {item.label}</span>}
            </span>
            <p className={named ? BODY : "font-display text-lg leading-snug tracking-[-0.01em] text-foreground"}>
              {item.text}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function Outcome({ section }: { section: Extract<CaseSection, { kind: "outcome" }> }) {
  return (
    <div className="flex flex-col gap-12 rounded-3xl bg-black p-8 text-background sm:p-12">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className={`${LABEL} flex items-center gap-2 text-background/55`}>
          <span aria-hidden className="size-1.5 bg-brand" />
          {section.title.replace(/\.$/, "")}
        </p>
        <h2 className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] sm:text-4xl">{section.text}</h2>
      </div>
      <dl className="grid grid-cols-3 gap-4 border-y border-background/15 py-8">
        {section.stats.map((stat) => (
          // justify-end puts the value at the top in a reversed column, so values line up when a label wraps.
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className={`${LABEL} text-[0.7rem] leading-snug text-background/70 sm:text-xs`}>{stat.label}</dt>
            <dd className="font-display text-3xl tracking-[-0.03em] text-brand sm:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-10 sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h3 className={`${LABEL} text-background/55`}>Delivered</h3>
          <ul className="flex flex-col gap-2 font-sans text-sm text-background/85 sm:text-base">
            {section.delivered.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-[0.6em] size-1 shrink-0 bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className={`${LABEL} text-background/55`}>Reflection</h3>
          {section.reflection.map((paragraph, i) => (
            <p
              key={paragraph}
              className={
                i === 0
                  ? "font-display text-xl leading-snug tracking-[-0.01em]"
                  : "font-sans text-sm leading-relaxed text-background/70 sm:text-base"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CaseSectionBlock({ section, index }: { section: CaseSection; index: number }) {
  if (section.kind === "outcome") {
    return (
      <section aria-label="Outcome">
        <Outcome section={section} />
      </section>
    );
  }
  return (
    <section className="flex flex-col gap-10">
      <Header index={index} kicker={section.kicker} title={section.title} text={section.text} />
      {section.kind === "figure" && <Figure section={section} />}
      {section.kind === "compare" && <Compare section={section} />}
      {section.kind === "spotlight" && <Spotlight section={section} />}
      {section.kind === "steps" && <Steps section={section} />}
    </section>
  );
}
