# Text and spacing rules (Mantis Studio site)

Distilled from Refactoring UI and the 2026-11-29 audit (`docs/refactoring-ui-audit.md`).
Use these on every new page or section; the values are the ones already in the code.

## 1. Type: a fixed set of sizes

Only these sizes: **12 · 14 · 16 · 18 · 20 · 24 · 30 · 36 · 48 · 60 · 72** (Tailwind
`text-xs` … `text-7xl`). Fluid display headlines (the hero, statements, home section
heads) may use `clamp()` between scale steps. Exception kept on purpose: the nav's 15/13px
(the copied Saapro nav).

| Role | Size | Line height | Colour |
|---|---|---|---|
| Page statement / h1 | `text-[2rem]` → `sm:text-5xl` → clamp to 72 | 1.0–1.1 | foreground |
| Section title (h2) | 30 (`text-3xl`), box titles the same | 1.0–1.15 | foreground |
| Intro / lead paragraph | 18 phone, 20 from `sm` | 1.55 | foreground |
| Body copy | 16 | 1.5–1.7 (longer lines get more) | foreground or `black-700` |
| Secondary text, labels, meta | 14 | 1.5 | `black-700` (light) / `on-moss-700` (Moss) |
| Captions, fine print | 12–14 | 1.5 | `black-700` |

Rules:
- **Hierarchy comes from size or colour, not both at once.** Two paragraphs of the
  same block use **one** style (the service intros, 2026-11-29). If one part must be
  quieter, drop it one step in colour (`black-700`) and keep the size, or drop the size and
  keep the colour, never both.
- **Line height goes down as size goes up.** 1.5–1.7 for 14–18px, 1.45–1.55 for 20–24px,
  1.0–1.15 for 30px and up. Never `leading-snug` (1.375) on text under 24px.
- **Line length 45–75 characters.** Paragraphs carry a `max-w-[34rem]`–`[36rem]` at
  18–20px or `max-w-xl` / `max-w-[30ch]` at 16px, even when the column is wider.
- **No see-through text.** Never `text-foreground/70`, `text-white/60` and the like on a
  coloured surface: use the solid tokens `black-700`, `black-500` (large text only),
  `on-moss-700`, `on-moss-500`, `sprout-700`, `sprout-500`.
- **Contrast:** 4.5:1 for text under 24px, 3:1 for 24px and up. `black-500` is only for
  large text.

## 2. Spacing: more around a group than inside it

Spacing steps: **4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 96 · 128 · 160** (Tailwind 1–40).

| Between | Space |
|---|---|
| Label → its value, title → its paragraph | 8–20 |
| Paragraph → paragraph in one block | 24 (about one line and a bit) |
| Items in a list or card grid | 24–40 |
| Heading → the content it introduces | 24–48 |
| Statement → its intro | 64 phone, 96 desktop |
| Section → section | 96 phone (`py-24`), 128 (`sm:py-32`), 160 at the hero foot |

Rules:
- **A heading sits closer to what follows it than to what came before.** If the space
  above and below an element is equal, it is ambiguous which group it belongs to.
- **Start with too much space, then take it away.** Cramped is the common failure; a
  section that feels "a little loose" alone usually looks right in the page.
- **Wide content still gets narrow text.** Images and grids may run the full width; the
  paragraphs beside them keep their 45–75 character measure.

## 3. Layout: one grid for every section

Service pages share one grid from `lg`: `[1fr | 2.6fr | 9rem]` with a 40px gap and 32px
side padding (`stack-box.tsx`, `service-detail.tsx`).
- Column 1 holds small things: the box number, a label, the section kicker. The service
  intro has an "Overview" label here (14px, desktop only), on the intro's first line and
  at the same x as the box numbers below (176 at 1440px).
- Column 2 holds the reading text: intros, box copy, lists. Everything that is read
  starts on this line (x = 456 at 1440px), which is why the intro sits to the right of
  the headline: it lines up with every box below, it is not centred.
- Column 3 holds the 96px shape.
- On phones the grid collapses to one column on the page's left edge.
- Never centre paragraphs longer than two lines; centre only short headings or a lone CTA.

## 4. Surfaces

- Corners: **6px** (inputs, small controls, images), **12px** (buttons, tiles, panels,
  chips), **20px** (cards, boxes), `rounded-full` for pills.
- Shadows: `shadow-raise` (resting cards), `shadow-float` (panels over content),
  `shadow-stack` (sticky boxes' upward edge). No new one-off shadows.

## 5. Before shipping a section

- [ ] Every size is on the scale; every line height matches its size.
- [ ] Paragraphs are 45–75 characters per line.
- [ ] Space around each group is larger than the space inside it.
- [ ] Reading text starts on the grid's column 2 line (desktop) or the left edge (phone).
- [ ] No opacity on text colours; contrast passes.
- [ ] Corners and shadows come from the sets above.
