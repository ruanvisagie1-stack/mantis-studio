# Refactoring UI audit — whole site (2026-11-29)

Measured in the dev build (localhost:3020) at 1440×900 and 375×812, on every route:
home, about, privacy, the five service pages and the five case studies. An in-page
script read every visible text node's computed size, weight, leading and colour, with the
colour of the layer behind it read back from the pixels. Each flag was then checked by
hand. False positives are dropped: the About toolkit screens are drawn at 3× and scaled
down, and the 15px tag chips are single lines.

Severity: **High** means it fails WCAG AA or breaks a core rule of the book. **Medium** is
visible inconsistency. **Low** is polish.

## 1. Colour and contrast (book: "Accessible doesn't have to mean ugly", "Don't use grey text on coloured backgrounds")

| # | Sev | Page | Element | Measured | Fix |
|---|---|---|---|---|---|
| 1.1 | ~~High~~ OK | Home | Hero h1 and subline, white over the video (`components/home/hero.tsx`) | The video under the h1 averages luminance 164/255 and peaks at 244. That gives about 2.5:1 on average and about 1.1:1 on the brightest frames. There is no scrim. | Put a bottom-left gradient scrim (near-black at 0→45%) under the copy. Or darken the video with a `brightness(.7)` filter. Aim for 4.5:1 on the brightest frame. **Re-checked 2026-11-29: the existing gradient (`from-black/80`) was missed. Worst frame with it: h1 5.3:1, subline 6.5:1. Passes, no change.** |
| 1.2 | High | All 5 service pages | Intro second paragraph `INTRO_REST`, `text-black-700` (`service-detail.tsx:37`) | 4.36:1 at 16–18px; AA needs 4.5 | Raise `--black-700` to a 72–75% mix, or use `text-foreground` with the lighter size alone carrying the hierarchy |
| 1.3 | High | Home | How We Work step numbers 01–04, `text-foreground/50` (`how-we-work.tsx:348`) | 2.77:1 at 14px | Use a solid grey of the same lightness at ≥4.5:1 (about the `black-700` value once 1.2 is fixed) |
| 1.4 | High | Home | How We Work inactive titles, `lg:text-foreground/25` (`how-we-work.tsx:355`) | 1.59:1 (the large-text minimum is 3:1) | Inactive state at /45 or a solid grey of about 3.2:1. Let weight and size carry the active state. |
| 1.5 | Medium | AI | Agent-flow inactive nodes and chips, `text-foreground/35` on `bg-background/70` (`agent-flow.tsx`) | 2.09:1 at rest | At rest /55 (≈3.5:1). The dimming is a state, but the resting view is the one most visitors read. |
| 1.6 | Medium | Site-wide | Alpha text on coloured surfaces: `/70` `/75` `/80` on sand, moss, box and dark panels. Home 8, Web 10, Product 12, 3D 6, AI 4, About 4. Main sources: `service-chapter.tsx:206` "Step 0x", `case-sections.tsx` `BODY`/`LABEL`, `case-study-page.tsx`, `values-list.tsx:82`, `about/page.tsx:104`, `scope-track.tsx:86`, `answer-block.tsx` | Alpha lets the background show through, so the grey drifts toward each surface's hue and reads washed out (book's rule) | Define 2 solid secondary tokens, `--text-muted` on light and `--text-muted-inverse` on dark, each mixed for its surface. Then replace the `/70`–`/80` text utilities. One sweep across about 25 lines. |
| 1.7 | Low | 3D | Category count "15" in the filter | 3.98:1 at 14px | Same muted token as 1.6 |

**Fixed 2026-11-29:** 1.5, 1.6 and 1.7 (all see-through text swapped for solid tokens hue-matched to each surface; re-run shows 0 on every page), 1.2 (`--black-700` raised to 80%, 5:1 on Sand), 1.3 (black-700, 5:1), 1.4 (new `--black-500`, 3.3:1).

## 2. Typography (book: "Establish a type scale", "Line-height is proportional", "Keep your line length in check")

| # | Sev | Page | Element | Measured | Fix |
|---|---|---|---|---|---|
| 2.1 | Medium | Site-wide | Off-scale sizes: 15px (nav `nav-styles.ts:9`, `STACK_BODY`, chips), 17px (footer rows, mobile), 28/32px (stack box titles `stack-box.tsx:181`, service cards) | The scale is 12/14/16/18/20/24/30/36/48… | 15→16 (or 14 for the nav), 17→16/18, 28/32→30 |
| 2.2 | Low | Home (mobile) | Display h1 44/56px; home section heads 74.9/96/121px (clamps) | Off-scale, but these are fluid display sizes | Fine to keep. Optionally pin the mobile h1 to 48. |
| 2.3 | Medium | Home | Hero subline `leading-snug` (1.38) at 16–20px over 2+ lines (`hero.tsx:78`) | The book: small text wants taller leading | `leading-[1.5]` |
| 2.4 | Low | Home, all case studies | 20px lead paragraphs at `leading-snug` 1.38 (`how-we-work-preview.tsx:23`, case-study title `case-study-page.tsx:65`) | Readable, but tighter than body text | `leading-[1.45]` |
| 2.5 | Low | AI | Agent-flow step copy, 14px at 1.38 (`agent-flow.tsx:104`) | Small text at tight leading | `leading-normal` (1.5) |
| — | ✓ | All | Line length | No paragraph over 75 ch/line found | — |
| — | ✓ | All | Weights and caps | No weights under 400 and no untracked small caps | — |

**Fixed 2026-11-29:** 2.1 (all off-scale sizes moved, except the nav's 15/13px, kept as the copied Saapro nav), 2.3–2.5 (leading 1.45–1.5). 2.2 kept: fluid display sizes.

## 3. Spacing and layout (book: "Avoid ambiguous spacing", "Start with too much white space")

| # | Sev | Page | Element | Measured | Fix |
|---|---|---|---|---|---|
| 3.1 | Medium | Quality (and any `wide` StackBox) | "What this covers": the 96px shape sits in the title row, so the list starts about 70px below the title. That is more space within the group than the gap around it. | Ambiguous spacing | For `wide` boxes, let the shape span rows (absolute top-right) so the copy starts 20px under the title, like the narrow boxes |
| 3.2 | Medium | Home, About (mobile) | Touch targets under 44px: services list links 191×20 and 222×20, "Read the full story →" 126×20, About values buttons 30px tall | Too small to tap reliably | `py-3 -my-3` (or `min-h-11`) on those links and buttons |
| — | ✓ | Mobile | No horizontal overflow on any page checked | — | — |

**Fixed 2026-11-29:** 3.1 (the wide box's shape sits out of the grid; copy starts 21px under the title). 3.2 was a false positive: those links already have .tap-target, a 44px hit area.

## 4. Depth and finishing (book: "Use fewer borders", "Everything has an intended size")

| # | Sev | Page | Element | Measured | Fix |
|---|---|---|---|---|---|
| 4.1 | Low | Site-wide | 7 corner radii in use: 2, 6, 8, 10, 11.2, 12, 20px | The book: pick a small set and keep to it | Use 3 radii: 6 (chips and inputs), 12 (buttons and nav), 20 (cards and boxes). `rounded-[10px]` nav dropdowns → 12; `rounded-lg`/`rounded-md` → 6 or 12; the 11.2px radius (a scaled 14px) → 12. |
| 4.2 | Low | Product, AI, case studies | 1–3 distinct shadow recipes per page (`work-grid.tsx:125`, nav drops, stack boxes) | Fine in number, but each is one-off | Define 2 elevation tokens (small, large) and reuse them |

**Fixed 2026-11-29:** 4.1 (corners on 6/12/20) and 4.2 (three shadow tokens: raise, float, stack). Every audit item is now fixed or closed.

## Fix order

1. Contrast 1.1–1.4: four edits, all high severity.
2. Muted text tokens (1.6, 1.7): one sweep.
3. Type scale and leading (2.1, 2.3–2.5).
4. Wide stack box spacing (3.1) and touch targets (3.2).
5. Radii and shadow tokens (4.1, 4.2).
