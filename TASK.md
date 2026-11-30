# MANTIS.STUDIO tasks

## Open (service pages, 2026-11-27)
- Service pages, option B: more chapter drawings once the owner has judged
  the Where we work map (ideas: web design covers = wireframe building up,
  how long it takes = filling timeline, how a project runs = steps lighting).
- 3D page showcase: owner to say client work vs concept per piece, and
  review the 15 drafted titles and descriptions (3D page.tsx).
- Mantis Studio case study shows the removed Services hero as a showcase
  image (case-study-mantis.ts); kept for now.
- Unused hero generation: the tubing figure (image-src/service-heroes/hf_..._111552).
- Routers 4-9 are stills with coded life (2026-11-27, use-router-life.ts +
  globals.css): status LED blinks over the still's own LED (routers.ts
  `led`), the glass tilts up to 7° toward the mouse pivoting on the port,
  and a signal (first view, hover, tap) flashes the LED three times and
  glows green at the port. Owner to check the feel in a visible browser.
  Video loops (Seedance) optional later.
- Product & UX: client logos placed 2026-11-27 (public/clients/) from small
  screenshots; the owner has no SVG or high-res files, so these stay.
- Image drop folders (2026-11-27): image-src/service-heroes/ and
  image-src/routers/ for the owner's generations.
- 3D gallery: mantis-production image kept (owner, 2026-11-27).
- 3D page: 12 images + 3 videos (cards 2, 7, 12) in a Cardfall-style card stack,
  2026-11-27 (render-gallery.tsx; front video plays muted on loop while on screen;
  sources mapped in image-src/3d-visuals/README.txt).

## Done
- 2026-11-28: Where we work map: JOHANNESBURG name moved clear of the dot and ring, centred on the dot.
- 2026-11-28: Google Meet line icon (redrawn from the owner's image, `meet-icon.tsx`) before "Remote projects run on Google Meet calls." via `afterIcon` in answers.ts.
- 2026-11-28: Where we work map: the flight path now leaves Johannesburg heading up and curves off to the north-west (up-left), plane nose up-left; the abroad row marker turned to match (owner).
- 2026-11-28: Where we work map: map and flight path now drawn complete and still (no draw-on animation); the four location rows come up one by one as you scroll, and the Google Meet line moved under them in the right column (phones keep it below the list). A pinned version was tried and dropped: the page cable cut across the pinned map and the chapter marker jumped ahead (owner).
- 2026-11-28: Where we work map: JOHANNESBURG name now centred exactly on the dot's height (was sitting high), 8px clear of the ring at 1440 (owner; moved closer on request, was 23px).
- 2026-11-28: Where we work map: city dots moved to their real positions (owner caught Johannesburg off). Outline georeferenced to a lon/lat grid (checked on Durban, PE, Eswatini, Agulhas); Johannesburg 26.20S 28.05E now (1052,415), Cape Town 33.93S 18.42E now on the coast at (208,1200), it was ~0.75 deg too far north. Cape Town name moved left of its dot over the sea on two lines so it does not cross the coast.
- 2026-11-28: Toolkit board, Tools screen: "Nano Banana" ran past the board's right padding (equal-thirds columns; the board scales as one, so on every screen size). Columns now hug their content and spread edge to edge; no font sizes changed. Checked on phone in Chrome and Mobile Safari.
- 2026-11-28: Phone legibility: every 11.2px (0.7rem) mono label is now 12px below 640px and unchanged from tablet up (case study facts and client pill, before/after labels, stats, Product and UX card labels, AI agents diagram steps, 3D "Type / Made with"). Map city names left as they are (map is tablet-up only). Checked: nothing under 12px on phones, no overflow at 320/375; "04 / SaaS feature" still truncates at 320 only, as it did before (owner).
- 2026-11-28: Committed and deployed. PR #19 (services-chapters-map-showcase) merged to main as 92ab9bd; Vercel production deploy succeeded; live pages checked (map, 3D title, toolkit, /services 308).
- 2026-11-28: Where we work map: the Johannesburg dot pulses (owner): a
  green ring grows and fades every 2.4s (globals.css map-pulse), off under
  reduced motion. Backups: reach-map-v3.tsx.bak, globals-v2.css.bak.
- 2026-11-28: Where we work map decluttered (owner): only the names
  JOHANNESBURG and CAPE TOWN on the map (small mono labels), joined by a
  dashed green route; a dashed flight path leaves Johannesburg to the
  north-east with a small plane (Material "flight" glyph, Apache 2.0) for
  UK/Europe/US clients (owner's reference image-src/flight-path-reference.png).
  All four answers moved beside the map as hairline rows, each with the
  map's marker (green dot, dark dot, outline dot, plane). Dashed lines draw
  through a mask so the dashes stay put. Plane angle rounded (server/browser
  hydration mismatch). Checked at 1440 and 768, no console errors. Backup:
  reach-map-v2.tsx.bak.
- 2026-11-28: Where we work map redrawn as South Africa (owner's reference,
  image-src/sa-map-reference.webp): outline and Lesotho traced from it into
  src/lib/sa-outline.ts (~230 points), only Johannesburg (green) and Cape
  Town marked, joined by a green route; labels inside the outline. The rest
  of South Africa and the UK/Europe/US sit beside the map as hairline rows
  (below it until lg). Same scroll draw as before. Checked at 1440 and 768;
  phones keep the plain rows. Backup: reach-map-v1.tsx.bak.
- 2026-11-28: Where we work reach map (owner's pick B, first drawing;
  services/reach-map.tsx): a schematic hairline map, Johannesburg hub in
  green, a ring for the rest of South Africa, arcs to Cape Town, the UK and
  Europe, and the US. Scroll-scrubbed GSAP draw (hub, then lines, then dots
  and labels), complete under reduced motion. Labels are the chapter's item
  text as HTML, so the FAQ JSON-LD still matches. Shown from sm up
  (Answer.visual = "reach-map" in answers.ts); phones keep the rows. Checked
  at 1440, 768 and 375. Backups: service-chapter-v2, answers-v2 .bak in
  backup/before-chapter-marker-2026-11-28/.
- 2026-11-28: Service pages decluttered (owner's pick A + C; all pages using
  ServiceDetailPage). A: the sticky list of chapter titles is now one chapter
  marker (chapter-index.tsx): a large number that rolls up to the chapter
  being read (globals.css chapter-roll, off under reduced motion), its title
  under it, and progress ticks that jump to each chapter. The chapters'
  numbered headings are lg:sr-only, so each title shows once on desktop and
  still shows on phones. C: list items are hairline rows (label | detail,
  stacked on phones; the inline ", " / ": " lead-in is dropped), tags one
  dotted line. "when I am in Cape Town" -> "when we are in Cape Town"
  (answers.ts). Checked at 1440 and 375, no overflow. Backups in
  backup/before-chapter-marker-2026-11-28/.
- 2026-11-28: Toolkit: Figma uses the owner's mark (black rounded tile with
  the logo cut out), public/brand/tools/figma.png; source image-src/toolkit/
  logos/figma-source.png. Old figma.svg kept unused (backup figma.svg.bak).
- 2026-11-28: Toolkit: Nano Banana now uses the owner's banana mark
  (public/brand/tools/nano-banana.png, cut out as a one-colour alpha PNG;
  source image-src/toolkit/logos/nano-banana-source.png). Backup: content-v4.ts.bak.
- 2026-11-28: Toolkit Tools grid evened to 4 x 4 (owner's option 1): Build
  + Tailwind (public/brand/tools/tailwindcss.svg, the official logo path),
  Code & AI + Nano Banana (Nano Banana Pro, short name so it fits; "NB"
  monogram until the owner sends a mark). Tool names no longer wrap
  (whitespace-nowrap in toolkit-screens.tsx). Backups: content-v3.ts.bak,
  toolkit-screens.tsx.bak in backup/before-about-copy-2026-11-28/.
- 2026-11-28: 3ds Max added back to the toolkit (Tools screen, Design & 3D,
  under Blender) with the owner's mark, cut out as a one-colour alpha PNG
  (public/brand/tools/3dsmax.png; source image-src/toolkit/logos/
  3dsmax-source.png). The Workflow "Visualise" row picks up the mark too.
  Backup: content-v2.ts.bak.
- 2026-11-28: 3D page heading and its WebPage JSON-LD name renamed to
  "3D & AI Visuals & Renders in Johannesburg" to match the menu (owner).
  The browser-tab title (metadata) is unchanged. Backup: 3d-page-v4.tsx.bak.
- 2026-11-28: Who We Are copy brought in line with the site. Bio is the
  owner's wording, in one voice ("we" for the studio, Ruan by name; "comes
  with me" became "comes with us"): services named as the pages are
  (websites, digital products, AI agents and automation, 3D renders and AI
  visuals), "first sketch to launch". "One Set of Hands" also says "to
  launch"; "in house" -> "in-house" twice; meta description rewritten.
  Toolkit Workflow "Visualise" now lists Blender, 3ds Max, Higgsfield (Nano
  Banana Pro and Seedance run inside Higgsfield; five tools wrapped).
  content.ts service title "3D, AI Visuals & Renders" -> "3D & AI Visuals &
  Renders" to match the menu. Backups in backup/before-about-copy-2026-11-28/.
- 2026-11-28: 3D showcase: the sculpture still (Bubble-gum bust) now shows
  under the AI visuals tab (owner). Its Type stays "Product still", as it was
  made in Blender; the tab filter takes that kind too. Tabs: All 15,
  Interiors 6, AI visuals 9. Backup: render-showcase-v5.tsx.bak.
- 2026-11-28: 3D showcase: "Mantis, up close" (video) is now card 1 and
  Open-plan living card 2; the rest keep their order. Backup: 3d-page-v3.tsx.bak.
- 2026-11-28: 3D showcase: "Exterior & product" tab removed (owner); it held
  only the sculpture still, which stays under All. Tabs: All 15, Interiors 6,
  AI visuals 8. Backup: render-showcase-v4.tsx.bak.
- 2026-11-28: 3D showcase: Rooftop terrace, Bedroom and pool and Coffee
  table styling relabelled "AI visual" (owner), so tabs now read All 15,
  Interiors 6, Exterior & product 1, AI visuals 8. Gap between the filter
  tabs and the stack 32px -> 48px (64px from sm), so the stacked cards behind
  no longer crowd the tabs. Backups: 3d-page-v2 and render-showcase-v3 .bak.
- 2026-11-28: 3D showcase panel: the numbered list of titles is removed
  (owner), and the details panel is centred on the card stack (lg:self-center;
  measured 2px off at 1440). Backup: render-showcase-v2.tsx.bak.
- 2026-11-28: 3D showcase fixes. The stack is bigger: the gallery band is
  now max-w-7xl and the panel 16rem (18rem from 2xl), so the stack is 912px
  at 1280 and 992px at 1440 (it was 896). Panel sync re-checked from a fresh
  load (Next, list jump, filter); the owner's out-of-sync view was a stale tab
  after a dev server restart. "Made with" row added to the panel: tool chips
  plus the owner's sentence per piece (`made` in 3D page.tsx, from the
  owner's list). Backups in backup/before-render-showcase-2026-11-28/.
- 2026-11-28: 3D page Selected Work rebuilt as a showcase (owner's pick A + C,
  services/render-showcase.tsx): filter tabs (All, Interiors, Exterior &
  product, AI visuals, with counts; one sideways row on phones), the card
  stack, and a details panel (number, title, description, type) that follows
  the front card, over a clickable list of every piece (desktop). Stack now
  controlled (render-gallery.tsx active/setActive). Backups in
  backup/before-render-showcase-2026-11-28/.
- 2026-11-28: Home How We Work: the "How long does a website take?" answer
  (repeated the Web Design page word for word) replaced by one line linking
  to /services/web-design-and-development#how-long-it-takes. Its FAQ markup
  moved off the home page onto the Web Design page (now 4 questions: cost,
  where, who, how long). timeAnswer in lib/answers.ts is now unused.
  Backups in backup/before-home-timeline-2026-11-28/.
- 2026-11-28: Home What We Do cards lifted: the stack column no longer gets
  a top padding of 30% of the router height (was ~218px at 1440x900, ~282px
  of empty page under the label). Cards now start 64px under the label and
  still pin at the same height beside the router (services-stack.tsx).
  Backup: backup/before-remove-services-2026-11-28/services-stack-before-lift.tsx.bak.
- 2026-11-28: Mantis Studio case study: "14 pages" -> "13 pages" (Scope fact
  and outcome line), after /services was removed.
- 2026-11-28: /services removed (owner: it repeated the service pages).
  308 redirect /services -> /#services (home What We Do, new id).
  Repointed: site menu, footer, 404 and the service pages' Services label
  to /#services; nav dropdown "All services" removed; home "Full
  breakdown" now "Web Design & Development ->"; sitemap entry and cable
  preset removed. Hero, Switch it on film and stills kept for social in
  social/services-page/ (README lists what is where); exploded diagram and
  Switch it on components kept in src. Page backed up in
  backup/before-remove-services-2026-11-28/. Production build passes.
- 2026-11-28: Moved from the Services page (still on it too until it is
  removed): the Also Available field cards now sit above "What this
  covers" on Quality & Delivery (services/also-available-cards.tsx, new
  ServiceDetail `overview` prop); the pricing / where / who FAQ markup now
  also on Web Design & Development, built from that page's visible text.
  Backups in backup/before-move-cards-faq-2026-11-28/.
- 2026-11-28: Product & UX project cards (work-grid.tsx) now show an overview
  only: name, a plain one-line summary with no figures (blurbs rewritten in
  case-studies.ts), then client and timeline on a hairline in the case study
  header's mono style, and View case study. The outcome stat (e.g. ~60%
  navigation depth) is gone from the cards; figures stay in the case
  studies. Card sizes unchanged. Backups in
  backup/before-card-overviews-2026-11-28/.
- 2026-11-28: Service page text rebuilt as chapters (owner's pick A + C).
  From lg a sticky index (services/chapter-index.tsx) lists the chapters,
  highlights the one being read and fills a green cable line dot to dot;
  clicks glide there via Lenis. Each chapter (services/service-chapter.tsx):
  numbered small heading, first sentence as a large word-by-word lead, rest
  as body, items as hairline cards, optional tag chips (Answer.tags: Built
  with on Web, Who we work with in sharedServiceSections), steps as numbered
  rows. Copy unchanged. All five service pages use it; the AI flow widens
  over the index from lg. Backups in backup/before-chapters-2026-11-28/.
- 2026-11-28: Service cards restyled to Brilean's card (measured off
  brilean.com): flat page-colour card, 1px grey border, 16px radius, 24px
  padding, no shadow, bare 40px grey icon, 28px light title. Home stack and
  Services page labels both use it. tsconfig now excludes backup/ (old
  .tsx snapshots were type-checked and would break next build). Backups in
  backup/before-brilean-cards-2026-11-28/.
- 2026-11-27: Product & UX hero v5 (two androids, hf_..._122101) and Quality
  hero v2 (cleanroom, hf_..._122640) placed; previous exports backed up in
  backup/before-search-fixes-2026-11-27/heroes-v4-v1/.
- 2026-11-27: Service heroes placed: Product & UX (robot workshop, v4), AI
  Agents (LED wall), 3D (visor), Quality (1960s technicians, v1); exported
  with sips from image-src/service-heroes/. Glass routers placed in each
  title band, a different spot per page (ServiceDetailPage `router` prop:
  side + column classes): Web 4 bottom right, Product & UX 9 top left, AI 6
  small top right, 3D 7 wide top right, Quality 8 bottom left. Wall graded
  to Mist and port measured by scripts/prepare_router_still.py; each
  page's cable now starts at its router's port (presets.ts).
- 2026-11-27: Quality page copy from the owner's LinkedIn approved and
  applied (no former employers, clients or named projects).
- 2026-11-27: Four new service pages (product-and-ux-design,
  ai-agents-and-automation, 3d-ai-visuals-and-renders, quality-and-delivery)
  in the Services dropdown and sitemap; all five service pages now have a
  top-edge cable into the footer server (presets.ts).
- 2026-11-27: Nav reordered (user's call): WEB DESIGN · SERVICES ▾ · WHO WE
  ARE · PORTFOLIO ▾. New Services dropdown (site-nav-services.tsx): main
  service, core, also available, all services; non-web services jump to
  /services#core-services and #also-available. Site menu and footer say
  "Web Design" too. Web Design page: boxed Services label, scrambled title,
  scroll-reveal intro, Services contact card replaces the "Start a project"
  text (one contact block per page).
- 2026-11-27: Owner-approved copy rewrite (lib/answers.ts): new page intro on
  /services/web-design-and-development, price answer as a starter/custom list
  plus hourly-rate line, new "What a custom website includes" list, locations
  now "UK, Europe and the United States" everywhere. Backups in
  backup/before-search-fixes-2026-11-27/*-before-rewrite.*.bak.
- 2026-11-27: Two hero stills placed (owner generated them on Higgsfield;
  sources in image-src/web-dev-hero/ and image-src/home-three-screens/,
  web sizes 900/1440/2560 in public/services/web-design-and-development/
  and public/home/three-screens-*). Split LED wall is the hero of
  /services/web-design-and-development (ServiceDetailPage `hero` prop,
  same LiquidImage band as Services); the three-screen wall is a
  full-width lazy band after The Approach on the home page
  (components/home/three-screens-band.tsx). Known flaw: the tiny vertical
  corner text on the three screens is garbled, only a few px tall on the site.
- 2026-11-27: Search fixes C1 to C5 and C12 (search-work/changes.json,
  owner approved). One plain-text page /services/web-design-and-development
  (merged from the two separate pages at the owner's request;
  components/services/service-detail.tsx); checked at 375px wide;
  price, where-we-work and who-we-work-with answers on Services; timeline
  answer under How We Work on the home page; all copy in lib/answers.ts.
  "There's no fixed package here." removed from the home closing line;
  sitemap lists the new page. Backups in
  backup/before-search-fixes-2026-11-27/. Not deployed yet. Open: nothing
  on the site links to the new page yet (sitemap only), and it has no
  hero still like Services and Who We Are.
- 2026-11-13: iPhone native-feel pass. Custom :hover CSS (footer sweep,
  contact ripple) gated to (hover: hover) and (pointer: fine); scramble
  links react to mouse pointers only; home hero min-h-svh; per-page
  theme-color (Mist, black on Services / Who We Are); controls not
  long-press selectable; text-size-adjust 100%. Edge to edge:
  viewport-fit=cover, section gutters now `px-gutter` (gutter + side
  safe-area inset), nav `.site-nav-frame` clears notch/top inset, footer
  bottom clears the home indicator. Added home-screen app support
  (layout.tsx metadata.appleWebApp: capable, black-translucent status bar,
  title; apple-mobile-web-app-capable added by hand since this Next
  version's appleWebApp.capable only emits the unprefixed
  mobile-web-app-capable tag) so a home-screen launch runs standalone with
  the existing nav/footer safe-area padding applying to its status bar and
  home indicator. Needs a check on a real iPhone (portrait + landscape,
  and once added to the home screen).
- 2026-10-04: Two portfolio PDFs replace the single 50 MB portfolio.pdf
  (public/portfolio/: Selected work, 16 pages; Full portfolio, 40 pages;
  list in lib/content.ts PORTFOLIOS). Nav bar "Portfolio" is now a button
  opening a dropdown with both (site-nav-portfolio.tsx; one dropdown open
  at a time); the four-square menu has a Portfolio section; footer Studio
  column lists both; About's link opens the full one. PDFs open in a new
  tab; /portfolio.pdf 308-redirects to the full version (next.config.ts).

- 2026-09-23: Full palette switch to the brand sheet: White main, Black
  and Grey primary, Scarlet accent, Bunker for small dark sections
  (tokens and contrast notes in `src/app/globals.css`).

- 2026-09-23: Frosted glass cards (lib/glass.ts) on How We Work.
- 2026-09-23: Folder cards replaced by the spec plate system
  (components/spec-plate.tsx): Services "Also Available", Our Values,
  Services "Let's talk", contact buttons, Services layer briefs, and the
  home services stack (slim plates, Customized as the one Bunker plate). Footer
  card dropped (content sits on the Bunker band with corner screws).

- 2026-09-23: Palette switched to the "Collector" sheet: White #F1F1F1 and
  Black #111111 primary, Red #E93F30 and Stone #E3DCD6 accents (replaces
  the Scarlet / Bunker / Grey pass).

- 2026-09-25: Home hero film "Specimen" live in the hero
  (components/home/hero-film.tsx): 13 Seedance 2.0 clips made on
  higgsfield.ai from the user's 12 stills, cut by scripts/assemble_hero.swift
  (hero-film/edit.json), compressed by scripts/compress_web_video.swift into
  public/hero/ (16:9 1080p 7.2 MB, 9:16 720p 3.9 MB, plus posters).
  Slowed twice the same day at the user's request: 17s -> 23.2s -> 27.3s;
  shots now play at about 1.5-2.2x (human shots slowest), the earlier
  edits kept as hero-film/edit-17s.json, edit-23s.json and edit-27s.json.
  Shot 13 (spark to black) dropped at the user's request: it started on the
  same still as shot 12. Shot 12 now holds 2.8s and fades to black
  (edit.json fadeOut 0.8s) before the loop; film is 25.8s, 12 shots. Muted
  loop, portrait screens get the 9:16 crop, pause button (WCAG 2.2.2),
  poster only under reduced motion. Replaces the halftone dot placeholder.
  Storyboard, prompts and voiceover in docs/hero-film-prompts.md.

- 2026-09-26: Intro loader live (components/intro-loader.tsx), after
  onoera.com: brand-green Nano Banana Pro stills flash one at a time
  (400 ms each; 280 ms was too fast to register every frame) in a small centred square on pure black, then the overlay
  fades out over the site. It plays on the first visit of a tab session.
  A pre-paint gate script (lib/intro-loader.ts, in app/layout.tsx) skips
  it on repeat visits and under reduced motion; noscript hides it.
  Sources: 4096px PNGs in loader-src/ (git-ignored). Export them with
  `python3 scripts/prepare_loader_images.py` to public/loader/*.webp
  (480px, about 20 KB each). Order: cell, mantis face, butterfly, head,
  heart, bottle.

- 2026-09-27: Who We Are hero live (src/app/about/page.tsx): the 21:9
  lightbox cube still ("Who We Are" + Mantis Studio logo,
  docs/about-hero-prompt.md), laid out like the Services hero. Web
  exports in public/about/hero-{900,1440,2560}.jpg; the full-size PNG is
  in image-src/about/ (git-ignored).

- 2026-09-27: Final logo in the nav bar (components/site-nav.tsx),
  replacing the "Mantis Studio" text: the white SVG
  (public/brand/mantis-studio-white.svg, 41px tall), since the bar is
  dark on every page. The black version is in public/brand/ for light
  surfaces. Both copied from Downloads/MANTIS STUDIO/FINAL LOGO DESIGN
  with their embedded metadata stripped (20 KB -> 11 KB each).

- 2026-09-27: Toolkit & Roles on Who We Are is now a clickable lightbox
  (components/about/toolkit-lightbox.tsx + toolkit-screens.tsx): a blank
  warm off-white lightbox render (image-src/toolkit/, web copies
  public/about/toolkit-*.jpg) with live HTML screens bent onto its front
  face by a CSS matrix3d (lib/perspective.ts; corners from an edge scan).
  Click, Enter/Space or the arrow keys cycle Start -> Tools (3x3 logo
  grid) -> Workflow (5 stages with their tools) -> Positioning; each
  change dips the face light once (globals.css lightbox-flicker, WCAG
  2.3.1), reduced motion swaps instantly. Phones crop in to the face.
  Content in lib/content.ts (toolGroups, workflowSteps; `tools` removed).
  Logos: Simple Icons SVGs in public/brand/tools/. Same day: 3ds Max
  replaced by Webflow (grid regrouped: Design & 3D / Build / Code & AI);
  the Webflow and Higgsfield marks were cut out of the user's app-icon
  renders as one-colour alpha PNGs (originals in image-src/toolkit/logos/).
  Later: the "Claude Code" second line was dropped (the tile just says
  Claude) and every tool row has a fixed 68px height, so the three
  columns' rows line up (the taller Claude tile had pushed Higgsfield
  down). The Tool type's `detail` field was removed with it.
  Affinity mark replaced with the user's new "a" logo (cut out of their
  green app icon as a one-colour alpha PNG, public/brand/tools/affinity.png;
  original in image-src/toolkit/logos/affinity-app-icon.png); the old
  Simple Icons affinity.svg was deleted.

- 2026-09-27: Footer redesigned after the user's reference
  (breathing-footer.framer.website), components/site-footer.tsx: white
  logo + tagline + green "Let's talk" pill, three columns (Studio /
  Connect / Info) with green mono labels, divider + copyright bar, three
  slowly drifting green glows behind it (footer-glow in globals.css, off
  under reduced motion), and a rounded top edge on the band
  (machine-bay.tsx BAND_EDGE). Replaces the spec-plate screws, "Module //"
  labels, glyph cloud and icon buttons. Lightbox server moved right
  (frame left 36 -> 42%: box at 61-77% of the band).
  Audit pass (same day, ui-ux-pro-max + live measurements of the
  reference at 1440px): content top-aligned 64px into the band (was 241px
  down) with the copyright bar pinned to the floor; 48px sides; 14px
  links 38px apart, 12px labels; 40px rounded-rect button; 48px logo;
  "Info" column removed (it mixed a link with plain text): Privacy,
  Johannesburg and the live clock now sit in the bottom bar, and the
  duplicate "Built to outlast time" line is gone.
  Same day: the dotted glyph cloud beside the home contact block is gone
  (components/glyph-cloud.tsx deleted, no other users), and the footer
  band has a plus-mark grid after grid-background.framer.website
  (components/cables/footer-grid.tsx): marks every 60px at 15% white,
  brightening within ~115px of the pointer; one canvas, faded out around
  the machine's zones so it never prints over the lightbox.
  Then: "Let's talk" button and the Connect > Email link removed (the
  contact block above already covers email and WhatsApp); the grid also
  clears the band's text, links and icon buttons (no plus through a
  word); the home contact block now shares the footer's 48px left edge.
  Later the same day both background effects were removed by request:
  the plus-mark grid (components/cables/footer-grid.tsx deleted) and the
  drifting green glows (footer-glow CSS removed). The footer is plain
  black; the layout, rounded top edge and lightbox are unchanged.

- 2026-09-27: Liquid colour reveal on the Services and Who We Are heroes
  only (not home), after liquidimage.framer.website:
  components/liquid-image.tsx + lib/liquid-gl.ts. The hero photo sits in
  greyscale. Rebuilt the same day to match the reference's actual
  behaviour (its component read from the live site): hovering floods the
  photo with colour in a soft ellipse that grows from the pointer over
  650ms (easeInOutCubic) until it covers the whole image and drains back
  on leave, while the pointer and its last 8 positions bend the photo
  with ripple rings (live page settings: strength 0.03, speed 0.14).
  Colour flash on load fixed: the <img> is greyed by CSS from first paint
  (.liquid-image in globals.css, same luminance weights as the shader),
  so the canvas takes over invisibly; data-liquid="off" restores colour
  if WebGL fails. Also fixed a reversed smoothstep (undefined in GLSL,
  returned 0 on this GPU). The real <img> stays underneath (LCP, alt
  text, srcset); touch devices and reduced motion keep the colour photo.

- 2026-09-27: Text effect replaced sitewide with a scroll-driven
  typewriter after typewritertext.framer.website
  (components/scroll-reveal-text.tsx, same component name, so all five
  sections switched: home Positioning, Services preview, Who We Are
  teaser, contact heading, and the Who We Are bio). Characters type in as
  the text scrolls from 88% to 18% of the viewport (slow pace; scrolling
  back un-types), the newest 4 glow brand green and fade into the text
  colour, and a translucent green block cursor marks the next character;
  a finished line settles fully into the text colour. Untyped characters
  are transparent from first paint ([data-typewriter] in globals.css, no
  flash, layout never shifts); noscript and reduced motion show the text
  at once. The small kicker scrambles (ScrambleInText) and nav hover
  scrambles are unchanged.
  Fix pass (same day): scroll now only *starts* the typing (at 82% of the
  viewport); it then types on its own at a steady 42ms per character
  (capped at 7s per block). The scrubbed version could never finish text
  near the page end (the home contact heading stopped at "spe") and made
  the long Who We Are bio type as fast as the reader scrolled. Sibling
  typewriter blocks type one after another (the bio's two paragraphs),
  and only the block that is typing shows a cursor. Footer: rounded top
  edge + hairline removed (the page background showed at the corners);
  the band is now a plain black continuation of the section above.

- 2026-09-27: Who We Are "Our Values" rebuilt after brilean.com's Our
  values (components/about/values-list.tsx; the spec-plate card grid,
  values-grid.tsx, deleted): three centred headings between thin rules on
  the black section. Hover, focus or tap opens a row: it turns brand
  green (colour 0.4s), its rule turns green and reaches wider, the row
  gains height (0.6s, cubic-bezier(0.645,0.045,0.355,1)), the existing
  animated Lottie icon tile fades in on the left and the brief slides
  open on the right (downward on phones). One row open at a time; closed
  rows collapse to heading height. Headings are buttons with
  aria-expanded; reduced motion drops the transitions.
  Then: section moved to the off-white (bg-background) and the dark green
  tile behind each icon removed, so the icon shows bare. The Lottie icons
  were regenerated in brand ink #276941 (scripts/gen-lottie-icons.py
  COLOR; the old pale green only read on a dark ground) and lost their
  glow; open rows take brand ink (bright brand green is only 2.4:1 on
  off-white). LottieIcon's setState-in-effect lint error fixed along the
  way (useSyncExternalStore).
  Then (user's choice): the open row's heading, icon and rule are deep
  terracotta #B0492A (--terracotta / text-terracotta in globals.css,
  4.9:1 on the off-white) instead of brand ink; icons regenerated in it.
  Scoped to this one interaction, not a second brand accent.
- 2026-09-27: Who We Are: the black strip between Our Values and the
  Toolkit lightbox is gone. The "Toolkit & Roles" label now sits over the
  photo's dark ceiling (absolute, top left, pointer-events off) instead of
  in its own padded band, so the photo starts right under Our Values.
  "Download the portfolio" moved onto the photo's bottom-right corner,
  mirroring the label (same content column, 28px up on desktop / 20px on
  phones), in a dark blurred pill because it sits on the lit floor; the
  black band below the photo is gone, so the footer follows it directly.
- 2026-09-27: Nav bar re-matched to tux.co (components/site-nav.tsx,
  re-measured live): the logo is replaced by the text "MANTIS STUDIO" in
  the nav's mono type (plain, 5px 0 padding, no hover pill, as the
  reference's brand); Contact removed from the bar and the phone menu
  (Portfolio, Services, Who We Are remain). Fill is now the reference's
  neutral grey rgba(61,61,61) at 0.72 (theirs is 0.4 over video; raised
  so white text holds ~4.7:1 over the off-white sections). Size, shape
  and blur were already the reference's and verified again: 684x59 at
  1440 (47.5vw), 15px padding, 10px radius, 30px blur, 15px from the top.
- 2026-09-27: Home "What We Do" desktop layout (services-stack.tsx,
  services-preview.tsx): the 50/50 grid with 480px cards centred beside
  the router left dead space on both outer sides. Now the cards column is
  up to 42rem (672px) and flush with the content column's left edge (under
  the kicker), and the router sits flush right (at 1440: cards 144-816,
  router 872-1296; it was 748-1179). Six of seven briefs fit on one line
  (Agentic takes two). The cable still leaves from the router's port.
  Phones unchanged.
- 2026-09-27: Home "How We Work" intro line (how-we-work-preview.tsx)
  raised from a 16px, 60% caption (~4.1:1, ~95 characters a line) to a
  lead line: 20px / 24px, 80% ink (~9:1), max-w-3xl, text-balance. It sits
  one step under the page's 24-30px statements; at 1440 it breaks into
  two even lines (685 / 755px).
- 2026-09-27: Home "Who We Are" rebuilt on the user's garage photo with
  the green lightbox (image-src/home-who-we-are/: the original with
  "DESIGN STUDIO" and a blank-face edit; the blank one is exported to
  public/home/who-lightbox-{900,1440,2560}.jpg). The box's lettering is
  live HTML bent onto the face with matrix3d (role-lightbox.tsx), in
  Roboto Slab ExtraBold (lib/fonts.ts `slab`), sized to fill the render's
  block (DESIGN STUDIO fits at 205px vs the render's ~208) and shrinking
  for longer roles. Clicking the box flickers and steps DESIGN STUDIO ->
  the six roles -> back; each role tag is a button (aria-pressed) that
  puts its role on the box, lit green; clicking a lit tag returns to
  DESIGN STUDIO. From xl the quote sits on the dark wall left of the
  pillar and the roles on the curtain right of it (white text >= 15:1
  there), the story link bottom right in the dark pill; below xl the
  photo is cropped around the box (1000px stage) with the text under it.
  The section is the home page's black closing section.
- 2026-09-27: Who We Are lightbox hint moved onto the photo, above the
  box: a dark blurred "Tap the light" pill with a small down arrow on the
  face's centre line, nodding 4px (hint-bob in globals.css, still under
  reduced motion). The pill slides left only when it would touch the
  "108" plate (stage container query), so it clears it on every crop.
  The tag heading now reads "Or pick a role".

## Open
- 2026-09-26: **Intro loader slot 04 (prosthetic fist)** still to be
  generated. Drop it in as loader-src/04-fist.png, re-run the export
  script and add "/loader/04-fist.webp" to FRAMES in
  components/intro-loader.tsx.
- 2026-09-26: **Logo exploration, round 2** (docs/logo-concepts/round-2/,
  run `python3 docs/logo-concepts/round-2/build.py`). Eight monochrome
  concepts, none using the M (round 1 in docs/logo-concepts/ covers the M
  marks): A Tilt, B Sense, C Pixel, D Facet, E Strike, F Rig, G Pointer,
  H Pose. Brief: abstract mantis hint; precision, design + dev + 3D, and
  agentic ideas. **Rejected** (as was round 1): too icon-like, mantis too
  abstract, wrong style, too many ideas.
- 2026-09-26: **Logo exploration, round 3** (docs/logo-concepts/round-3/,
  run `python3 docs/logo-concepts/round-3/build.py`). An "M." lettermark on
  the 45° block construction of the user's reference 1, plus a matching
  45° MANTIS.STUDIO wordmark. Five options vary only the full stop (the
  compound-eye nod): A Pupil, B Bulge (heavy fused M), C Round, D
  Ommatidium, E Raised (lighter M, separate stop). Superseded by round 4.
- 2026-09-26: **Logo exploration, round 4** (docs/logo-concepts/round-4/,
  run `python3 docs/logo-concepts/round-4/build.py`). Plain stacked
  "Mantis / Studio" wordmark in Switzer Bold (after the user's Shadow
  Studio reference) + a one-eye mantis-face symbol: A Profile, B Block,
  C Banded, D Dome, E Lens. Waiting on the user's pick, then refinement,
  colour, outlined wordmark SVG and the 3D presentation.
- 2026-09-26: **Later (user):** give the mobile menu the same four-square
  icon hover animation as the desktop nav (squares pull to the centre over
  the pill), components/site-nav.tsx.
- 2026-09-26: **Cables and machines rework (user plan).** Three cables
  instead of seven. Each cable starts at its own unique router/connector
  machine placed somewhere on the page and runs down to the new server
  in the footer (green acrylic server cabinet, docs/machine-prompts.md
  Direction 6, three ports on top). Same idea on Services and Who We Are
  (three routers each). Order: server first (still + 5s loop), then the
  routers (the user will supply references; each needs a Nano Banana Pro
  still and a short Seedance clip). Then: machines.ts server ports,
  presets.ts down to three cables, router placement per page.
  - 2026-09-26: Server DONE: green cabinet live (public/machine/server-*,
    old Direction 5 server removed), 3 port openings measured into
    machines.ts, bay supports the 4:3 frame.
  - 2026-09-26: Presets DONE: three cables per page, one per server port
    (still dropping in from the top edge until the routers exist).
    Next: router references from the user; regenerate the cabinet with
    new handles (paused by the user, design and method not chosen yet).
  - 2026-09-26: All three router renders made (Downloads/MANTIS STUDIO/
    Router Connector Generations: 064220/064733 = Router 1 mantis copier,
    065946/070532 = Router 2 lungs, 073608/074034 = Router 3 heads).
  - 2026-09-26: Router 1 LIVE on home only, right of What We Do (cards
    moved to the left column). Home preset is now one cable starting at
    its port (presets `start: { router }`), nothing above it, into the
    server's right port. Clip cropped + graded to #F7F1ED by
    scripts/prepare_router_video.swift (public/router/). Router is sticky
    beside the card stack until Customized settles (lg+); it draws its own
    plug + hanging tube, and the page cable picks up at its column's
    bottom ([data-cable-source]). ServicesStack sizes the router column
    so the router releases on the same scroll as the cards (sharedEnd).
    Only ONE router per page: Router 2 -> /services, Router 3 -> /about.
  - 2026-10-03: tablet cable loop fixed. Below lg the pavilion frame is
    88% wide (Frame.narrowWidth), opening a lane on its right, and a hard
    zone on the floor under the cube stops cables running in underneath
    and hooking back. Verified on /, /services, /about at 375, 800 and
    1440: 0 crossings, 0 kinks, 0 hook points.
  - 2026-10-03 (review): footer compacted + pavilion joins reworked.
    Footer: brand + link columns share one row from lg (was xl), content
    narrowed 64vw -> 54vw, tighter gaps/padding: 892 -> 699px tall at
    1130px. Frame now width 38 / left 54 (cube ~58-86vw). Joins moved to
    frame x 80.94% (tubes still apart, rising 16deg); site cables arrive
    along that angle (machines.ts joinAngle -> route.ts endDir); render
    tube tails past the joins shaded out (tailShade); "bend room" hard
    zone above the joins for a wide sweep. Outbound risers are now
    parallel offsets of the page's own cable (cable-harness.tsx
    parallelRiser): verified 0 crossings / 0 kinks on /, /services,
    /about at 1440. Below lg the video's bottom edge fades (88%).
  - 2026-10-03: Server REPLACED by the Direction 8 glass-block pavilion
    (user's clip hf_20260930_074148; originals in image-src/footer-pavilion/,
    old lightbox files archived in image-src/footer-server/). Clip isn't a
    seamless loop (cool white -> warm green), so public/machine/
    pavilion-rest.mp4 plays it forward then backward (10 s, 4.5 MB,
    scripts/boomerang_loop.swift); poster = frame 0. Joins re-measured at
    x 88.13%; frame narrowed to width 36 / left 62 so the cube (~65-92vw)
    clears the footer links (end 64vw). OPEN: confirm the forward-backward
    loop reads well, or regenerate a clip that ends where it starts.
  - 2026-09-27: Server REPLACED by the Direction 7 green lightbox (logo,
    "Built to outlast time.", "DESIGN STUDIO"; docs/machine-prompts.md).
    Clip hf_20260926_220857 -> public/machine/server-rest.mp4 (1.4 MB),
    poster = frame 0; originals in image-src/footer-server/ (git-ignored).
    No top ports any more: the render's three green cables leave the frame
    at the right, and each site cable now comes in from the right and
    joins one end to end (machines.ts `approach: "right"`, no ferrule;
    risers curve in the same way). Sides feathered (`feather: "sides"`)
    because the floor glow reaches the frame edges; joins sit at 89.93%
    of the frame, just inside the fade. Frame moved to left 36%.
  - 2026-09-26: NAMING: user's "connector 2" = the three heads (docs
    "Router 3"), code id router-2, on /services; the lungs become
    connector 3 for /about.
  - 2026-09-26: Router 2 LIVE on /services, left of the layer stack; the
    stack keeps briefs in its right rail at all widths (LayerStack
    `rail`). One cable to the server's LEFT port. STILL ONLY: the clip
    (074034) pushes the camera in after ~1.8 s and plugs a black cable
    into the port. Needs a locked-camera regeneration, then run
    scripts/prepare_router_video.swift (wall gradient: the still was
    flattened with a quadratic fit, a clip needs the same).
  - 2026-09-26: Router 3 (lungs, clip 070532) LIVE on /about, right of
    the bio (bio left-aligned from lg; router below the bio on phones).
    One cable to the server's MIDDLE port. Ports now: home = right,
    services = left, about = middle. Routing: curves pinned to the
    straight port exit / socket approach (route.ts smooth), no hooks.
    Footer: every page shows all 3 server cables. The page's own cable
    runs up to its router; the other two are fixed "risers" that rise
    out of their ports, fan outward and fade out above the server
    (cable-harness.tsx outboundCables + cable-drawing.tsx fade masks),
    drawn in their own page's colour and slug pattern. Privacy: no
    cables at all (preset `outbound: false`), server unplugged.
  - 2026-09-26: Router 2 now ANIMATED: a 2 s loop built from the clean
    first 36 frames of clip 074034 (frames 30-35 crossfaded into 0-5,
    15 fps, wall flattened per frame), scripts/encode_frames.swift.
    Optional: a regenerated connector 2 clip with a locked camera would
    allow a longer loop than the current 2 s.
    Next: user shows
    where Router 2 goes (middle port), then Router 3 (left port).
- 2026-10-04: **9:16 social cut re-framed and marked final** (user: "do
  1-3"). Shot 8 (circuit ring) pushes in past the narrow centre crop, so
  the vertical cut alone ends it at clip 3.5s (edit-social.json
  `"vertical": {"end": 3.5}`, read by assemble_hero.swift); 2.0s on
  screen, now 1.15x instead of 1.9x. 9:16 caption baseline 470 -> 600px
  (burn_captions.swift), clear of a long Reels/TikTok post caption.
  Shot 11 (pixel hands) kept: the centre crop already lands on the
  fingertips. Previous file kept as social-9x16-final-2026-09-28.mp4.
  Still open: the user's listen-through notes (item 3).
- 2026-09-28: **Hero film social versions: first full cut, awaiting the
  user's review.** hero-film/export/social-{16x9,4x5,9x16}-final.mp4 (28.8s):
  new elder narrator (vo-elder-dry3-clean.wav, background removed with
  Demucs), synthesised sound design and mix by
  scripts/build_social_audio.py, captions burned in by
  scripts/burn_captions.swift, and the edit in hero-film/edit-social.json
  (web edit with the eye macro held 3.0s for a longer pause after "The
  mantis doesn't rush.", plus a 2.8s black tail; "Mantis Studio" plays on black).
  Rebuild: run build_social_audio.py, then for each frame
  assemble_hero.swift edit-social.json (--feed / --vertical) and burn
  captions. Open: the user's listen-through (line mapping, "It waits",
  effect timing); social-16x9.mp4 (2026-09-25, old voice) is superseded.
- 2026-09-23: **Footer + cables style (flagged open by the user).** Decide
  the right look for the footer area and how the cables display there,
  running into the machine section below it. Includes: the cables' look
  where they cross the footer and meet the machine, the machine choice
  (robot live; pod re-staged on the light studio in progress, see
  `docs/machine-prompts.md` "Direction 1b"), and cable fit on phones
  (the machine is small at 375px wide).
  - 2026-09-24: Server core is now the live machine, in a section above
    the footer, placed bottom left. The render has 7 port caps with tubes
    already in them, so the site cables land on the cap tops.
  - 2026-09-24: Footer redesigned: the footer IS the machine band now
    (SiteFooter passes its content into MachineBay, which renders the
    <footer>). Server in the bottom right corner, footer content in the
    black space on its left; Contact section is pure black too. Phones:
    machine on top, footer content under it.
  - 2026-09-24: Footer content now on the Contact grid (wordmark under
    Email, pages list under WhatsApp, all left aligned), divider lines
    removed, gap to the buttons shortened. Cursor dot-field effect removed
    site-wide (dot-field.tsx deleted); replaced on the contact/footer black
    by a faint static glyph cloud (components/glyph-cloud.tsx).
  - 2026-09-24: Footer pure black on every page; all footer content in one
    left column (pages list under the wordmark), checked clear of the
    machine from 1024 to 1920px.
  - 2026-09-24: Footer text moved to the page's left gutter (40px);
    glyph cloud opacity 0.13 -> 0.24; footer cloud sits in the gap left
    of the machine (hidden 1024-1279px where the gap is too narrow).
  - 2026-09-24: Spider robot clip loops in the footer's bottom strip
    (components/footer-spider.tsx, public/footer-spider.mp4 = 960x540
    export). Used as generated: it walks right, jumps, walks back; it does
    not enter from the screen edge. A purpose-made wide clip (enter from
    the left edge, jump mid-way, turn, walk out) would match the brief.
  - 2026-09-24: Footer band now ENDS at the social row (48px padding
    below it). Copyright / Privacy Policy / clock sit beside the social
    icons. Home's contact CTA moved INTO the footer band (MachineBay
    `lead`, home only) so the server rises beside it; other pages get the
    spare black above the footer text. Spider walks behind the footer
    text (z -5, 60% opacity, text shadow on the column).
  - 2026-09-25: Spider bigger (580px frame, 90% opacity); clip re-exported
    at 720p trimmed to 0.32-7.68s to remove the ~0.35s still holds at each
    end that stalled the loop. Footer link hover: no black text shadow on
    the red hover label. Privacy Policy moved into the pages list.
  - 2026-09-25: Spider anchored to the footer bottom, walking level with
    "Come follow our journey". Last section on Services / Who We Are /
    Privacy is pure black (lib/kicker.ts closingSectionClass) and the dark
    band before it on Services / Who We Are went #111 -> #000, so each
    page ends in one continuous black field into the footer.

- 2026-09-27: Services layer-stack section, desktop layout pass
  (ui-ux-pro-max review): router centred on the stack (lg:self-center,
  was riding ~128px high), "Hover a layer" hint centred on the stack's
  axis, brief connector dot tightened to the diamond tip (59px -> 25px)
  with a longer line, right column uncapped so the row fills max-w-6xl
  evenly (right slack 53px -> 19px). services/page.tsx, layer-stack.tsx.
  Hint copy then changed to "Explore each layer" (device-neutral).
- 2026-09-27: "Also Available" redesigned from spec plates to black field
  cards after the user's reference (tall dark cards, index tag, thin-line
  graphic, label + one line). Section moved from black to off-white so
  the cards read as objects. services/field-card.tsx +
  field-graphics.tsx (PhaseLine / InspectionField / ClauseLines = ISO 9001
  clauses 4-10), hover motion in globals.css; service-plate.tsx removed.
  Hover motion not verifiable in the emulated pane (:hover never fires),
  check it by hand. Intro copy then widened from md to end exactly on
  the middle card's right edge, to balance the section.
- 2026-09-27: "Switch it on" section added on Services, between Also
  Available and the closing CTA (components/services/switch-on.tsx).
  Clip = hf_20260913_194929 (source copied to image-src/services-switch-on/;
  web encodes via macOS avconvert, no ffmpeg on this machine:
  public/services/switch-on-{1920,1280}.mp4 + poster/lit stills). Waits on
  frame 0; the pill plays it; at 4.2s (eyes flare, measured off the
  frames) a glow spreads and the statement fades in. Reduced motion or a
  refused play() shows the lit still. Statement copy "Switched on. Built,
  tested, signed off." is a placeholder until the user confirms it. Real
  playback not seen: the in-app pane is hidden, so Chrome pauses the video.
  Then made full bleed (no rounded frame): 21:9 edge to edge from sm,
  capped at 85svh (object position 42% 35% keeps the head), 4:3 edge to
  edge on phones; pill + statement stay on the page's content column.
  The page cable passes behind it (host layering, cables under content);
  not seen drawn in the hidden pane, check by eye.
- 2026-09-27: Black strip above the Switch it on video removed (section
  pt-0, no Reveal so its slide-up can't open a gap; glow clipped at the
  top edge). Closing CTA redesigned from the spec plate to a pure white
  (#FFFFFF) card in the field-card language (services/contact-card.tsx):
  "Next step" tag, SignalRings graphic (rings from a green point, ripple
  on hover), "Contact" bullet label, headline, ContactIcons. Note: the
  `white` token is the off-white, so pure white is a literal.
- 2026-09-27: Footer pass (breathing-footer reference, ui-ux-pro-max +
  impeccable review). Lightbox frame 54% -> 40% wide, anchored further
  right (joins ~92%), capped at 40rem (new Frame.maxWidth, machines.ts +
  machine-bay.tsx) so the band is 30vw / max 30rem: 583 -> 432px at 1440,
  778 -> 480px at 1920. Footer content moved onto the page column (left
  edge now matches every section), capped at 64vw; brand + columns side
  by side from xl (was 1360px); 44px link tap rows on phones. Glows,
  rounded top and "Let's talk" button deliberately NOT restored (removed
  by request earlier the same day).
  Follow-up: home ContactCta moved onto the same page column (was the old
  48px footer edge), so heading, buttons, footer logo and bottom bar all
  share one left edge (144px at 1440, 40 at 1024, 24 on phones).

- 2026-09-27: Favicon replaced (was the default Next.js/Vercel icon). From
  the shipped logo (public/brand/mantis-studio.svg), head only, #1E1E1E on
  a brand-green #53B154 tile: src/app/icon.svg (rounded tile),
  src/app/favicon.ico (48/32/16), src/app/apple-icon.png (180, square, iOS
  rounds it). Audit item 1 of 22 done.

- 2026-09-27: Link previews (audit item 2). Share image = Services hero
  cropped to 1200x630 (src/app/opengraph-image.jpg + twitter-image.jpg,
  with .alt.txt). layout.tsx: metadataBase https://www.mantisstudio.co.za,
  openGraph type/siteName/locale en_ZA, twitter summary_large_image. Pages
  keep their own title/description (verified per page). Production build
  passes; og:image resolves to the live domain there (dev shows localhost).

- 2026-09-27: Contact details updated (src/lib/content.ts, the single
  source): email -> info@mantisstudio.co.za (contact buttons + Privacy
  Policy request address), Instagram -> instagram.com/mantis_studio_design.
  WhatsApp (+27 82 300 7854) and LinkedIn unchanged, already correct.

- 2026-09-27: Audit items 3 + 4.
  3: home page h1 added (sr-only, in components/home/hero.tsx: "Mantis
  Studio: design and development studio in Johannesburg").
  4: Services 389px overflow on phones FIXED. Cause: the layer-stack rail
  briefs on phones (~179px slot) kept ServiceCard's 52px icon disc, so the
  text column was ~33px and "Development" etc. overflowed (also unreadable
  when tapped). ServiceCard got a `compact` prop (no disc below sm, tighter
  padding, text-base, overflow-wrap anywhere); layer-stack passes it for
  the rail. Now 375 wide, text column 113px; sm+ and the home stack
  unchanged.

- 2026-09-27: Audit items 5-9 (accessibility).
  5: small/secondary text floor = 70% black: "Explore each layer",
  home "01 / 07" counter (slash now aria-hidden), services-preview intro,
  How We Work step numbers, Privacy "Last updated", contact card labels.
  Re-audit: no contrast failures left (only the lightbox lettering over
  the render, a checker false positive).
  6: field-card + contact-card labels 10px -> 12px (text-xs).
  7: skip link ("Skip to content", .skip-link in globals.css) as first
  Tab stop; <main id="main" tabIndex={-1}>.
  8: mobile menu: focuses first link on open, Escape closes and returns
  focus to the toggle, tap outside the bar closes (site-nav.tsx).
  9: smooth-scroll.tsx renders no Lenis under prefers-reduced-motion
  (native scroll); not testable in the preview pane, code-checked.

- 2026-09-27: Audit items 10-15.
  10: src/app/not-found.tsx (site 404: "Error 404" label, "Page not found."
  h1, Back to home / See services); returns HTTP 404 + noindex.
  11: src/app/robots.ts + sitemap.ts (4 pages) on SITE_URL
  (new src/lib/site.ts, also used for metadataBase).
  12: headings: home/services/about kickers are real h2s now ("What We
  Do", "How We Work", "Who We Are", "Also Available"), sr-only h2 "Core
  services" on Services, About toolkit screen's duplicate h3 -> p. No
  level skips on any page.
  13: .tap-target (globals.css, components layer): invisible 44x44 hit
  area; on nav brand/links/Home icon, role pills (+gap-y-4), Full
  breakdown, Read the full story, Download the portfolio, values buttons.
  Skip link min-height 44. Only inline "About" link in running text stays
  small (exempt).
  14: layer-stack hit bands get a focus-visible ring (brand-ring, inset).
  15: viewport export: theme-color #F7F1ED, color-scheme light.

- 2026-09-27: Audit items 16-22 (tidy-up). All 22 audit items now done.
  16: tokens renamed: --white -> --off-white, --black -> --near-black;
  Tailwind white/black are now real #FFFFFF/#000000; existing uses moved
  to off-white / near-black so nothing changed visually (verified).
  17: 26 hard-coded hex classes -> tokens (bg-black, text-off-white,
  bg-brand ...); SVG/JS colours now read src/lib/palette.ts (PALETTE,
  mirrors globals.css). Left literal on purpose: render-specific shades
  (#121412 lightbox lettering, #111, #0f1314 plug metal, #DEDED9 bead,
  accent earth tones in service-accents.ts).
  18: nav font -> Fragment Mono (font-mono-nav now aliases --font-mono);
  Geist Mono removed from lib/fonts.ts. Fonts: Switzer, Fragment Mono,
  Roboto Slab (lightbox only). Nav still one 59px row at 375 and 1440.
  19: straight apostrophes in visible copy -> curly (16 lines, 6 files).
  20: deleted unused spec-plate.tsx, mantis-mark.tsx, ui/button.tsx,
  public/{next,vercel,globe,window,file}.svg, plus the sf-* CSS only
  spec-plate used (39 lines).
  21: html tap highlight off (deliberate), touch-action: manipulation on
  controls, [id] scroll-margin-top 5.5rem under the fixed nav.
  22: ServiceCard description sm:text-[15px] -> sm:text-base (16px).

- 2026-09-27: Typewriter text effect REVERTED at the user's request
  ("I don't like this typewriting effect"). components/scroll-reveal-text.tsx
  restored from the pre-typewriter backup (Claude Code file-history):
  word-by-word scroll-scrubbed reveal, words 0.3 -> 1 opacity (after
  brilean.com). One fix on restore: ScrollTrigger start/end use clamp(),
  so the home contact heading reaches full brightness at the page end
  (verified). Typewriter CSS ([data-typewriter]) and its noscript rule
  removed. Same 5 blocks use it (home Positioning, Services preview
  closing line, Who We Are teaser quote, contact heading, Who We Are bio).
  Then (same day, user's pick): default switched to the letter scramble
  (granularity "char" + scramble: letters brighten in shuffled order,
  sharplink.com), on all 5 blocks; it was the Who We Are bio's look
  before the typewriter. Verified: char mode, 0.3 start, scattered
  brightness mid-scroll, contact heading reaches full at page end.
  Lint: scroll-reveal-text.tsx and scramble-in-text.tsx now render JSX
  instead of createElement, fixing the react-hooks/refs errors: the
  project lints with 0 errors.

- 2026-09-27: Home hero statement (components/home/hero.tsx), a mix the
  user approved: h1 "Not everything that evolves is human." + subline
  "Designed by hand. Accelerated by AI. Built to spec in Johannesburg."
  Bottom left on the page column, white, 96px desktop / 44px phones.
  Scrim: bottom 70%, black 80% -> 55% -> 0, sized from film-frame tests
  (6 landscape + 6 portrait frames): headline >= 3.7:1, subline >= 8:1.
  Entrance: rise + blur (.hero-statement, globals.css) waits for the
  intro overlay: IntroLoader now sets html[data-intro="done"] as it
  fades (gate script already sets "skip"). noscript + reduced motion
  show it at once. h1 keeps sr-only "Mantis Studio: " prefix.

- 2026-09-27: Privacy Policy copy: all dashes removed by request (3 em
  dashes reworded to a colon / new sentences, "ad-retargeting" -> "ad
  retargeting"). Meaning unchanged.

- 2026-09-28: Nav four-square icon now opens a dropdown menu at every
  width (was a Home link; the phone-only "Menu" text button and its list
  are gone). components/site-nav-menu.tsx: Menu (Home, Services, Who We
  Are, Portfolio PDF; current page = green dot + aria-current), Contact
  (Email, WhatsApp), Follow (LinkedIn, Instagram), Johannesburg clock.
  320px right-aligned from sm, bar width on phones; rgba(52,52,52,0.96) +
  30px blur, rendered as a sibling of the bar (a child could not blur the
  page behind the bar's own backdrop-filter). Toggle: aria-expanded /
  "Open menu"/"Close menu", pill + pulled-in squares while open; Escape,
  outside tap, toggle and any link close it; focus goes to Home on open.
  .nav-drop entrance in globals.css. whatsappHref moved to lib/content.ts.
  Then restyled to match the bar exactly (user's call): every link and
  label in the bar's type (Fragment Mono 14px uppercase -1.12px, white;
  labels/clock at 60%), bar hover pill + scramble via ScrambleLink (new
  `external` and `current` props). Nav classes moved to
  components/nav-styles.ts, shared by bar and dropdown.

## Liquid Mantis reel (PACS – Omnia, 30s) — added 2026-10-27

- [x] Concept, beat grid and cut sheet (docs/reel-omnia-liquid-mantis.md) — 2026-10-27
- [x] K1/K2 stills and clips C1–C8 generated (Higgsfield); C3/C6a/C6b/C8 backdrops keyed to #1E1E1E (reel-omnia/bgkey.py, keyclip.py) — 2026-10-27
- [x] First cut v1: reel-omnia/export/reel-omnia-30s-v1.mp4 from reel-omnia/edit-30s.json; CapCut package in reel-omnia/capcut/ — 2026-10-27
- [x] User reviewed v1 and moved to a new direction — 2026-10-27
- [x] "Section — Look closer" reel (docs/reel-omnia-section.md): K1/K0 stills, M2–M7 media, S1/S2 clips, first cut reel-omnia/section/export/section-15s-v1.mp4 — 2026-10-27
- [ ] User review of Section v1; then finish (label size, optional SFX, 7.8s cutdown, CapCut package)
- [ ] Optional: re-render final picks at 1080p (60 credits each); 4:5 feed crop

## Night Shift reel (PACS – Omnia, 23.4s, 1:47.98 → 2:11.39) — added 2026-10-28

- [x] Concept chosen (M "Night Shift", from concepts A–Q); beat grid, cut sheet and prompts in docs/reel-omnia-night-shift.md — 2026-10-28
- [x] F1 look test generated (Nano Banana Pro, 8 credits): reel-omnia/night-shift/stills/f1-option-1..4.png + f1-options-preview.png — 2026-10-28
- [x] User rejected options 1–4; F1 v2 generated (darker flash, murky sphere, concrete studio, low angle; 8 credits): f1-option-5..8.png + f1-options-v2-preview.png — 2026-10-28
- [x] F1 locked: option 5 with a screen edit (green wireframe mantis on the monitor, Apple logo removed) → stills/f1-wide.png; doc look block updated to the concrete studio — 2026-10-28 (screen edit: 8 credits, 2 of 4 refunded)
- [x] F2 generated (F1 reference, 8 credits): stills/f2-option-1..4.png + f2-options-preview.png — 2026-10-28
- [x] F2 locked: option 3 → stills/f2-wide.png — 2026-10-28
- [x] F3 generated (F2 uploaded as reference, 8 credits): stills/f3-option-1..4.png + f3-options-preview.png — 2026-10-28
- [x] F3 locked: option 1 → stills/f3-medium.png — 2026-10-28
- [x] F4 generated (F3 uploaded as reference, 8 credits): stills/f4-option-1..4.png + f4-options-preview.png — 2026-10-28
- [x] F4 locked: option 1 → stills/f4-shoulder.png — 2026-10-28
- [x] F5 generated (F1 framing + F4 pose as references, 8 credits): stills/f5-option-1..4.png + f5-options-preview.png — 2026-10-28
- [x] F5 locked: option 1 → stills/f5-dark.png — 2026-10-28
- [x] F6 generated (F5 uploaded as reference, 8 credits): stills/f6-option-1..3.png + f6-options-preview.png; the 4th image was still generating after ~4 min and wasn't downloaded — 2026-10-28
- [x] F6 locked: option 1 → stills/f6-hand.png (the late 4th image was saved later as f6-option-4.png) — 2026-10-28
- [x] F7 generated (F6 uploaded as reference, 8 credits): stills/f7-option-1..4.png + f7-options-preview.png — 2026-10-28
- [x] F7 locked: option 3 → stills/f7-crack.png — 2026-10-28
- [x] F8 generated (F7 uploaded as reference, 8 credits): stills/f8-option-1..4.png + f8-options-preview.png — 2026-10-28
- [x] F8 locked: option 2 → stills/f8-eye.png — 2026-10-28
- [x] V1 generated (Seedance 2.0, 5s, 720p, F8 as first frame, 23 credits): clips/v1-eye.mp4 + v1-eye-contact.png. Camera and backdrop held; green flare at ~2.75s; crack creeps upward 3.5–5s. The pupil barely moves (the "looks into the lens" beat missed) — 2026-10-28
- [x] V1 rerun (23 credits, prompt rewritten around a whole-head turn): clips/v1-eye-v2.mp4 + v1-eye-v2-contact.png. The head turns 0.5–1.75s, the antenna sweeps, and the pupil slides down toward the centre, then the head eases back by ~2.25s; a strong green flare at ~4.4s. Suggested in-point 0.25s (out 1.71s), so the cut to black lands as the pupil reaches the centre — 2026-10-28
- [ ] User picks the V1 take/in-point (v1-eye-v2 from 0.25s recommended)
- [ ] A1–A3 aftermath stills; V2–V3 clips (Seedance, 23 credits each)
- [ ] Edit: flash-pop/flicker brightness envelope (new `flash` field in assemble_hero, or CapCut), date-stamp overlay, logo on A3 monitor

## Social series (Instagram + LinkedIn, 3 posts) — added 2026-11-05
Posts: services, who we are, and one unique post. Must use motion design and newly generated images and video.
- [x] First concept "How a mantis sees" scrapped by the user after a look test (files kept in social/post-1-dont-swipe/, 24 credits) — 2026-11-05
- [x] User picked "Living Interface": glass UI cards made of living matter. Post 1 six service cards, Post 2 a card opens into the studio with the three values, Post 3 "Spot the mantis" — 2026-11-05
- [x] Post 1 motion test: social/living-interface/export/post-1-motion-test.mp4 (8.5s, 4:5, three of six cards, no sound). 35 credits: 12 textures + 23 Seedance. render_cards.py grades the clip back to its still; apply reel-omnia/encode_inverse_lut.npy to frames before encoding — 2026-11-05
- [x] User liked the motion but rejected the mono labels. All film type moved to Geist (loaded from Google Fonts in layers.html); the website keeps Switzer and Fragment Mono. Options in export/font-options.png — 2026-11-05
- [x] User confirmed Geist for all three posts — 2026-11-05
- [x] All three films built, 4:5, looping, no sound: export/post-1-services.mp4 (13.6s), post-2-who-we-are.mp4 (11s), post-3-spot-the-mantis.mp4 (10s), plus covers. 181 credits: 20 stills + 7 Seedance clips. Scripts: film_core.py, post1_services.py, post2_studio.py, post3_spot.py, render_layers.sh, export_film.py; to re-render, dump clips/*.mp4 into clips/frames/<name>/ first (git-ignored) — 2026-11-05
- [x] Films and copy approved; captions drafted in social/living-interface/captions.md — 2026-11-05
- [x] User rejected the three films but liked the generated content; they stay in export/ unused. Reason not given yet — 2026-11-05
- [x] Same content reused, 0 new credits. Traced: four 7.5s 4:5 Instagram reels in export/traced/ with covers (traced_core.py, traced_lines.py, traced_tiles.py, traced_mesh.py). What nature knows: four 3-slide LinkedIn carousels in export/nature/ as PNG and PDF (nature.py). Captions in captions-traced.md; tests in tests/test_traced_core.py — 2026-11-05
- [ ] User reviews the reels and carousels; decides on sound (none yet) and checks the science lines and mycelium tags (Person, Agent, Check, Handoff)

## Discovered During Work
- 2026-10-27: scripts/assemble_hero.swift now scales each shot from its own clip size (replacing the short-lived `source` field) and gained per-shot `dim`; scripts/burn_captions.swift gained `overlays` (timed PNG, e.g. the wordmark) and holds a layer to the last frame when it runs to the film's end; overlays take `fade` (0 = hard switch).
- 2026-09-27 open items (session handoff):
  - Services page overflows at phone width (389px content on a 375px
    screen). Pre-existing.
  - Two green lightboxes back to back (home Who We Are box, then the
    footer machine). Accepted for now; may revisit.
  - Small choices still open: nav fill at Tux's exact 0.4 instead of 0.72
    (white text would be hard to read over light sections); How We Work
    intro in full black (typewriter since reverted, moot); fade out the "Tap the
    light" hint after the first tap.
- Pre-existing lint errors (not from the palette change):
  `components/about/lottie-icon.tsx` (setState inside an effect),
  `components/scramble-in-text.tsx` and `components/scroll-reveal-text.tsx`
  (refs read during render).
  - 2026-09-25: Spider removed everywhere by request (footer-spider.tsx, public/footer-spider.mp4 + poster deleted; footer text shadow and .footer-link_dup text-shadow override removed with it). Prompts remain in docs/machine-prompts.md.
  - 2026-09-25: PALETTE SWITCH to the user's 'Attachment 3': White Edgar #EDEDED, Eerie Black #161616, Deep Slate Green #0D231C, Energos lime #BDEA42 (+ lime-ink #45600B, lime-ring #69891C, mist/mist-edge tints, --void #000). Tokens red->lime, stone->mist across src; contrast rules documented in globals.css. Server render still red-lit: server design is being redone (no prompts yet, per user).
  - 2026-09-25 (later): PALETTE SWITCH again, to the user's green sheet: Black #1E1E1E, Off-white #F7F1ED, Confianca #53B154 (--brand), Crescimento #012F22 (--deep), Plenitude #418F55 (--brand-ring; sheet mislabels it #53B154). Tokens are now palette-neutral (brand/deep/mist); contrast rules in globals.css.

- [x] 2026-11-15: Invoice template in Pinterest "Invoice Design Template" style, editable in Pages (invoice/Mantis Studio Invoice Template.docx, built by invoice/build_invoice.py)

- [x] 2026-11-15: UX resume (2 pages) in invoice style: invoice/Ruan Visagie Resume 2026.docx (build_resume.py + kit.py). Open: portfolio link placeholder.

- [x] 2026-11-27: Product & UX case studies: four pages at /services/product-and-ux-design/<slug> (CRM Platform, CULT Fitness, ClarityHR, Recurring Invoices) from the Figma UI/UX deck, plus the five-card "Five projects" grid replacing Selected projects (Mantis Studio card links to Web Design). Data in src/lib/case-studies.ts, template in src/components/work/. Checked 2026-11-27 at 375, 1280x720 and 1440x900 (no overflow, all images load, pinned brief fits or scrolls inside itself); spotlight markers moved to element edges; CULT cover replaced by three sharp phone screens from Figma (old hand mockup in backup/before-cult-cover/). Open: not deployed; motion not seen in a visible browser.
- [x] 2026-11-27: Product & UX project grid rebuilt as expanding image cards after the owner's Framer reference (audienceexpandcards.framer.website): one open card (colour, blurb, green pill link), others greyscale strips; row from lg, vertical stack below. src/components/work/work-grid.tsx (old grid in backup/before-expand-cards/). Checked at 375 and 1440: no overflow, every card's text and link fit open, closed links out of tab order. Not deployed.
- [x] 2026-11-27: CULT cover swapped for a sharper three-screen image made from the Figma vector screens: Workout Complete in front, Home and Your Streak behind. Saved as cult-fitness/hero-screens.webp (1652x1497) under a new name so browsers do not show the cached old image. Used on the Product & UX card and on the CULT case study cover.
- [x] 2026-11-27: Product & UX "Five projects" changed from expanding cards to big project cards (owner picked option 1). Each cover sits whole on a light panel with no cropping, and under it are the number and category, the name, the blurb and one result from the case study outcome (CRM ~60%, CULT 14, ClarityHR 16, Invoices 4, Mantis 3 weeks). Four case studies in a 2x2 grid, the Mantis Studio site full width below. Checked at 1450 and 375: no overflow, all images load, no clipped text. Old version in backup/before-project-cards/.
- [x] 2026-11-27: Case study audit and fixes. The pinned brief was taller than the screen (about 750px in 657px), so it scrolled inside itself and hid "03 Outcome". It is now a full-width header: name, title, client chip, facts, then Goal / Challenge / Outcome in three columns. Client logos on a dark chip (Studio Mos on CRM, ClarityHR and Recurring Invoices; Malkoppi on CULT), from CLIENT_LOGOS in case-studies.ts. Outcome numbers now line up when a label wraps. Figure grids no longer crop screens that share one shape. New Mantis Studio case study (src/lib/case-study-mantis.ts, captures in work/mantis-studio/), and its card links there instead of the Web Design page. The unverified "three weeks" claim was removed. Checked all five pages at 375 and 1440 (no overflow, all images load, outcome visible, no clipped header text). Backups in backup/before-case-header/.
  - Open: Mantis case study copy is a draft from TASK.md and PRODUCT.md, for the owner to review (stats 14 pages / 5 service pages / 1 person, timeline Aug – Sep 2026 (owner, 2026-11-27), the reflection lines).
- [x] 2026-11-27: Pages now open at the top. Lenis (smooth scroll) lives in the root layout, so it carried its old position, or a glide that was still running, onto the next page. ScrollToTopOnNavigate in smooth-scroll.tsx jumps to the top on each new page, but not for #hash links or Back/Forward. Tested by clicking mid-glide from the grid and from Next project (lands at 0) and with Back (keeps its place). The Mantis case study client chip now shows the white Mantis logo (public/brand/mantis-studio-white.svg); tall logos get 40px of height. Client pill padding is now even (pl-5 pr-6, divider).
- [x] 2026-11-27: Mantis Studio case study timeline set to Aug – Sep 2026 (owner).
- [x] 2026-11-27: Closing contact card removed from every page except Web Design & Development (ServiceDetail `contact` prop; Services page and case studies end without it). Checked by page source: card only on /services/web-design-and-development.
- [x] 2026-11-27: Product & UX "Five projects" back to expanding cards after the Framer reference, second pass: whole screens contained on a light panel (never cropped), first card open, click a card to widen it and narrow the rest; row from lg, stack below. work-grid.tsx (big-card version in backup/before-expand-v2/). Checked at 1440 (open 613px, others 123px) and 375 (tapped card opens to 544px, others 96px, no overflow).
- [x] 2026-11-27: AI Agents page: "How a request flows" interactive canvas after "What we build" (owner's grid-paper node references, green path instead of orange). Four scenarios (website chat, WhatsApp, booking or quote, internal task) light the path step by step: comes in, understands, checks (your information, calendar, price list, procedures), ends done on its own or handed to a person. Starts when scrolled into view; reduced motion shows it whole. src/components/services/agent-flow.tsx, `feature` slot in service-detail.tsx. Checked at 1440 (row), 1024 and 375 (stacked), no overflow. Backups in backup/before-agent-flow/. Open: scenario copy is a draft for the owner to review. Not deployed.
- [x] 2026-11-27: AI Agents hero v4 (two clear robotic hands passing a glass disc): owner generated it (image-src/service-heroes/hf_20261127_170118_...png); exported as hands-{900,1440,2560}.jpg under a new name so browsers do not show the cached shed image; alt text updated. Old hero files in backup/before-ai-hero-v4/.
- [x] 2026-11-27: Colour audit (ui-ux-pro-max, all 14 pages scanned in Chrome at 1440). Fixed: Services "Also available" drawing cards and the Switch On video frame moved from #1E1E1E / #111 to the #000 the other dark bands use; small grey labels on the case studies, project cards, agent flow and Services stack raised to 70% black (all now 4.5:1 or more); green numbers and "After" labels on light surfaces now brand-ink (was 2.4:1); spotlight markers now black text on green (was white, 2.4:1). Backups in backup/before-colour-audit/.
  - Owner decisions 2026-11-27: one black per role (dark surfaces #000, #1E1E1E only for text, buttons, pills and small nodes; rule in globals.css; render gallery cards moved to #000); nav grey kept; dark-green "Customized" card kept. Service pages switched to off-white bodies the same day (see below).
- [x] 2026-11-27: Google review link (g.page/r/CbG9OUXrN5jJECE/review) added to the footer Connect column as "Review us on Google" with a star mark, so it is on every page. studio.social.googleReview in lib/content.ts.
- [x] 2026-11-27: Service names on Home (service cards) and Services (stack list) now match the service pages: "AI Agents & Automation" (was Agentic Experience Design) and "3D, AI Visuals & Renders" (was 3D Visualizer), with descriptions from those pages; Services meta description updated. The Who We Are role tags (Agentic Experience Designer, 3D Visualizer) are roles and were left as they are. Checked at 1440 and 375.
- [x] 2026-11-27: AI Agents hero: the middle coin is now yellow glass (#DEB63E, sampled from the owner's crate reference), so it shows colour when the pointer paints over it. Only the middle coin, as the one focal point. Tinted in code from the original (image-src/service-heroes/coin.py + tint.py, output ai-agents-hands-yellow-coin.png); served as hands-gold-{900,1440,2560}.jpg.
- [x] 2026-11-27: Service detail pages (all five) now put their text on the off-white body like Home and Services; black is kept for the showcase bands (project cards, render gallery), the Web Design contact card and the footer. Agent flow restyled for the light page (white grid sheet with a hairline). Answer blocks, the "How a project runs" steps and the flow intro now use Home's text scale (headings 24/30px, body 18/20px), which also enlarges the Services FAQ and Home's How we work preview. Checked at 1440 and 375: no overflow, no light text left on light. Backups in backup/before-light-service-body/.
- [x] 2026-11-27: Phone pass after the light service pages and bigger text: every page scanned at 375 and 320. Fixed: the 3D page scrolled sideways on phones (gallery counter set to nowrap pushed the arrows off screen; pre-existing); agent flow labels 9.9px -> 11.2px and its tabs 40px tall; project card toggles 32px -> 40px; case study labels 9.6-10.4px -> 11.2px. No page overflows now. Still small (pre-existing, not changed): Home role pills (26px tall), Services stack rows (17-33px), the boxed "Services" / back links (28px). Backups in backup/before-phone-pass/ (.bak so tsc skips them).
- [x] 2026-11-27: "Where we work" rewritten (owner's request) as one shared answer for the Services page and the service pages: a one-line answer, a list by region (Johannesburg and Gauteng; Cape Town and the Western Cape; rest of South Africa; UK, Europe and the US), then "Remote projects run on Google Meet calls." lib/answers.ts (whereAnswer; whereSection now points to it).
- [x] 2026-11-27: 44px tap areas (existing .tap-target utility: an invisible ::after, no visual change) added to the Services stack rows and the boxed "Services" / "← Product & UX Design" links. Home role pills already had it (the earlier scan measured the visible pill only); their row gap went from 16 to 20px so neighbouring tap areas no longer overlap. Measured at 375: all 44px tall, no overlaps once the stack unfolds (rows 96px apart). Backups in backup/before-tap-targets/.

- [x] Search report site fixes (2026-11-27): business details for Google (ProfessionalService JSON-LD on Home: Ruan Visagie, Johannesburg, email, phone, Instagram; src/lib/business-json-ld.ts), Home title/description naming web design and development in Johannesburg, canonical address on every page, phone and email shown as text in the footer Connect column, animated letter-by-letter sentences now carry the whole sentence as plain text (sr-only). Backup: backup/before-seo-fixes/.
- [x] Home load speed (2026-11-27, owner picked A and B): headline painted under the intro overlay (no opacity-0 start state in globals.css), hero film sources added only after window load (hero-film.tsx). Chrome LCP on a first visit went from about 3 to 5.5 s to 0.8 s locally. Backup: backup/before-home-speed/
- [x] Faster heroes + CRM spotlight border (2026-11-27, PR #16): heroes as WebP (3.9 MB to 1.3 MB), image/film cache headers in next.config.ts, CRM spotlight Figma border cropped off. Live checks: Rich Results Test 2 valid items (Local business, Organization; only optional street address/postal code missing). PageSpeed home: mobile 94/100/100/100, LCP 0.9 s; desktop 89/100/100/100, LCP 0.3 s.
- [x] Search Console (2026-11-27): domain property verified with a Google TXT record added in Vercel DNS (the older verification TXT kept). Indexing requested for /, /services and all five service pages; the five were "URL is unknown to Google" before.
- [x] Search Console: /sitemap.xml submitted 2026-11-27 (14 URLs, served 200 as XML, listed in robots.txt). Status read "Couldn't fetch" straight after submitting, which Google often shows before its first real read.
- [ ] Recheck Search Console > Sitemaps in a day or two: status should be "Success" with 14 discovered pages. If it still says "Couldn't fetch", remove it and submit it again.
- [x] GEO audit fixes (2026-11-27, owner asked for items 1 to 5 of the geo-optimizer-skill audit; live site scored 54/100 average, home 63; reports in search-work/geo/). (1) Hidden text: four inline opacity:0 fades with text (home Tap-the-light face, About toolkit face, Services exploded-stack labels) moved to classes or a --label-fade variable, and the footer band's inline background-color to --band-backdrop; same look, checked in the browser. (2) public/llms.txt. (3) authors meta (Ruan Visagie, /about) on every page; dateModified on the home WebPage from SITE_UPDATED in lib/site.ts (update by hand when copy changes). (4) Home JSON-LD is now a graph: ProfessionalService (sameAs LinkedIn + Instagram), Person, WebSite, WebPage. (5) FAQPage markup from the visible answers (Services: cost, where, who; home: timeline) via lib/faq-json-ld.ts. geo's own checks on the local build: hidden text clean on all 10 page types, WebSite + FAQ found, byline passes. Backups in backup/before-geo-fixes-2026-11-27/. Deployed 2026-11-28 (PR #17, merged); live re-audit: average 54 -> 61, home 63 -> 77, Services 56 -> 67, every page up 6 or more; ChatGPT 35 -> 73, Perplexity 35 -> 65 (search-work/geo/*-2026-11-28). Footer copyright row now shows "Updated 27 November 2026" in a <time> tag, formatted from SITE_UPDATED (owner's yes, 2026-11-27; stacks under the copyright at 375, no overflow); G-DATES passes on home, still a warning on other pages, which have no dateModified in their JSON-LD. Open: brand-name check still fails because geo reads the H1's sr-only "Mantis Studio: " without its space and the title leads with the search terms (kept on purpose, search report F1).
- [x] dateModified on every page (2026-11-28, owner's request): WebPage JSON-LD (name, url, author Ruan Visagie in full, WebSite, dateModified = SITE_UPDATED) on all 13 non-home pages through components/web-page-json-ld.tsx; home's WebPage built by the same webPageNode in lib/business-json-ld.ts. The footer's visible "Updated" date is on every page, so geo's G-DATES and G-BYLINE pass on all 14 built pages. Backups in backup/before-page-dates-2026-11-28/. Note: SITE_UPDATED is one site-wide date; bump it when copy changes. Deployed 2026-11-28 (PR #18); live re-audit: average 61 -> 71, every page but home up 8 to 11, all 14 pages now 66 to 77 (search-work/geo/sitemap-2026-11-28-dates.json).
- [x] Service pages deduped (2026-11-28, owner's request): "Where we work" (map + Google Meet line) and "How pricing works" now show only on the Web Design and Development page, the main service page. Removed from 3D, AI agents, Product and UX, and Quality pages (their sections lists in app/services/*/page.tsx); removed the now-unused quoteSection and whereSection exports from lib/answers.ts. Kept: each page's own "How a project runs" steps (different per service) and Quality's own sections. Chapter counts now 3D 03, AI 03, Product 02, Quality 04, Web Design 08. Backups in backup/dedupe-service-pages-2026-11-28/. Deployed 2026-11-28 (PR #20, merged to main as fc805a9).
- [x] Service chapter layout review (2026-11-29, owner's request): the chapter leads no longer brighten word by word on scroll (kept only on the page's main heading and intro); leads are static at 28px (24px on phones) with balanced line breaks; body text capped at max-w-2xl (~75 characters a line); a hairline and 40px top padding open every chapter so chapters stop running into each other; tag rows put their label above the list and the dot after each tag, so a wrapped line never starts with a dot; the sticky chapter marker turns over at 60% of the screen (was 50%) so it matches the chapter in view. Files: components/services/service-chapter.tsx, chapter-index.tsx. Backups in backup/chapter-type-2026-11-29/.
- [x] Service page heading and text size review (2026-11-29, owner's request): section headings outside the chapters now share one style, 36px regular (30px on phones), like the work grid's (AI "How a request flows" was 30px medium, the projects heading 30px medium); the AI flow intro 18px like the chapter body (was 20px); the chapter title under the sticky number 20px (was 18px); the phone chapter heading 18px in full ink (was 16px at 60%, weaker than the body under it); the Where we work map rows and the Google Meet line 16px (were 14px). Checked all five service pages at 1440 and 375: no overflow. Backups in backup/type-review-2026-11-29/.
- [x] Typography pass against the webaloha website typography guide (2026-11-29, owner's request). The grey hairline above each service chapter is removed at the owner's pick; chapters are set apart by space alone. Audited 9 pages (home, about, privacy, 5 service pages, one case study) at 1440 and 375 for size, line height, line length, centred multi-line text and tiny text, then: (1) headings h1-h3 get text-wrap: balance and paragraphs/list items text-wrap: pretty (globals.css base layer, utilities still win); (2) mono labels 12px everywhere (were 11.2px from sm: work grid, case study facts, render showcase, agent flow, map city names); (3) home How we work cards: step text 16px with 1.6 leading, left-aligned (was 14px centred, up to 11 lines on phones), one column on phones, two on tablets, four from lg; (4) About values: left-aligned with 16px text on phones (was 14px centred); (5) home "Also available" line left-aligned on phones, balanced and 1.6 leading; (6) privacy policy body 16px / 1.6 at every size (was 14px on phones) and about 75 characters a line (was 83-108); (7) service chapter list-row detail at 1.6 leading. Re-audit: no overflow, no text under 12px, no centred paragraph over 2 lines on phones, body line height 1.5-1.7. Left as is: the home "Also available" line is 3 centred lines on desktop; the home How we work lead is 20px at 1.38 (inside the guide's 1.3-1.5 lead range). Backups in backup/typography-guide-2026-11-29/.
- [x] Boxed "SERVICES" pill label (sectionKickerClass) used for the other section labels that sit above a heading (2026-11-29, owner's request): privacy policy "Legal", home "The Approach", every case study section label ("01 · Process" etc., was a green square + mono text) and the case study Outcome band (dark pill). Left as they are: the contact card's "Next step" and "Contact" tags (the card's own design), small item labels (case study brief items, tag-row labels, stat labels, How we work step numbers) and buttons/links in mono. Typography audit extended to the 4 remaining case studies and the 404 page at 1440 and 375: no overflow, nothing under 12px, no new issues. Backups in backup/pill-labels-2026-11-29/.
- [x] 3D page (2026-11-29, owner's request): the Services dropdown now names it "3D, AI Visuals & Renders" (owner revised the wording the same day) (lib/nav-links.ts, the dropdown's only source; page title, H1 and the home service card keep "3D & AI Visuals & Renders"). The "Selected work" gallery band moved from black to the off-white page background like the other service pages: light boxed label, the showcase's ink and paper swapped (filter chips, details panel, arrow buttons), card shadow softened for the light ground, no bottom padding so it runs straight into the chapters. Checked at 1440 and 375, no overflow. Backups in backup/nav-3d-label-2026-11-29/.
- [x] 3D page work gallery rebuilt as an endless curved wall (2026-11-29, owner's Framer reference infinite-digital-gallery-poncedeleonstudio.framer.website, studied live: tiles in 1000px perspective, turned and shrunk by distance from centre, drag to pan forever, side arrows). Our own build in components/services/render-wall.tsx on the page's off-white: drag with inertia (touch pans sideways so vertical swipes still scroll), arrows move one cell, tiles at varied sizes repeat in a wrapping pattern, edges fade out; clicking (or Enter on) a tile picks it for the details panel, now under the wall (title + description left, type + Made with right); the picked tile gets a green outline and a video tile plays while picked. Only the first copy of each piece is focusable/read out. The wall is a hard obstacle for the page cable. Filters unchanged. The old card stack (RenderGallery in render-gallery.tsx) is no longer rendered; the file stays because GalleryItem is typed there. Checked at 1440 and 375: drag, click, no overflow, no broken images. Backup of the showcase before: backup/nav-3d-label-2026-11-29/render-showcase-v2.tsx.
- [x] Services dropdown shows the page you are on (2026-11-29, owner's request): the current service keeps the dark hover pill with a thin white edge and carries aria-current="page"; a case study marks Product & UX Design. On opening, focus now goes to the current page's link (was always the first link, whose focus ring looked like a selected Web Design). Checked on the 3D, CRM case study, Web Design and About pages. Files: site-nav-services.tsx, site-nav.tsx; backups in backup/nav-current-2026-11-29/.
- [x] 3D page work gallery rebuilt as an endless magnifying grid, with a full-size viewer (2026-11-29, owner's second Framer reference enlightened-music-038237.framer.app/preview, studied live; replaces the curved wall). render-wall.tsx: even grid of small square tiles, each picture whole inside its square; tiles near the mouse swell up to 2.3x and ease back (phones magnify around the grid's centre); drag pans any direction with inertia and wraps forever (touch pans sideways so vertical swipes still scroll); clip tiles carry a small play mark. A click, tap or Enter opens new render-lightbox.tsx: a modal on the site's black with the picture whole (up to the 2560 file) or the clip playing, and beside it (below on phones) the counter and type, title, description, "How it was made" text and tool chips from each piece's own `made` data; arrows and arrow keys step through the current filter, Escape / close button / backdrop click close it, page scroll is held while open, focus starts on Close. The details panel under the grid is gone (its content lives in the viewer). Checked at 1440 and 477: magnify, click and keyboard open, video plays, arrow step, close, no overflow. Backups of the curved wall and showcase: backup/nav-current-2026-11-29/.
- [x] 3D page work gallery rebuilt as a full-width film stage (2026-11-29, owner's third reference cineflowcarousel.framer.website, studied live; replaces the magnifying grid). New components/services/render-stage.tsx: the active piece fills a full-bleed stage (picture, or the clip playing) and cuts in slightly zoomed then settles (1.16x to 1x over 1.1s, `stage-settle` in globals.css; still under reduced motion); its title (display type) and a mono row (number / total · type, and the tools) sit over a darkening gradient; under them a centred strip of small numbered thumbs (150x100 from sm, 96x64 on phones) that wraps forever, the active one in the middle slot and taller (190 / 122). A click on another thumb slides the strip to it; a click on the active one ("View" on hover) opens the full-size viewer with how it was made (render-lightbox.tsx, unchanged); swipe and the arrow keys step too; thumbs crossing the wrap seam jump instead of flying across. The filters and the section heading keep the page column; only the stage runs edge to edge (service-detail.tsx, render-showcase.tsx). render-wall.tsx (the grid) is no longer used and is kept. Checked at 1440 and 375: settle, click, keyboard, swipe, filter, viewer open/close, no overflow. Backups in backup/cineflow-2026-11-29/.
- [x] 3D page work stage: the text over the pictures reads clearly on every piece (2026-11-29, owner's request: the tools line washed out over sky and sea). The darkening gradient behind the title, mono row and strip is much stronger (82% black at the bottom, 70% at 30% height, 40% at 55%, clear from 80%, so the top of each piece still shows), the left fade is lighter (35%); the mono row is full white (was 80%) and the title and mono row carry a soft dark text shadow. Measured contrast of white against each piece's brightest 5% of pixels under each text box, all 15 pieces at 1440: title 7.4-14.1:1, mono rows 7.8-21:1 (all at or above WCAG AAA 7:1; the tools line was the washed-out one). File: components/services/render-stage.tsx; backups in backup/stage-text-2026-11-29/.
- [x] 3D page work stage: the small ▶ play mark on video thumbnails removed (2026-11-29, owner's request); clips are told apart by playing on the stage and by their type in the mono row ("AI video"). File: components/services/render-stage.tsx; backup in backup/stage-text-2026-11-29/render-stage-before-play.tsx.
- [x] One text motion rule for the whole site (2026-11-29, owner's request: "pick one set direction and only use that"). Before: the scroll-scrubbed letter reveal ran on short statements but also on long reading copy (both Who We Are bio paragraphs, five service page intros), and the one-shot letter assemble-in ran on service page h1s and on two home section labels but not on other pages' h1s. Now, written at the top of components/scroll-reveal-text.tsx: (1) every page's main heading (h1) assembles in once (ScrambleInText): service pages as before, now also Who We Are, each case study, privacy policy and the 404 page; the home hero keeps its own intro rise; (2) a section's one key statement, a single sentence at statement size, keeps the scroll reveal: home Approach, home Customized closing statement, home Who We Are quote, home contact heading; (3) everything else is static inside its section's fade-up: the Who We Are bio, service intros, section labels (home "The Approach" and "Who We Are" labels no longer animate). Who We Are typography: the bio is now a lead paragraph (20px / 1.45 on phones, 24px from sm, 30px / 1.3 from lg) and a body paragraph (18px, 20px from sm, 1.63, 75% ink, max about 60 characters a line), 24px apart; left-aligned at every size (was centred below lg, 6-10 centred lines on phones). Re-audit of /about at 1440 and 375: no overflow, nothing under 12px, body leading 1.45-1.63, lead 42 and 32 characters a line. Backups in backup/text-motion-2026-11-29/.
- [x] Text motion rule v2, "Headings + one key line" (2026-11-29, owner's pick after the audit found the scroll reveal on 4 home statements, none on service pages and none on Who We Are). Written at the top of components/scroll-reveal-text.tsx: (1) every page's h1 and every visible section heading (h2, boxed section labels used as h2 included) assemble in letter by letter once as they scroll into view (ScrambleInText): home What We Do / The Approach (now an h2) / How We Work / Who We Are / contact heading, Who We Are "Our Values" and the "Toolkit & Roles" label, service page chapter titles (phones; the sr-only h2 from lg), "Selected work", "Five projects…", "How a request flows", the contact card heading, case study section and outcome headings, the work grid heading, the 8 privacy headings; small item labels (case study brief labels, kicker pills above a heading) stay static; (2) exactly one key line per page keeps the scroll reveal: home Approach statement, the first sentence of the Who We Are bio, the first sentence of each service intro, each case study subtitle (privacy and 404 have none); the home Customized statement, Who We Are quote and contact heading are no longer scroll reveals; (3) a key line already on the first screen plays the same reveal once on load instead of sitting dim (new fallback in ScrollRevealText). New lib/sentences.ts splits off the first sentence (self-checked). Verified on 10 pages at 1440 and 375: headings animated 4/4, 2/2, 10/10, 4/4, 5/5, 5/5, 5/5, 7/10 (the 3 static ones are case study brief labels), 9/9, 1/1; one key line per page; below-fold key line scrubs 0.3 to 1, first-screen one plays to 1 on load. Backups in backup/motion-rule-v2-2026-11-29/.
- [x] Web Design (and every service page, one shared component) chapter leads quieter (2026-11-29, owner: the big dark leads read as bold text throughout): the opening sentence of each chapter is 20px / 22px from sm at 85% ink, 1.45 leading, max-w-2xl (was 24/28px display at full ink, 1.25), a step above the 18px body so the chapter titles lead (service-chapter.tsx).
- [x] Typography review against the web-typography skill, all 10 page types at 1440 and 375 (2026-11-29): fixed the 3D page's 8px phone overflow (the filter row lost its cable-lane padding in the CineFlow change; render-showcase.tsx), home service card descriptions 1.2 to 1.4 leading (service-card.tsx), Quality page field card text 1.38 to 1.4 (field-card.tsx), work grid blurbs 14 to 16px on phones (work-grid.tsx), case study body, quote, list and outcome text 14 to 16px on phones (case-sections.tsx), home Customized statement and Approach section left-aligned on phones (were 4-5 centred lines). Re-audit: no overflow, no body text under 16px, no reading text under 1.4 leading, no line over 80 characters; left as is: 12px mono labels at 1.33 (labels, not reading text), the AI page's 14px diagram node text, statement-size lines (24px) at 1.38. Fonts: Switzer variable 43KB (+33KB italic only where used), Fragment Mono 400, Roboto Slab 800 for the lightbox face only, all display: swap with fallbacks; under the 200KB budget.
- [x] UI/UX audit fixes, emil-design-eng (2026-11-29; report in docs/ui-ux-audit-2026-11-29.md; backups in backup/audit-fixes-2026-11-29/): press feedback on every control (global `:active` scale 0.98 in globals.css); hovers cut to 200-300ms (field card, chapter index, agent flow, project card, values list, lightbox fades); work grid expand 700→500ms on the drawer curve; 3D stage strip 700→500ms; values list accordion 600→350ms on ease-out; icon buttons now animate their lift (Tailwind v4 `translate`, was a dead `transform` transition) and drop it on press; Reveal 0.8s/24px → 0.6s/16px; project cards stagger 60ms; brand focus rings on 5 links; chapter markers 44px tall; 3D stage clip pauses off screen and has a Pause/Play button. Still open: home page title, Quality intro in "we", shorter intro loader (owner's input needed).
- [x] Home page has its own title, "Mantis Studio | Design and Development Studio in Johannesburg" (was shared with the Web Design page); Quality & Delivery intro rewritten in the studio voice, naming the founder (owner picked title 1 and intro 1, 2026-11-29).
- [x] Home Who We Are section cut to the quote and "Read the full story" link (owner, 2026-11-29); the green role lightbox retired from the page (kept in components/home/role-lightbox.tsx and backup/teaser-to-about-2026-11-29/). The roles already lived on Who We Are's Toolkit lightbox as its "Positioning" screen; renamed it "Roles" to match "Toolkit & Roles". Next: contact form in the footer (form service to pick). Open: the quote still says "one person".
- [x] Contact form (owner, 2026-11-29: Resend): components/contact-form.tsx on the home contact block (dark) and the Web Design contact card (light), above the email/WhatsApp buttons; server action src/app/actions/contact.ts; rules in src/lib/contact-form.ts (self-check: node --experimental-strip-types scripts/check-contact-form.mts). Spam: hidden trap field + 3s minimum fill. Home quote now "one studio, every discipline". TO DO (owner): add RESEND_API_KEY in .env.local and on Vercel; verify mantisstudio.co.za in Resend and set CONTACT_FROM (e.g. "Mantis Studio <hello@mantisstudio.co.za>"); optional CONTACT_TO (defaults to info@mantisstudio.co.za). Until then sends fail with a "please email us" message.
- [x] Resend set up for mantisstudio.co.za (2026-11-29): domain verified (Ireland region); Vercel DNS records added: TXT resend._domainkey, CNAME send, CNAME rsend, TXT _dmarc (p=none). Receiving (MX) deliberately NOT added, so Google Workspace mail is untouched. Vercel env (Production): RESEND_API_KEY (secret), CONTACT_FROM=Mantis Studio <hello@mantisstudio.co.za>. Local .env.local the same; enquiries go to info@mantisstudio.co.za (default). Test sent to info@ OK.
- [x] Saapro-inspired direction (2026-11-29, owner's picks): new tokens Sand #C7BFAC, Cream #E2DBC9, Sprout #DEF3C6, Moss #263228 (globals.css); home hero now a rounded card in a Sand frame with a bottom-left notch (LinkedIn, phone, email), a "scroll down" cue, and a mantis head wipe in Moss on scroll (hero-wipe.tsx, section 180svh with a sticky card); The Approach restyled as a big Sprout-on-Moss statement with a left-to-right word reveal; horizontal logo lockup and head-only mark built from the logo paths (public/brand/mantis-studio-lockup.svg, mantis-head.svg); desktop nav moved left with the lockup in a glass tile top right, phones show the head mark in the bar. Backups in backup/saapro-direction-2026-11-29/.
- [x] No black + bottom-right nav (2026-11-29, owner's picks): every black surface is now Moss #263228 (footer band with the pavilion video blended via mix-blend-lighten, closing sections, three-screens band, About/service heroes, field cards, case-study plate, render stage/gallery/lightbox, switch-on stage, intro loader, lightbox flicker); scrims over photos/video stay black. Hero notch is Moss with cream icons and now holds the film's Pause button. The top nav bar is removed: the logo lockup sits top right in a glass tile and the four-square menu button sits bottom right in a 56px glass tile, menu opening upward, on every screen size (site-nav-services.tsx and site-nav-portfolio.tsx now unused). Backups in backup/no-black-bottom-nav-2026-11-29/.
- [x] Home hero frame switched from Sand to Moss (owner, 2026-11-29); the Moss notch now merges into the frame, as on saapro.ae. Sand is no longer used anywhere but stays a token.
- [x] Cables and server removed site-wide (owner, 2026-11-29): page cable harness, footer machine (glass pavilion video), and the glass router machines on Home, Who We Are and all five service pages are gone; footer is a plain Moss band (footer-band.tsx, contact block on Home only) and its content now spans the full column; the services card stack is a single centred column; cable CSS, cable lanes and data-cable attributes removed; the Mantis case study no longer mentions the cable. Code moved (not deleted) to backup/cables-removed-2026-11-29/ (components-cables, lib-cables). Media in public/machine and public/router is now unused but kept.
- [x] Logo without its glass tile (owner, 2026-11-29): white lockup with mix-blend-difference so it reads on light and dark; on the home page a click smooth-scrolls back to the top (Lenis), elsewhere it goes home.
- [x] Unused cable/server media removed (owner, 2026-11-29): public/machine (44 MB) and public/router (4 MB) moved to the macOS Trash as mantis-public-machine-2026-11-29 and mantis-public-router-2026-11-29; nothing referenced them.
- [x] Saapro type and boxes site-wide, Macmillan-style footer (owner, 2026-11-29). Mono capitals replaced by small Switzer labels across the site (Fragment Mono kept only for numerals and diagram labels); nav type is Switzer. Kickers, tags and small buttons are rounded pills; content boxes are flat `bg-box` at 20px corners (the 16/24px radii merged); How We Work steps are numbered 001-004. Each page has its own surface pair via `<PageTheme>` + `:root:has([data-theme])` in globals.css: Home Sand/Cream, About Cream/Off-white, Web Off-white/Cream, Product + case studies Sprout/Off-white, 3D/AI Sage/Off-white, AI Agents Mist/Off-white, Quality Clay/Off-white (Sage and Clay are new tints). The footer is a full-screen Moss band with a live clock, a giant "mantis .studio" wordmark, faint tiled mantis heads, a Macmillan-style row and a quiet row keeping every old link. Backup: backup/saapro-type-macmillan-footer-2026-11-29/src.
- [x] Other services reachable everywhere (owner, 2026-11-29). Site menu: Home and Who We Are, then a Services group (Core service: Web Design & Development; Other services: UX Design & Product Design, AI Agents & Automation, 3D, AI Visuals & Renders, Quality & Delivery), current page dotted, case studies count as UX. Web Design page ends with "Other services" numbered boxes 002-005 linking each page (components/services/other-services.tsx, `others` flag on ServiceDetail). One list in lib/nav-links.ts (OTHER_SERVICE_PAGES). Backup: backup/other-services-links-2026-11-29/.
- [x] Other services boxes on every service page (owner, 2026-11-29): OtherServices now reads the route and lists every service but the current one (ALL_SERVICE_PAGES in lib/nav-links.ts); heading "Need more than a website?" on Web Design, "Explore our other services" elsewhere.
- [x] Web Design chapters as Saapro stacking boxes (owner, 2026-11-29): each of the 8 chapters is a numbered box (001-008) with its title, copy and a flat Moss shape top right (components/services/stack-shapes.tsx, 8 shapes), each a shade darker (Sand mixed into the box colour, 0-45%). From lg the boxes are sticky and pile up in 76px title strips (stack-box.tsx); a box too tall to fit under the pile sticks by its bottom edge and the next pile starts again under it. Phones: plain boxes, no sticking. The 01/08 chapter marker stays; it now tracks zero-height anchors (chapter-index.tsx onEnter/onLeaveBack). `stack` flag on ServiceDetail. Backup: backup/service-stack-2026-11-29/.
- [x] Web Design stack, second pass (owner, 2026-11-29): "Where we work" (the tall map box) moved to the very end, after "How a project runs" (`lastChapter` on ServiceDetail). The 01/08 chapter marker is gone on stacked pages; boxes run the full 6xl width as Saapro's long boxes (index left, bold title and copy from a third across, shape centred right). Titles bold 28/40px; leads medium, body regular, all at full ink (no dimmed grey) inside boxes. Pile capped at three strips (MAX_DEPTH 2, 84px strips) so later boxes take the last slot instead of resetting. Backup: backup/service-stack-v2-2026-11-29/.
- [x] Web Design stack type matched to saapro.ae (owner, 2026-11-29): box titles 32px (28 on phones) regular weight, -0.03em, leading 1; every line of copy 16px (15 on phones) regular, 1.3 leading, full ink, no larger lead sentence; list rows and steps as plain lines without hairlines; 12px between lines. Strips now 72px. Backup of the previous pass: backup/service-stack-v2-2026-11-29/*.v2.tsx.
- [x] Web Design page title: Saapro's statement wipe (2026-11-29). Measured on saapro.ae: each word sits under a block in the section colour at 0.8 opacity, right-anchored, ~105% wide; scroll shrinks it to 0 word after word, so the text uncovers left to right. New `scroll-wipe-text.tsx` on the h1 only, set at Saapro's scale (regular, leading 1.1, tracking -0.04em, ~66px at 1440, full 6xl width). The intro is plain, and every other heading on that page renders still (`StillText` in scramble-in-text.tsx). Other pages unchanged. Backup: backup/saapro-scroll-wipe-2026-11-29/.
- [x] Service stack fix + all service pages on the new design (2026-11-29). Stack: every box keeps its own 64px title strip (the old 2-strip cap made 004–007 cover each other whole); a box too tall to fit doesn't stick and starts a new pile under it; piles are per group, so a wide piece (AI agent flow, projects, link) ends one pile. 007 "How a project runs" is now a 4-column timeline (a shared line, a Moss dot per step, Step 01–04, label, text), and that box's shape sits under its index. All five service pages now use the stacked boxes, the title scroll wipe and still headings; the chapter index is gone (chapter-index.tsx is now unused). Backup: backup/stack-all-services-2026-11-29/.
- [x] Stack, copy and section pass (2026-11-29). Backup: backup/stack-hold-pills-2026-11-29/.
  - Stack: the last box of every pile could never stop (a sticky box needs page below it in its group), so it slid over the strips (Web 007/008, AI 002–003, 3D 001–003, Quality 001–004). Fixes: each pile ends with a 35svh hold (StackHold); strips are 56px and tighten to 44px on shorter screens until every box fits; 008's map is compact and wide.
  - Web Design boxes: tags as pills under an underlined, larger label (002 Built with, 003 Who we work with); 003 renamed "Clients we serve"; rand prices underlined; 007 steps cut to one line each, the 14-years line removed. Lists over 4 rows get a wide box. Product page's portfolio link moved below its pile.
  - Quality: the 3 top cards redesigned as small light boxes with a Moss shape (field-card.tsx/field-graphics now unused); 001 items cut to one line each (917px → 367px); a Who We Are link at the end.
  - Who We Are: bio lead set large (~56px) with the scroll wipe.
  - Home How We Work: brilean.com-style pinned timeline (left label and lead, fill line, large dimmed step names, the current one open with an original line drawing that draws in); a plain open list below lg.
- [x] Loader, footer hover and opening statements after madeinevolve.com and saapro.ae (2026-11-29; backup in backup/evolve-loader-statements-2026-11-29/)
  - Intro loader: the stills sequence replaced by a solid Moss screen, the mantis head in Sprout, "Built to Evolve / © Design & Development Studio", held 1.4s then a fade.
  - Footer links: the fill sweep replaced by madeinevolve's hover, a scramble that decodes back (useScramble) while the link dims.
  - Home hero subline: "Designed by hand. Accelerated by AI. Built to evolve."
  - Service pages: each h1 is now a unique opening statement with the Saapro wipe; Johannesburg only on Web Design. SEO page titles unchanged.
- [x] Loader motion rebuilt on madeinevolve.com's own intro timeline (2026-11-29; backup in backup/evolve-loader-motion-2026-11-29/): the mantis head as a grid of 168 Sprout dots that fly in from all over the screen and pull together in the centre (0–0.8s), the two lines slide in and out through their own masks, the dots fly into the logo's head in the corner, then the Moss dissolves in loose cells as the page enters (about 4.7s in all, once per session).
- [x] Loader head fixed (2026-11-29): it drew the SVG straight onto an 18×18 canvas, which dropped the antennae and filled in the gaps and eye. Now sampled by coverage on a 36×36 grid (drawn 12× larger, a dot where the head covers over 40% of a square): 605 dots, complete head. Previous file: backup/evolve-loader-motion-2026-11-29/intro-loader-grid18.tsx.
- [x] Review round (2026-11-29; backups in backup/home-scope-stack-loader-2026-11-29/ and backup/evolve-loader-motion-2026-11-29/intro-loader-before-crisp.tsx; footer-band.tsx, also-available-cards.tsx and app/page.tsx were edited without a backup):
  - Loader: dots on whole pixels (sharp), each lands from 3× size while fading in, then a pulse sweeps the assembled head left to right before it flies to the logo.
  - Stack: tops worked out from the last box back, so the last box keeps its slot on short screens (1280×720 checked); wide boxes put their small shape in the title row.
  - Corner menu button: 20px from the edges, concentric with the hero frame's corner.
  - Home: "Scoped to fit" (scope-track.tsx) replaces the two centred paragraphs; after saapro's "How it works", the steps ride a dotted line sideways with the scroll and the tile's shape changes per step (list on phones/reduced motion).
  - AI/3D/Quality boxes: tighter two-column rows; Quality uses shapes 11–14 (shapeStart), the cards 8–10, none used elsewhere.
  - Heading wipe: scrubbed with a 0.6s catch-up, scaleX on the compositor instead of width.
  - Service intro: sits in the boxes' title column, 38rem measure, 1.45 leading.
- [x] Refactoring UI pass (2026-11-29; backup in backup/shapes-intro-howwework-2026-11-29/):
  - How We Work drawings redrawn on a lighter panel with a faint dot grid, 2px strokes, Moss tints: Align (two circles slide together, the overlap fills green with a check), Design (browser wireframe, the cursor glides to the green button), Build (blocks drop in and stack, green capstone), Support (pulse line plus a row of uptime bars rising in turn).
  - Service intro: 128px under the statement, first sentence as the lead in full ink, the rest in black-700 at 1.7 line-height, ~60-character measure.
  - Shapes: each page has its own family at matched visual weight (stack-shapes.tsx): Quality cards timeline/sheets/lens, Quality boxes target/chevrons/check tile/seal, Product sliders/window, AI network/loop/branch, 3D cube/cylinder/pyramid (lit top faces). Web Design keeps 0-7. Quality card titles now line up.
- [x] Re-check against the book's pictures (2026-11-29; pages rendered with PyMuPDF): intro was 128px under the statement but only 48px over the next section, so it read with the section below ("avoid ambiguous spacing", pp. 84-86); now 96px above, 160px below. How We Work: description to drawing 24px, drawing to next step 48px (was 32/32). Drawing panels padded 24px. Quality card shapes softened to Moss 70% (a solid 56px mark outweighed its 24px title, pp. 48-49).
- [x] Box shapes one size (2026-11-29; previous file backup/shapes-intro-howwework-2026-11-29/stack-box-before-96.tsx): every stack box shape is 96px, top right, level with the title (was 144px centred, or 48px on wide boxes). Wide copy starts under the title row. When the next box slides over, the shape fades out so the strips show only number and title.
- [x] Quality stack reorder (2026-11-29; backup backup/shapes-intro-howwework-2026-11-29/quality-and-delivery-page-before-reorder.tsx): the tall "What this covers" box moved to last, so the pile steps evenly (tops 96/152/208/264).
- [x] Loader dissolve redone like madeinevolve.com (2026-11-29; backups in backup/evolve-loader-motion-2026-11-29/): the blocky pixel screen is replaced by a 3px grain that dissolves in random order over 850ms on ease-in-out-cubic.
- [x] Refactoring UI audit of the whole site (2026-11-29): report in docs/refactoring-ui-audit.md (13 pages, desktop + mobile). Fixes not yet applied.
- [x] Contrast fixes from the audit (2026-11-29; backup backup/contrast-2026-11-29/): --black-700 from 67% to 80% near-black (service intros and Also-available text 4.36:1 → 5:1 on Sand); new --black-500 (68%) for large text only; How We Work step numbers /50 → black-700 (2.77 → 5:1), resting titles /25 → black-500 (1.59 → 3.3:1). Hero checked against the video frames with its gradient: worst 5.3:1, no change needed.
- [x] Solid secondary text, no see-through grey (2026-11-29; backup backup/solid-muted-text-2026-11-29/, 30 files): every text-*/NN opacity colour (about 85 uses in 28 files) swapped for a solid token. Light surfaces: /60-/85 → black-700, /35-/40 → black-500. Moss panels: new on-moss-700 (72% off-white into Moss) and on-moss-500 (58%); /80+ → off-white. Scope section: sprout-700 / sprout-500. Nav glass labels → #b1b1b1. Hero left as is (text over video). Audit re-run on 13 pages: 0 see-through text on colour, 0 low contrast.
- [x] Type onto the scale (2026-11-29; backup backup/type-scale-2026-11-29/): 15px box copy, stack lists and loader caption → 16; 15px tag chips → 14; footer rows 17/20 → 18/20; stack box titles 28/32 → 30; service card and other-services titles 28 → 30; Scope section phone titles 28 → 30. Leading: hero subline, How We Work lead, case-study title and reflection leads → 1.45-1.5 (were 1.375); AI flow copy → 1.5. Kept by choice: nav 15/13px (copied from the Saapro nav, pills sized to it) and the fluid display sizes (hero 44-96px, home heads up to 121px).
- [x] Wide stack box gap (2026-11-29; backup backup/type-scale-2026-11-29/stack-box-before-wide-gap.tsx): in wide boxes the 96px shape now sits out of the grid in the same top-right spot, so the copy starts 21px under the title (was about 70px), like every other box. Phone tap targets from the audit were a false positive: those links already carry .tap-target (44px hit area).
- [x] Menu redesigned after saapro.ae (2026-11-29; backup backup/nav-menu-saapro-2026-11-29/). Motion: the panel grows out of the bottom-right button (clip-path, GSAP): up 0.47s, then left 0.45s, then links fade in 0.35s; closing reverses (fade 0.22s, narrow 0.43s, drop 0.33s); a click mid-way reverses from where it is; reduced motion is instant. Content: dark glass (owner's choice), three groups (Studio, Services, Portfolio) under light-green labels (4.8:1), spaced with no dividers; "Menu" heading, core/other split, portfolio page counts, Contact/Follow grid and clock removed; one green "Contact us" pill (email) beside the button (owner's choice).
- [x] Radii and shadows on a system (2026-11-29; backup backup/radii-shadows-2026-11-29/): corners now 6px (inputs, small controls, images), 12px (buttons, tiles, panels, chips) and 20px (cards, boxes), plus full pills; was 2/5/6/8/10/11.2/12/20/32. Kept: the About screens' drawn icon corners and the AI flow's 8px marker squares (illustration). Shadows: eight one-offs → three tokens in globals.css (shadow-raise, shadow-float, shadow-stack). Re-measured on home, Web, AI, 3D and the CRM case study: only 6/12/20 in use.
- [x] Service intros in one text style (2026-11-29; backup backup/intro-one-style-2026-11-29/): both paragraphs now 18px phone / 20px desktop, full ink, 1.55 line-height, 36rem measure, 24px apart (was a 24px lead plus 18px grey). Shared component, so all five service pages changed. Position kept: it starts on the grid's reading column (x=456 at 1440px), level with every box title and copy below.
- [x] Text and spacing rules written for the site: docs/text-and-spacing-rules.md (type sizes and roles, line height, measure, spacing steps, the service-page grid, corners, shadows, a pre-ship checklist).
- [x] Service intro: "Overview" label in the grid's first column (14px, desktop only), level with the intro's first line and the box numbers below; on all five service pages (2026-11-29)
- [x] tsconfig: allowImportingTsExtensions, so scripts/check-contact-form.mts type-checks and the production build passes (2026-11-29)
- [x] Share card (WhatsApp/LinkedIn link preview) now the Web Design hero billboard with the line "Design and development studio, Johannesburg"; old image in backup/share-image-2026-11-30/ (2026-11-30)
