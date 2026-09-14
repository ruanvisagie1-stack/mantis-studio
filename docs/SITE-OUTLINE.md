# MANTIS.STUDIO — Site Outline

Reference doc for the build. Pairs with `PRODUCT.md` (product truth) and the FigJam moodboard (visual direction, not yet written to DESIGN.md).

## Sitemap

- `/` — Home
- `/work` — Work index (all case studies)
- `/work/clarity-hr`, `/work/crm-platform`, `/work/cult-fitness` — Case study pages (one repeatable template, driven by a Framer CMS collection)
- `/about` — About
- `/services` — Services
- Contact: a persistent footer CTA + email link, not a separate page, for v1

## Home (`/`)

1. **Preloader** — animated percentage counter (0→99 style), HUD/mono digits. Sets the "precision instrument" tone before the page even reveals.
2. **Nav** (fixed) — MANTIS.STUDIO wordmark · Work / Services / About links · live local time readout (Africa/Johannesburg) in JetBrains Mono, echoing the telemetry motif from the moodboard.
3. **Hero** — huge Instrument Serif statement (precision-obsessed positioning line, not yet drafted), mantis/scientific-archive visual treatment, scroll cue.
4. **Positioning intro** — 2–3 sentence teaser translating "QA/QC precision → design precision" into the brand's own voice. Full story lives on `/about`.
5. **Selected Work** — 3 project cards (ClarityHR, CRM Platform, Cult Fitness), each with Year / Role / Type metadata row, one-line outcome stat pulled from `PRODUCT.md`. Vertically-stacked-letter "View All Work →" link to `/work`.
6. **Services** — numbered list preview (01–05: Web Design, Web Development, Product Design, UI/UX Design, 3D Renders), then a visually distinct, smaller line connecting to Project Management / QA-QC / ISO 9001 & 3834 Audits as "also available." Links to `/services` for full detail.
7. **About teaser** — one strong pull-quote from the precision-origin story + portrait/visual, "Read the full story →" to `/about`.
8. **Contact / CTA** — bold closing statement, direct email + phone, no form for v1 (mailto is enough at this stage).
9. **Footer** — live clock + date, social links (LinkedIn / Behance if applicable — confirm), copyright, back-to-top.

## Work index (`/work`)

- Short header restating the "three projects, one system" framing (echoes his own deck's "Projects Overview" line).
- Full grid of case studies with the same metadata-rich cards as the homepage, no truncation.
- Room to add future projects without a redesign (CMS-driven).

## Case study template (repeatable, used by all 3 projects)

Modeled directly on the structure Ruan already uses in his own portfolio deck — reuse it, don't reinvent it:

1. **Meta header** — Project name, PROJECT 0X tag, Year, Client (or "Personal Project" — required honesty for Cult Fitness), Role, category tags. HUD-style row in JetBrains Mono.
2. **Overview** — Goal / Challenge / Outcome, 3-column snapshot (matches his existing slide structure exactly).
3. **Research & Insights** — competitive audit + key discoveries, where the project has it (ClarityHR, Cult Fitness both do).
4. **Process** — Discovery/Research → Architecture/Structure → Wireframes → Hi-Fi Design, numbered 4-step breakdown.
5. **Before / After or metrics block** — where real numbers exist (CRM Platform's -60% nav depth, 7→2 clicks, 100% coverage).
6. **Screens showcase** — hi-fi gallery, real screens from the Figma deck.
7. **Outcome** — deliverables list + stats block (flows/screens/deliverable-type counts, as in the source deck).
8. **Next project** — footer nav to the next case study, keeps people moving through the work instead of bouncing.

## About (`/about`)

- Full precision-origin narrative: Background (Eduardo Construction, Energy & Mining, ISO 9001/3834) → Foundation (fabrication floor to UX) → Transition (today, fluent in Figma/Framer/Claude Code).
- Skills & Expertise: bar list + radar chart, reusing his real self-rated figures from the deck (flag as self-assessment, not third-party verified).
- Tools & Process: Design / AI Workflow / Reference / Research tool columns, straight from his deck.
- Personal positioning tags: Problem-Solver / Agentic-Experiences / System-Thinker.

## Services (`/services`)

Two-tier, connected by narrative rather than split into disconnected tracks (per our earlier discussion):

1. **Design & Development** (numbered 01–05, primary): Web Design, Web Development, Product Design, UI/UX Design, 3D Renders.
2. **Also available** (numbered continuing, secondary but real): Project Management, QA/QC Services, Client Audits (ISO 9001 / ISO 3834). Short intro line here explicitly bridges to the About story so it doesn't read as bolted-on.
- Each service: one-line description, no pricing for v1 (confirm if Ruan wants rates listed).

## Build status (2026-09-08)

Home page built in Framer (project "MANTIS.Studio", connected via Framer MCP): Nav, Hero, Selected Work (3 cards), Services (numbered list + QA/QC bridge), About teaser, Contact CTA, Footer. Design system in place: 5 color styles (Background #050505, Surface #1F1F1F, Border #2F2F2F, Text Primary #FAFAFA, Text Secondary #B8B8B8 — strict monochrome per Ruan's instruction, no accent color used), 7 text styles (Display/Heading/Subheading/Body/Body Small/Meta/Card Title/Wordmark, Instrument Serif + Public Sans + JetBrains Mono). Built a `LiveClock` code component (real-time HH:MM:SS + optional date, Africa/Johannesburg) used in both Nav and Footer.

Calls made autonomously (per Ruan's "make the calls yourself"):
- Hero headline: "Design, held to spec." — ties the QA/audit language directly to design.
- Contact: mailto/tel links only for v1, no form.
- Accent color: none — strict black/white/gray monochrome, no Cult Fitness lime/violet.

**Resolved:** Footer LinkedIn now links to the real profile (https://www.linkedin.com/in/ruan-visagie-607045a3/); Behance link removed (2026-09-08).

**Still needs Ruan's input:**
- Case study card images are gray placeholder blocks — need real hi-fi screens exported from the Figma portfolio at production quality.
- Not yet built: `/work` index, the 3 case study pages, `/about`, `/services`.

## Build status (2026-09-09 update)

- Created stub `/work`, `/services`, `/about` pages (Nav + placeholder hero + Footer, cross-linked) — nav links are now real and clickable everywhere.
- Fixed a Framer default-link-color issue project-wide by giving all 5 color styles explicit `dark` values matching `light` (previously empty, which appeared to make Framer fall back to a default blue on some real links).
- Built two animation code components: `ScrollReveal.tsx` (generic fade+slide-up on scroll into view, wraps any existing layer) and `SplitTextReveal.tsx` (word-by-word stagger reveal, used for every major headline).
- Applied animations on Home: Hero tags/headline/sub staggered in; "Selected Work" heading + full work grid revealed on scroll; "Services" heading revealed; About quote and Contact headline both do the word-stagger reveal.
- Known limitation: wrapping an existing *grid* item or a *middle* child (not last) in `ScrollReveal` triggers a Framer bug where the new instance gets stuck at `position: absolute` with a bad offset and won't accept position fixes — worked around by only wrapping last-position children, or skipping the wrap (e.g. individual work cards and service rows aren't individually staggered, only the whole block reveals together).

## Build status (2026-09-10 update — audit pass)

Ran `design-taste-frontend` + `ui-ux-pro-max` skills against the live build. Applied:
- **Font system changed**: Instrument Serif → Archivo Black (Display/Heading/Card Title) + Archivo semibold (Wordmark), matching the AWDagency grotesque-sans reference Ruan supplied. Public Sans stays for body, JetBrains Mono stays for meta. Both skills independently flagged Instrument Serif as an overused LLM-default serif, so this also fixes a real taste-skill violation, not just a style preference.
- Removed the "Scroll ↓" cue (explicitly banned pattern per taste skill: "they know what scroll is").
- Removed section-numbering eyebrows on work cards ("01 · HR Platform" → "HR Platform") — banned pattern.
- Fixed middle-dot overuse in hero capability strip (was 4 dots on one line, rationed to 1 max) — replaced with generous spacing, no dots.
- Purged 3 em-dashes from visible copy (hard zero-tolerance rule in the taste skill).
- Contact section rebuilt: email + cell + LinkedIn only, big rhetorical headline removed per Ruan's request. All links rebuilt with a Frame-wraps-link pattern to fix Framer's default blue-link bug (also applied to Home nav, footer, and all CTA links).
- Animation timings slowed down across the board (hero, work grid, section headings, about quote).

**Flagged but not changed (needs Ruan's call):**
- **Live clock in nav/footer** closely matches a named anti-pattern ("locale/time strip... banned for 99% of briefs, allowed only for a genuinely timezone-relevant or place-focused brand"). Real justification exists (precision/telemetry motif, sourced from Ruan's own moodboard research where 2 reference sites do exactly this), but it's a judgment call, not removed silently.
- **Real images**: cards still show gray placeholder blocks. Both skills flag text-only/fake-placeholder pages as unfinished. Needs real portfolio screenshots (export from Figma) or generated brand imagery.
- Instagram handle needed for the footer/contact social row (LinkedIn only for now).

## Build status (2026-09-11 update — critical bug fix + impeccable audit)

**Critical bug found and fixed**: the Frame-wraps-link pattern (used to fix blue-link color) had a side effect — wrapper Frames with no `layout` set caused their child text to become absolutely positioned and collapse to zero size, so every link in a row/column overlapped at the same spot (garbled text in screenshots, nav "doing nothing"). Fixed by adding `layout="stack"` to every wrapper Frame on Home (10 total). Nav links go to real pages (`/work`, `/services`, `/about`), not same-page anchors.

- Instagram added (https://www.instagram.com/mantis.studio.designs/) to footer + contact social row, alongside LinkedIn.
- Work card images: attempted Higgsfield (no `GEMINI_API_KEY`/nanobanana extension configured) and Gemini/nano-banana (same) — neither had credentials set up. Framer's native SVG-node creation also silently rejected every attempt via this MCP (likely a tool limitation this session). Shipped an alternative instead: hand-composed abstract "blueprint" imagery from Frame primitives (nested outline rectangles, corner brackets, pulse rings) — no external dependency, on-brand, replaces the flat gray placeholders now on all 3 cards.

**Impeccable audit (manual — no local codebase to run the detector against, built directly in Framer):**

| # | Dimension | Score | Key Finding |
|---|---|---|---|
| 1 | Accessibility | 2/4 | ScrollReveal/SplitTextReveal don't check `prefers-reduced-motion`; SplitTextReveal renders headlines as plain `<div>`, not real `<h1>`/`<h2>` — hurts SEO and screen readers |
| 2 | Performance | 3/4 | Uses IntersectionObserver-based `useInView`, not scroll listeners — good |
| 3 | Theming | 3/4 | Code components (LiveClock, ScrollReveal, SplitTextReveal) have hardcoded hex defaults instead of referencing the ColorStyle tokens directly — currently consistent but not linked, so a future palette change won't auto-propagate to them |
| 4 | Responsive Design | 1/4 | **Biggest gap**: entire build is Desktop-breakpoint only (1200px canvas) — no Tablet/Mobile breakpoint work done at all. 92px hero headline and 160px section padding will almost certainly break on mobile. Small Meta-styled links likely fail WCAG's 24×24px minimum tap-target size too. |
| 5 | Implementation Integrity | 3/4 | Coherent, product-specific, real founder content — not template-driven |
| **Total** | | **12/20** | **Acceptable — significant work needed, led by mobile responsiveness** |

## Build status (2026-09-12 update — case studies shipped)

Completed the 1 → 2 → 4 plan Ruan approved ("Yes, start there"):

1. **Subpage link fixes**: `/work`, `/services`, `/about` had the same blue-link bug as Home (Wordmark, Nav, Back Home, Footer social) — fixed with the Frame-wraps-link + `layout="stack"` pattern proven on Home. Instagram added to all 3 subpage footers too (was Home-only before).
2. **Real case study pages built**, replacing the stub pages, using the actual research/process/outcome content pulled from Ruan's Figma portfolio deck (not invented):
   - `/work/clarity-hr`, `/work/crm-platform`, `/work/cult-fitness` — each follows the case study template above: meta header → hero (h1) → Overview → Research & Insights (ClarityHR, Cult Fitness) or Before/After metrics (CRM: -60% nav depth, 7→2 clicks, 100% error coverage) → Process (4-step) → Outcome (stats + deliverables) → Next Project nav (cycles HR → CRM → Cult → HR) → Footer.
   - `/work` index rebuilt with a real 3-card grid (same abstract blueprint art as Home, all linking to the real case study pages).
   - **Home's 3 work cards now link to their case studies too** — they never had links before this pass, a gap caught while doing this work.
   - New text style `/Stat Number` (Archivo Black, 40px, explicit `/Text Primary` color) added for stat blocks — needed because raw `color` attributes on Text nodes are silently dropped by this API; only `inlineTextStyle`-driven color reliably applies.
4. **Accessibility fixes on both animation components**: `ScrollReveal` and `SplitTextReveal` now check `prefers-reduced-motion` and zero out duration/delay when set. `SplitTextReveal` gained a `tag` prop (h1/h2/h3/p) and renders a real semantic heading element instead of a `<div>` — retrofitted onto all instances site-wide (one `h1` per page hero, `h2` for section headings, `p` for the About quote).

**New Framer bug found and documented**: adding the *first* child to an otherwise-empty stack-layout container (e.g. the first section on a brand-new page) can default the whole subtree to broken `position: absolute; top/left: 0`, cascading through every descendant. Fix: `updateXmlForNode` on the outermost affected ancestor with `position="relative"` plus a genuinely different dummy attribute value (e.g. bump `gap` by 1px) — a same-value `position="relative"` alone is silently rejected, but this cascades the fix through all descendants in one call.

## Build status (2026-09-12 update — real Cult Fitness screens)

Ruan shared the real `CULT Fitness Designs` Figma file (`MpbYntPMulQoTZii80tEBz`, "Final Designs" section, node `140:1533`) plus a personal access token. Pulled real exports via the Figma REST API directly (the connected Figma MCP servers still 403 on their own configured token — worked around with `curl` + the token Ruan supplied, `pngScale`-equivalent via `/v1/images` at scale 1.5) and used them to replace fabricated placeholder art:

- **Home + `/work` index Cult Fitness cards** (`tu9XBGDiD`, `GR_esl45n`): abstract Frame-composed "blueprint" graphics replaced with the real splash screen ("TRAIN. TRACK. DOMINATE.") — the same real Figma export, re-hosted once on Framer's CDN (`framerusercontent.com`) and reused for both card instances.
- **`/work/cult-fitness` case study**: added a new "Screens" section (between Process and Outcome) with 6 real hi-fi screens from the actual 15-screen set — Onboarding (goal-selection step), Home dashboard, Choose Workout, Active Session (live rep/weight tracker), Streak Tracker, Profile. Each is a Framer `Image` node (`backgroundImage`, `borderRadius="16px"`, `/Border` outline) in a 3-column grid.
- ClarityHR and CRM Platform cards/case studies **still use the abstract placeholder art** — no real Figma file has been reviewed for those yet, this pass was Cult Fitness only.

**New Framer bug found**: on this API version, setting `backgroundImage` on a freshly-created Frame auto-converts it to an `Image` node type — and `aspectRatio` is silently rejected on `Image` nodes (`"No changes were made!"`), unlike on plain `Frame`s. Left `height="fit-content"` with no explicit aspect ratio; Framer's `Image` node type sizes from the image's own intrinsic dimensions in that case, same as a native `<img>` with `height: auto`. Not independently verified in a live preview (no published site URL yet) — worth a visual check next session.

**Image hosting note**: catbox.moe URLs consistently failed with an HTTP/2 `PROTOCOL_ERROR` when Framer's server fetched them (their CSP response header is enormous — likely tripping a header-size limit in Framer's fetcher); imgur got 429-rate-limited server-side. `freeimage.host`'s public upload API (key `6d207e02198a847aa98d0a2a901485a5`, documented in their own API docs) → `iili.io` hotlink URLs worked reliably. Use that path for any future local-file-to-Framer uploads.

## Build status (2026-09-12 update — real Cult Fitness logo + Depth Carousel)

Two more Ruan-directed changes to Cult Fitness:

- **Real logo swapped in for card thumbnails**: Ruan supplied the actual Cult Fitness app icon (local file, uploaded via the `freeimage.host` → `iili.io` path above since catbox failed). Replaced the splash-screen image used earlier on both the Home and `/work` index card thumbnails (`tu9XBGDiD`, `GR_esl45n`). Hit the "background image silently drops, falls back to plain `backgroundColor`" failure mode on the first attempt on each node — a straight retry of the identical `updateXmlForNode` call succeeded both times. Also had to `deleteNode` the old abstract-blueprint Frame children explicitly; the "resend as self-closing tag" trick that clears children on first-ever edit did not reliably clear children on a node that had already been edited once before in the same session.
- **"Screens" section rebuilt as a 3D depth carousel**: Ruan asked for the Framer Marketplace "Depth Image Carousel" component (`https://framer.com/m/Depth-Blur-Carousel-fvJ2lB.js@GXN6LrtdSMkVOzHCU8CD`) showing the best 5-6 real screens instead of the static grid. That exact marketplace component turned out to be **unusable via this MCP**: it's not registered in the project's `Components`/`CodeComponents` list (so `getComponentInsertUrlAndTypes` can't introspect it), it can't be detached (`"Failed to load component for detaching. It might not be a visual component"`), and setting its real prop (`images`, a `ControlType.Array` of `ControlType.Image`) via `updateXmlForNode` silently no-ops (`"No changes were made!"`) every time — confirmed this MCP's XML-attribute layer cannot set `ControlType.Array` or `ControlType.Image` props at all, even on a component built in this same project (tested against a from-scratch clone with `image1..image6` as `ControlType.Image` — still rejected).
  - **Fix**: rebuilt the same 3D-perspective depth-blur carousel as a project-owned code component (`DepthCarousel.tsx`, codeFileId `jnBGa9g`, same core physics/rendering as the marketplace original — spring-eased scroll, per-card depth/rotation/blur, edge blur masks — reduced-motion-aware via `useIsStaticRenderer`), but with the 6 screen images exposed as **plain `ControlType.String` props** (`image1`..`image6`, holding the image URL as text) instead of `ControlType.Image`. String props set via `updateXmlForNode` without issue. This is the general workaround for this MCP limitation: any code component needing image content set through the XML layer should type that prop as `String` (URL text), not `Image`/`ResponsiveImage`/`Array`.
  - Replaced the static "Screens" grid (`Crqv_xOgP`, deleted) with `DepthCarousel` (nodeId `e03upiYod`) showing the same 6 real screens as before: splash, Home, Choose Workout, Active Session, Streak Tracker, Profile — sized for portrait phone screenshots (`itemWidth=260/itemHeight=560` center, `sideItemWidth=190/sideItemHeight=410` sides, vs. the marketplace default's landscape 500×285).

## Build status (2026-09-12 update — inverted Research section)

Ruan asked for the Cult Fitness case study's "Research & Insights" section to flip from dark to a white background with black text (a deliberate one-section inversion, not a monochrome-rule violation — still pure black/white). Confirmed via `manageTextStyle` that text styles in this project DO carry a `color` property (a `color` param exists in the tool schema even though `getProjectXml`'s XML dump never prints it) — this resolves an open question from earlier in the session about how `/Stat Number`'s color was actually being forced.

Created 4 new "Inverted" text styles (`/Heading Inverted`, `/Body Inverted`, `/Meta Inverted`, `/Body Small Inverted`) — identical font/size/spacing to their base styles, `color="/Background"` (reusing the existing near-black token instead of a new hex value). Applied them to the section's 4 text nodes and set the section's own `backgroundColor="/Text Primary"` (the existing near-white token). No new color values introduced — the inversion is built entirely from the existing 5-color palette. Scoped to this one section only; every other `/Heading`, `/Body`, `/Meta`, `/Body Small` instance site-wide is untouched.

## Build status (2026-09-12 update — hero product visual)

Reviewed https://sallydakroury.com/work/astor at Ruan's request for how she structures a case study (couldn't fully traverse it — the page is ~18,600px of scroll-jacked, lazily-mounted sections that resisted automated scrolling; got clean access to the header/meta-table and the full-bleed hero-visual pattern only). Fed back: her labeled meta-table header, asymmetric editorial Overview block, and — the one Ruan picked to build — one large, dramatic full-bleed product shot near the top instead of small thumbnails only.

Added a `HeroVisual` section (nodeId `ufrd_Sm2h`) to `/work/cult-fitness`, between `CaseHero` and `Overview`: full-bleed `/Background` black, one large tilted (`rotation="-4"`) phone screenshot (Home dashboard, `320px` wide, height auto from the image's own aspect ratio) with a thin `/Border` outline and `28px` corner radius, no caption — mirroring Sally's caption-free "let the image speak" full-bleed hero treatment, kept fully monochrome.

**Image-upload note (adds to the earlier one)**: re-referencing an *already-uploaded* `framerusercontent.com` URL for `backgroundImage` failed 3 times in a row (silent "No changes were made!"); switching back to the *original* Figma S3 export URL for the same image succeeded on the first try and Framer deduped it to the same asset. When a `framerusercontent.com` re-reference fails, fall back to the original source URL rather than retrying the same one repeatedly.

## Build status (2026-09-12 update — Astor-style case study rebuild)

**Read-only incident**: mid-session, all Framer writes started failing with `Method: setAttributes, is unavailable while the project is read-only` (also blocked `createColorStyle`). This is almost certainly why Ruan couldn't see earlier changes either. Ruan reconnected the Framer MCP connection on his end and write access returned immediately — no data was lost; everything written before the incident was confirmed still present via a fresh read. If this recurs: check the Framer MCP connection status first, before assuming edits failed.

Ruan exported the full **sallydakroury.com/work/astor** page into a Figma file via a browser "Export to Figma" plugin (`UX-Portfolio-R.Visagie`, node `87:132`) and asked for Cult Fitness's case study to be rebuilt in that same structure "exactly." Pulled the whole page as one tall image via the Figma API, sliced it into readable segments, and reviewed the full flow (previously only the top ~2 sections were visible via live-browser scrolling). Confirmed 4 open decisions with Ruan first: (1) borrow Cult Fitness's real brand colors instead of staying monochrome on this page, (2) use large real screenshots instead of lifestyle photography for decorative spots, (3) build the circular Problem/Solution diagram rather than a simpler layout, (4) plan to roll the template out to ClarityHR/CRM Platform once their real screens exist (Cult Fitness first, since it's the only one with real assets).

**Real brand colors extracted directly from the screen images** (sampled dominant pixel colors with PIL rather than guessing): `/Cult Lime` = `rgb(198,255,51)` / `#C6FF33`, `/Cult Violet` = `rgb(125,57,235)` / `#7D39EB`. Both created as real project color styles, used only on this page.

Rebuilt `/work/cult-fitness` section-by-section to match Astor's structure:
- **Overview** (`dxSG7zo4M`): added a numbered eyebrow ("Overview · 01", the number in `/Cult Lime` via new `/Meta Accent` text style) above the existing Goal/Challenge/Outcome grid.
- **Bento gallery** (new, after Overview): 5 real screens (Home big at 2× scale, Splash/Choose Workout stacked beside it, Active Session + Streak below) in a mixed-size layout.
- **Problem & Solution** (`o8Zile6av`, replacing "Research & Insights"): numbered eyebrow "02", a circular diagram (lime-ring circle, Cult Fitness logo centered, 3 small numbered badges positioned around the ring) with Problem copy on the left and UX Improvements / UI Enhancements copy on the right. Kept the existing white-background inversion from the prior session.
- **Scope of Work** (`IDSrQPk0e`, replacing the old 4-step "Process" grid): numbered eyebrow "03", a 2-screen mini-gallery beside 3 bullet items (UX/UI Design, One-Handed Use, Design System).
- **Screens** (`xaLkqSUm7`): added a matching "04" eyebrow next to the existing heading; the Depth Carousel itself is untouched.
- **Color palette strip** (new, before Outcome): 4 swatches — Cult Lime, Cult Violet, Surface, Background — each with a label in a matching new `/Swatch Label Dark` / `/Swatch Label Light` text style.

**New Framer bug found**: `gridColumnSpan`/`gridRowSpan` cannot be changed on an existing grid-item node via a follow-up `updateXmlForNode` call — every attempt silently no-ops (`"No changes were made!"`), even in isolation with no other attribute changes, even after delete-and-recreate with the span set at creation time. This is different from the usual "silently dropped on creation, fixable via one retry" pattern seen all session — spans specifically seem unpatchable once a grid child exists. **Workaround used**: abandoned CSS-grid spans entirely for asymmetric/bento layouts; built them instead with nested `Stack` frames using percentage widths/fixed heights (e.g. a 50%-wide big tile next to a 50%-wide vertical stack of two smaller tiles) — Stack sizing has been reliable all session where Grid spans have not.

**Not yet visually verified** — same caveat as the hero-visual work: no published site URL exists yet, so this was built and structurally audited via `getNodeXml` (confirmed correct nesting, no leftover duplicate nodes from the section rewrites, all 9 expected `backgroundImage` references present) but not seen rendered. Worth a look in Framer next session, especially the circular diagram's badge positions and the bento gallery's proportions.

**Fixes after Ruan's screenshot review**: two real bugs confirmed visually and fixed —
1. "UX Improvements" / "UI Enhancements" (and "Problem") were set to `/Heading Inverted` (56px) with `width="fit-content"` inside a narrow 28%-wide column — fit-content ignores the parent's width, so the text ran off the right edge of the page instead of wrapping. Fixed by creating `/Card Title Inverted` (30px Archivo Black, `color="/Background"`) and switching all three labels to that style with `width="100%"` so they wrap inside their column instead of overflowing.
2. The two secondary badges on the Problem/Solution circle (`aUTGpGz4g`, `jeaiViqGP`) were positioned by rough eyeballing and landed off the ring — badge "03" was floating well outside the circle entirely. Recomputed properly with trig for a clean 3-point layout at 0°/120°/240° around the 280px-diameter ring (badge center = ring center + radius·(sin θ, −cos θ), badge top-left = center − 18px half-width): badge 2 → `left=243px top=192px`, badge 3 → `left=1px top=192px`. Badge 1 (top, 0°) was already correct by luck.

## Build status (2026-09-12 update — bento crop fix, Outcome rework, logo watermarks)

Ruan sent screenshots of the bento gallery, Outcome section, and CaseHero top. Three more real issues found and fixed:

1. **Bento gallery crops were genuinely bad**: the "1 big + 4 small" mixed-size layout forced each portrait phone screenshot (~0.46 aspect) into boxes shaped nothing like a phone (the big cell was near-square), so Framer's cover-fit cropped away the top and bottom of every screen — e.g. the Home screenshot showed only the middle quick-action cards, with the actual greeting header and weekly stats both cropped off. **Fix**: replaced the whole asymmetric bento with a simple 3-up row, each at `width="31%" height="fit-content"` — since `Image` nodes auto-derive height from their true aspect ratio, each screen now renders whole and undistorted, no cropping at all. Simpler, but correct beats clever here given all the source assets share one aspect ratio.
2. **Outcome section**: background changed from `/Surface` to `/Background` (pure black, per Ruan's request); padding tightened from `80px` to `56px` vertical; `gridRows` corrected from `2` to `1` (there was only ever one row of real content — the declared second row was dead weight). Combined, this noticeably shrinks the section instead of leaving a wall of empty black space below the stats.
3. **Logo watermark added to both Outcome and CaseHero (top)**: the real Cult Fitness logo (`https://iili.io/n3gFc5F.jpg`, same asset used for the card thumbnails) placed as a large (`640×640px`) absolutely-positioned background image at `opacity="0.2"`, anchored to the bottom-right corner and bled off both edges (`right="-160px" bottom="-160px"`) so it reads as a subtle watermark texture, not a discrete logo box. Both sections got `overflow="hidden"` on their root so the bleed doesn't affect page layout.

**New Framer bug found**: setting `position="absolute"` on a brand-new node defaults **all four pins** (`top`, `right`, `bottom`, `left`) to `0px`, even when only `right`/`bottom` are specified in the creation call — this is worse than the previously-documented single-node position bug, since having all 4 pins set alongside explicit `width`/`height` is over-constrained and unpredictable. **Fix**: a follow-up `updateXmlForNode` call passing `top=""` and `left=""` (empty string) as explicit values successfully clears those two pins, leaving only the intended `right`/`bottom` — this is the reliable way to get a fixed-size absolutely-positioned element pinned to one corner only.

**Process note**: also caught and corrected my own mistake mid-fix — first attempt at the Outcome watermark accidentally used the URL of the full 14,842px Astor reference screenshot (saved locally during the earlier research pass) instead of the Cult Fitness logo. Worth double-checking image URLs against their intended asset when several are in play in the same session.

## Build status (2026-09-12 update — "View more work" CTA rollout + Framer MCP page-focus constraint)

Replaced the `NextProject` footer nav on all 3 case studies: dropped the small "Next Project" label, replaced the actual-next-project-name heading (e.g. "Clarity HR →") with the Framer Marketplace **Text Arrow CTA** component (`https://framer.com/m/Text-Arrow-CTA-qdMepe.js@XiBbzo9BI6TcvdY4iuSg`) reading "View more work." The whole row still carries the original `link` so clicking anywhere on it navigates through. Unlike the earlier "Depth Blur Carousel" marketplace component, this one worked fine via the MCP — its prop controls are `String`/`Number`/`Color`/`Link` only, no `Image`/`Array`, which this MCP can set without issue. Confirms the rule from the DepthCarousel incident: the blocker is specifically `Image`/`Array`-typed prop controls, not marketplace components in general.

Its props use obfuscated/minified internal keys (e.g. `dRsyVOAD8` for "Text", `zpE5lwrue` for "Font Color") rather than the human-readable titles Framer's own UI shows — confirmed the MCP's `updateXmlForNode` accepts these raw keys directly once a linked instance already exists in the tree (they show up automatically in the creation diff, so no guessing was needed).

Cycle order confirmed already correct and untouched: Cult Fitness → ClarityHR → CRM Platform → back to Cult Fitness, exactly as Ruan requested.

Colors: Cult Fitness's CTA uses `/Cult Lime` for the arrow (page already has that brand accent established); ClarityHR and CRM Platform use plain white (`rgb(250,250,250)`) since neither has a project-specific accent color — stays consistent with each page's own established palette rather than introducing lime everywhere.

**Confirmed hard constraint on this Framer MCP connection**: `getNodeXml` (and by extension `updateXmlForNode`) only works on whichever page is **currently open/focused in the user's own Framer editor** — calling it with a valid, correct page/node ID for a *different* page fails, inconsistently either with `"Node is not a text node"` or `"Node ... not found"` depending on exact timing/state. There is no tool exposed to switch the focused page programmatically. Applying any multi-page change now requires asking the user to switch their Framer tab between each page and confirm before proceeding — this happened 3 times this session (Home → ClarityHR → CRM Platform) and should be expected/planned for on any future request that touches more than one page.

**Zoom Dive component built but not yet placed**: `ZoomDive.tsx` (codeFileId `qxEXogU`) — a pinned-scroll section (via `useScroll`/`useTransform` from `framer-motion`, `position: sticky` on an oversized wrapper) that scales a title up and fades it out as the user scrolls through it, replicating uxcentury.com's hero "scroll to dive" effect. Respects `useReducedMotion`/`useIsStaticRenderer` (renders static, no pin, when either is true). Ruan clarified this belongs **inside case study pages** (triggered when reviewing a specific project), **not** on Home's Selected Work section — so it was built but never inserted anywhere yet. Revisit placement (which case-study section, what content) before building further.

## Build status (2026-09-12 update — Cult Fitness: 05 label, Zoom Dive live, carousel component dead end)

Three more Cult Fitness fixes/additions:
1. **"Outcome · 05" eyebrow added** — Outcome was the only numbered section missing its label (01 Overview, 02 Problem & Solution, 03 Scope of Work, 04 Screens were already there). Now consistent site-wide numbering 01→05.
2. **ZoomDive placed**: inserted as the first child of the Screens section (`xaLkqSUm7`, nodeId `n2slkmqcf`), label "Screens," title "Dive into the screens." — scrolling toward this section now triggers the pinned scale/fade dive before the "Screens · 04" heading and DepthCarousel take over. All props (String/Number/Color) applied cleanly on the first attempt, no retries needed — consistent with the established rule that only `Image`/`Array`-typed props are unreliable via this MCP.
3. **Ruan's "Animated Carousel" request (`Animated-carasouel-CCitd8.js`) hit a dead end**: detaching it (which worked, unlike the earlier Depth-Blur-Carousel) revealed it's a **hardcoded furniture-showcase demo** — 4 nested `Card` sub-components, each only exposing title/description/number-label `String` props plus a `variant` Enum. The actual product photography inside each card is *not* exposed as a prop at all — it's baked into the nested component with no `Image` control to override. Overriding the text to say "Cult Lime" etc. would still show a photo of a green armchair behind it, which makes no sense. Deleted the test insertion; did not ship this. Need Ruan's call on an alternative (e.g. a small custom solid-color-card carousel built the same way as `DepthCarousel`/`ZoomDive`, which would actually work since it wouldn't depend on baked-in imagery).

**Resolved**: Ruan clarified it was actually "Problem & Solution · 02" with the contrast issue, not Scope of Work's 03 — makes sense, since that section (`o8Zile6av`) is the one white-background section (`/Text Primary`), where lime-on-white genuinely is low-contrast (unlike 01/03/04/05, which all sit on black). Created `/Meta Accent Dark` (same as `/Meta Accent` but `color="/Background"`) and applied it to the "02" number (`Qx16LGMcV`) — reusable for any future numbered eyebrow on a light-background section. `/Meta Accent` (lime) stays untouched for the black-background sections.

## Build status (2026-09-12 update — ZoomDive timing bug fixed)

Ruan reported the Zoom Dive on Cult Fitness's Screens section barely registered — "slight scroll effect change" rather than a real dive. Found a real bug in the scroll-progress math, not just a matter of taste:

- Original code used `useScroll({ target, offset: ['start start', 'end start'] })`. That measures progress across the *full height of the tall wrapper* (`scrollDistance`, was 1200px) — but a `position: sticky` child inside it actually stays pinned for `wrapperHeight − viewportHeight` of scroll, not the full wrapper height. With a 1200px wrapper on a ~900px viewport, that's only ~300px of real pinned scroll — so progress hit 1 (fully scaled, fully faded) almost immediately, then the section sat blank-but-still-pinned for the remaining scroll before finally releasing. That reads exactly as "slight effect, then nothing, then next section" — matches what Ruan saw.
- **Fix**: changed the offset to `['start start', 'end end']`, the standard recipe for tying progress to the actual pinned-duration of a sticky child (progress 1 now lands exactly when the sticky content is about to release, not early).
- Also made the effect itself much bigger to read as a real "dive": `endScale` 1.6 → 3.2, `scrollDistance` 1200 → 2400px, added a `useSpring`-smoothed progress for a cinematic eased feel instead of linear, and a blur-in on the last 20% of scroll (0→14px) alongside the fade, so the release feels like diving *through* the text rather than just fading it.
- Updated both the component defaults and the live instance on Cult Fitness's Screens section to match.

## Build status (2026-09-12 update — hybrid dive treatment across Cult Fitness)

Ruan agreed to try the calibrated approach (full dramatic dive at 1-2 spots, a lighter effect elsewhere) rather than the full dive on every section, and asked to remove the dive that had been placed before Screens.

- **Removed**: the ZoomDive instance before the Screens section (`n2slkmqcf`) — deleted entirely, no dive there now.
- **One full dive kept/relocated**: moved to the HeroVisual → Overview transition (new nodeId `T_pJqRGE6`, label "Overview," title "Dive into the work.") — same dramatic settings as before (2400px scroll, 3.2x scale, spring + blur). This is the single "opening" dive for the whole page now.
- **New `LightDive.tsx` component** (codeFileId `pywXW3I`): a much lighter alternative — no pinning, no added scroll runway at all. It renders a "LABEL  NN" eyebrow that scales up from 0.8→1 and fades in as it *naturally* scrolls into view (using `useScroll` with `offset: ['start end', 'start center']`, not a tall pinned wrapper), then settles. Applied to the "Problem & Solution · 02" and "Scope of Work · 03" eyebrows, replacing the plain static text there.
- **Screens and Outcome deliberately left untouched**: their eyebrow pattern is different from Overview/Problem&Solution/Scope of Work — "Screens" and "Outcome" are both rendered as the big 56px `/Heading` style with a small accent number beside them, not a small mono eyebrow alone. `LightDive` hardcodes small JetBrains Mono styling for both its label and number, so applying it there would have shrunk those two headings down to tiny caps — a real regression, not a stylistic choice. Left as static big headings for now; if Ruan wants motion there too, `LightDive` would need a variant that preserves the large heading size, or the big heading itself needs its own scroll-linked transform.

Net result: CaseHero → HeroVisual → **full dive** → Overview → Bento → **light dive** Problem & Solution → **light dive** Scope of Work → Screens (static) → Palette → Outcome (static).

## Build status (2026-09-12 update — Hero Dive: the hero itself now pins and dives)

Ruan rejected the standalone "Overview / Dive into the work." section (the synthetic title-card dive from the previous update) — the request was for the hero's *own* real content to pin and dive on scroll, matching how uxcentury.com's hero dives its own title rather than releasing into a separate card.

- **Removed**: the standalone ZoomDive "Overview" instance (`T_pJqRGE6`) that sat between HeroVisual and Overview — deleted entirely.
- **Removed from CaseHero**: the static `MetaRow` (`gmmP6H5if`), `SplitTextReveal` "Cult Fitness" h1 (`YE6DTHCLT`), `Subhead` (`XJhcV1fdP`), and `TagRow` (`oXWcvNbVR`) — all replaced by one component. Also removed the separate watermark `Image` node (`NDXwIiM4c`), since it's now rendered inside the new component so it can pin/dive together with the text instead of scrolling away as a plain sibling.
- **New `HeroDive.tsx` component** (codeFileId `rd4oShB`, insertUrl `https://framer.com/m/HeroDive-zSQqFv.js`): same pin/scale/spring/blur mechanic as `ZoomDive`, but renders the actual hero content as props (meta row, title, subhead, tags) instead of a synthetic label/title pair, plus a `watermarkUrl`/`watermarkOpacity` prop pair so the Cult Fitness logo watermark scales and fades together with the rest of the pinned content rather than being a separately-positioned sibling (which would've landed at the bottom of the now much-taller CaseHero wrapper, not in the visible viewport).
- **CaseHero simplified**: now just a plain stack wrapper containing a single `HeroDive` instance (nodeId `TtbIaWx9t`). Its own `padding`/`gap` were cleared (`140px 64px 80px 64px` → none) since `HeroDive` owns its own `0 64px` padding and full-bleed 100vh pinned background — keeping both would have double-padded and pushed the pinned viewport off-position.
- Verified via `getNodeXml` after the change: no leftover duplicate/orphaned nodes, single clean `HeroDive` child.

Net result now: **CaseHero (Hero Dive — pins/scales the real title/meta/subhead/tags + watermark)** → HeroVisual → Overview → Bento → light dive Problem & Solution → light dive Scope of Work → Screens (static) → Palette → Outcome (static).

**Not yet visually verified** — no way to preview the live Framer render from this side; awaiting Ruan's screenshot/confirmation that the scroll behavior on the hero itself now matches the uxcentury.com reference.

## Build status (2026-09-12 update — whole-page zoom-journey investigated, blocked by a real Framer MCP limitation)

Ruan reported the dive only worked on Hero, then scrolled normally with no effect through the rest of the page, and asked whether a free Framer Marketplace asset could do uxcentury.com's full-page effect instead of building it.

**Investigation of uxcentury.com's actual mechanic** (via live DOM inspection, not guesswork): it is NOT a per-section effect. The entire page (hero + all 5 content sections) lives inside one `height: 720vh` wrapper with a single `position: sticky` "stage" pinned for that whole scroll distance. Each section is a separate absolutely-positioned "slide" that scales from `0.02→1` fading in while the previous slide scales past `1` fading out — a continuous scroll-scrubbed crossfade-zoom slideshow, plus parallax background layers. Their sections are deliberately short/sparse specifically so they fit one clipped viewport — that's a content decision on their end, not a technique that works on arbitrary-height content.

**Marketplace search**: checked `zoom scroll`, `scroll effects pack`, `scrollytelling pinned slides`, `pin sections zoom slideshow` — free and paid. Nothing on Framer's marketplace replicates the actual multi-slide whole-page mechanic; the free options (`Scroll Zoom Reveal`, `Scroll Effects Pack`, `Scroll Reveal Paralx`) are all single-section pin/zoom/fade, the same category already built (`ZoomDive`/`HeroDive`/`LightDive`). No shortcut exists; this is a bespoke build on uxcentury's end too.

**Scoping decision with Ruan**: since Cult Fitness's real sections (Bento gallery, circular diagram, DepthCarousel, etc.) are all taller than one viewport, a literal clone would clip content. Ruan chose the option that keeps every section's real height untouched: each section eases in on arrival, holds at rest through its own natural scroll, then scales up and blurs away right as it exits — proportional to its own content height, no pinning, no added scroll runway, nothing clipped. Built as `SectionExitDive.tsx` (codeFileId `ArG96Kg`, insertUrl `https://framer.com/m/SectionExitDive-X5OkSY.js`), using `useScroll({ target, offset: ['start end', 'end start'] })` so progress is normalized 0→1 across a section's own natural transit through the viewport — a taller section still gets 0→1, just spread over more real scroll pixels, which is exactly "sized to its own content" with no manual tuning.

**Confirmed hard MCP limitation (new this pass): `ControlType.ComponentInstance`/`ControlType.Array<ComponentInstance>` children slots cannot be wired via `updateXmlForNode`, for EITHER new or existing content.** Tested extensively:
- Nesting brand-new child nodes (no prior nodeId) inside a new ComponentInstance in one call: the tool reports success and the nodes structurally move into place in the layers tree, but this does not actually wire Framer's "outlet" connection that the `ControlType.ComponentInstance`/`Array` prop needs at runtime — that wiring is a UI-only drag-connector gesture with no exposed MCP tool.
- Reparenting an EXISTING top-level node into a new-or-existing wrapper (tried 4 variations: same-call creation, full-sibling-list, two-step create-then-move): every attempt either scrambled the whole page's top-level ordering (mentioning only some siblings caused the tool to silently reorder ALL of them, including untouched ones, to the end of the parent) or left the wrapper empty with the target node orphaned elsewhere despite a "Moved node X" success message. This is a repeatable, confirmed tool bug, not a one-off — logged here so it isn't retried in a future session.
- **Practical consequence**: a section can only get a code-component-driven effect if its ENTIRE content is small enough to reproduce as scalar String/Number/Color props inside the component itself (the proven pattern from `HeroDive`/`LightDive`). Sections with real internal structure (the Problem & Solution circular diagram, the Screens DepthCarousel instance, multi-image galleries) cannot be wrapped without a full from-scratch rebuild of that content as bespoke JSX — a much larger, riskier undertaking than "wire up a wrapper," not attempted this pass.

**Net result this pass**: `SectionExitDive` component exists and works in isolation, but is NOT applied to any live section yet, since applying it to HeroVisual (the simplest possible case — a single image) already hit the reparenting bug repeatedly. Page was restored to a clean, correctly-ordered state after each failed attempt — verified via full `getNodeXml` reads, no orphaned/duplicate nodes remain. One residual side-effect: **HeroVisual's product-shot image was lost during cleanup and is currently a blank white rounded box** — the `backgroundImage` attribute consistently failed to apply to that specific node across ~6 retry attempts (known session pattern: re-referencing an already-uploaded `framerusercontent.com` URL is unreliable). Quick fix for Ruan: reselect that image box in Framer and re-pick the dashboard screenshot manually (fastest path — faster than further MCP retries).

**Open decision for Ruan**: given the confirmed slot-wiring limitation, how to proceed —
1. Apply `SectionExitDive`-equivalent motion by rebuilding each section's content from scratch as bespoke code (real effort/risk per section, especially Problem & Solution and Screens).
2. Accept Hero's dive as the ceiling for what's cleanly achievable via this MCP, and leave the rest of the page on normal scroll.
3. Ruan applies wrapper components himself in Framer's own UI for the sections he most wants (he has access to the proper outlet drag-connector; the code component `SectionExitDive` already exists and works, it just needs a human to draw the connection).

Ruan chose option 1.

## Build status (2026-09-12 update — every Cult Fitness section rebuilt as a bespoke dive component)

Rebuilt every remaining section from scratch as its own self-contained code component (content as String/Number/Color props, matching the proven `HeroDive` pattern — no children slot needed, so none of it depends on the broken `ControlType.ComponentInstance` mechanism). Each uses the same entrance/hold/exit scroll transform as `SectionExitDive` (`useScroll({ target, offset: ['start end', 'end start'] })`, so duration is automatically proportional to that section's own real height — nothing pinned, nothing clipped):

- **`HeroVisualDive.tsx`** (`b0016MB`) — replaces the old HeroVisual Stack+Image. Also fixes the blank-white-box regression from the investigation: renders the product shot via a plain `<img src>` inside the component's own JSX instead of Framer's `backgroundImage` XML attribute, which sidesteps that attribute's separate, unrelated reliability bug entirely.
- **`OverviewDive.tsx`** (`bPLQXMG`) — replaces Overview's heading + 3-column Goal/Challenge/Outcome grid (`I03ESMdUx`).
- **`BentoGalleryDive.tsx`** (`B6UyDsW`) — replaces the 3-image gallery row (`jpl0WuuSO`).
- **`ProblemSolutionDive.tsx`** (`GV5hFiL`) — the hardest rebuild: reproduces the full circular diagram (ring, center image, 3 trigonometric badges at 0°/120°/240° using the same `center + r·sin/cos` formula from the original), plus the Problem / UX Improvements / UI Enhancements copy, on the white section background (`FjnI0Ql6T`).
- **`ScopeOfWorkDive.tsx`** (`tgAbnlV`) — replaces the 2-image + 3-bulleted-item layout (`YxrAVvQXf`).
- **`ScreensHeadingDive.tsx`** (`oTEoDgd`) — dives only the "Screens · 04" heading text; the `DepthCarousel` instance itself is left completely untouched as a plain sibling (`e03upiYod` still lives inside the same `xaLkqSUm7` stack) since it's interactive and can't be reproduced inside another component's JSX.
- **`OutcomeDive.tsx`** (`JPcpGp4`) — combines the color-palette swatches and the Outcome heading/stats/deliverables/watermark into one final component (`XGbcVkz_e`); uses a later `diveStart` (0.8) and smaller `endScale` (1.2) since it's the last section and doesn't need as dramatic an exit.

**Process note on a second confirmed MCP quirk**: newly-created nodes repeatedly defaulted to `position="absolute" top="0px" left="-300px"` even when no position was requested (same family as the earlier "absolute defaults all 4 pins" bug, but landing at an arbitrary offset instead of `0,0` this time). Fixed each time with a follow-up call — though on a couple of nodes (`jpl0WuuSO`, `YxrAVvQXf`) the very next `getNodeXml` read showed it already self-corrected before the fix call even executed, suggesting timing/eventual-consistency on the Framer side rather than a real stuck state.

Net result now: **CaseHero (Hero Dive)** → HeroVisualDive → OverviewDive → BentoGalleryDive → ProblemSolutionDive → ScopeOfWorkDive → Screens (heading dives, carousel static) → OutcomeDive → NextProject → Footer. Every section between Hero and Outcome now dives on its own natural scroll-exit, sized to its own content, matching the ask.

**Not yet visually verified** — same limitation as always, no way to preview the live Framer render from this side. Full `getNodeXml` re-read confirms clean structure and correct order (no orphaned/duplicate nodes), but Ruan needs to actually scroll the page to confirm the motion feels right and none of the hand-recreated content (especially the circular diagram) drifted visually from the original.

**Follow-up**: Ruan reported a very long scroll before reaching the second section — Hero's `HeroDive` instance (`TtbIaWx9t`) had `scrollDistance="2400"`, a large pinned scroll runway added purely for cinematic pacing. Reduced to `1300` (same `endScale`/blur, just less scroll needed to complete the pin). Only this one instance exists on Cult Fitness so far.

Ruan said it still felt long after the first pass — reduced again to `900`, then `1100`, then settled on `1000` as the final value. Same `endScale`(3.2)/blur throughout, only the pin length changed.

## Still open

- **Mobile/tablet breakpoints — deliberately deferred by Ruan (2026-09-11): desktop-only for now.** Not an oversight; revisit when he asks.
- `/about` and `/services` are still placeholder stub pages (item 3 of the original plan — deliberately not sequenced into 1→2→4, not yet re-confirmed).
- **Astor-style rebuild still only applied to Cult Fitness** — Ruan wants ClarityHR and CRM Platform eventually too, but they need real screens/Figma exports first (same as Cult Fitness needed before this pass).
- Decide on live-clock keep/remove (flagged in the taste-skill audit as resembling a banned "locale/time strip" pattern; real justification exists but never resolved).
- Individual card/row stagger animations (blocked by a separate Framer bug where new grid/mid-list children default to broken absolute positioning; revisit if a workaround is found).
- sallydakroury.com-style card tag pairing (category + type, e.g. "UI/UX · Mobile App") on the Home/`/work` WorkGrid cards — mentioned as a direction pre-Astor-rebuild, not yet applied.
- Requested but not yet run this pass: `design-taste-frontend` / `impeccable` / `ui-ux-pro-max` skill audits on the rebuilt page, once Ruan has visually confirmed it looks right.
