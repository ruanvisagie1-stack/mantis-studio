# Mantis Studio: UI/UX audit (2026-11-29)

Method: Emil Kowalski's design-engineering checklist (emil-design-eng skill), plus a page walk. The walk covered 10 pages at 375px and 1440px: home, Who We Are, the 5 service pages, a case study, privacy and 404. It also included a code scan of every component and a crawl of each page's HTML. Nothing has been changed yet.

## 1. What is working and designed correctly

- **One clear motion rule.** Every heading assembles in once, one key line per page reveals on scroll, and everything else rises in with its section. It is written down in `scroll-reveal-text.tsx` and verified on all 10 pages.
- **Hover is safe on touch.** Tailwind v4 wraps every `hover:` in `@media (hover: hover)`, so a tap never leaves a hover stuck on.
- **No `transition: all`, no `ease-in`, no `scale(0)` entries** anywhere in the code.
- **Nav menu.** It opens in 220ms on a strong ease-out from its own corner (origin top right), and nav pill hovers take 200ms. Both are textbook.
- **Reduced motion is respected.** Reveal, ScrambleInText, ScrollRevealText, the 3D stage and the intro loader all honour `prefers-reduced-motion`.
- **Accessibility basics.**
  - Every page has a skip link to `#main`.
  - Every page has exactly one h1.
  - No image is missing alt text.
  - Small links grow to 44×44 with `.tap-target`, and icon buttons are 44px.
  - The lightbox is a native `<dialog>`: it traps focus, Escape closes it, and focus moves to its close button.
- **Layout holds at every size.** No horizontal overflow on any page, at either 375 or 1440.
- **Typography.**
  - No body text under 16px, no reading text with leading under 1.4, and no line over about 80 characters.
  - One variable font (Switzer) carries both display and body text, at about 76KB.
  - All fonts use `font-display: swap`.
- **SEO basics.** Every page has a title, a meta description, a canonical link and an OG image, and there are `sitemap.ts`, `robots.ts` and `llms.txt` files. The 404 page returns a real 404 status.
- **Visual identity.**
  - One accent colour (Confianca green), used with discipline.
  - Off-white and black surfaces.
  - Mono labels used as a consistent system.
  - Strong photography and film on the hero and the 3D stage.
- **3D stage.** The full-bleed backdrop, the wrapping thumb strip, swipe, arrow keys and readable white type (7.4:1 or better) all work.

## 2. What is incorrect or not working well

1. **No press feedback anywhere.** No button, link, filter chip, thumb or icon button has an `:active` state. A click gives no response, so the site feels less alive than it looks.
2. **Hover and UI transitions are too slow.** About 15 places run at 500 to 1400ms. Emil's ceiling for UI feedback is 300ms, so hovers feel laggy.
3. **Values list animates layout properties.** On Who We Are, the list animates padding and margin over 600ms. This can stutter, and it is the one place the code breaks the transform/opacity rule.
4. **Every section rises the same way.** Each one uses a 0.8s fade with 24px of travel. Groups of cards and rows don't stagger, so a grid lands as one block instead of reading in order.
5. **Long first visit.** The intro loader shows 3 frames at 400ms each, then a 300ms hold and a 600ms fade, and can wait up to 2.5s for preloading. A first-time visitor can wait about 2 to 5 seconds before the page is usable.
6. **Duplicate page title.** The home page and the Web Design page share the title "Web Design and Development in Johannesburg | Mantis Studio". Google treats them as competing pages, and the home page loses its own identity in search results and browser tabs.
7. **Weak default focus ring.** Five places use the browser's default focus outline (at 50% ring colour) instead of the site's brand ring. They are: the services preview cards, the How We Work preview link, the case study back link and next-project card, and the service page "Services" back pill.
8. **Small hit areas on the chapter index (desktop).** The sticky chapter markers on service pages are 23×24px, just under the 24px WCAG 2.2 minimum.
9. **Voice break.** The Quality & Delivery intro says "I spent 14 years…" where the rest of the site says "we".
10. **The 3D stage doesn't stop when unused.** The active backdrop video autoplays and loops even when the stage is off screen, and the stage has no pause control. WCAG 2.2.2 asks for a pause control on moving content that lasts over 5 seconds.

## 3. All incorrections (fix list)

| # | Before | After | Why |
| --- | --- | --- | --- |
| 1 | Buttons, links, chips, thumbs: no `:active` state | `active:scale-[0.97]` with `transition-transform duration-150 ease-out` on every pressable control (cards: `active:scale-[0.99]`) | The UI should answer a press at once, or it feels dead |
| 2 | `work-grid.tsx:61` `duration-700` | `duration-200` with the ease-out curve | Hover feedback over 300ms reads as lag |
| 3 | `project-card.tsx:30` hover scale `duration-500` | `duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]` | Same: it should feel instant but smooth |
| 4 | `field-card.tsx:17` ring `duration-500` | `duration-200` | Colour and ring changes should be instant |
| 5 | `chapter-index.tsx:80` colours `duration-500` | `duration-200` | Navigation state should follow the scroll without trailing behind |
| 6 | `agent-flow.tsx:70` `duration-500` | `duration-300` | Interactive diagram: keep it under 300ms |
| 7 | `values-list.tsx:39,55` padding/margin over `600ms` | Animate `transform: translateX()` and opacity, at `duration-300` | Padding and margin trigger layout on every frame; transform runs on the GPU |
| 8 | `values-list.tsx:73` colours `400ms` | `duration-200` | Hover colour should be instant |
| 9 | `toolkit-lightbox.tsx:123` / `role-lightbox.tsx:178` opacity `duration-500` | Enter at `300ms` ease-out, exit at `200ms` | Modals open fast and close faster |
| 10 | `render-gallery.tsx:152` `duration-[650ms]` | `duration-300` (or remove: render-gallery is unused if the stage replaced it) | Same UI ceiling |
| 11 | `render-stage.tsx:127,144` thumb slide `duration-700` | `duration-500` with the drawer curve `cubic-bezier(0.32,0.72,0,1)` | A strip moving across the screen may take a little longer, but 700ms drags when you click quickly |
| 12 | `switch-on.tsx:89` `duration-[1400ms]` | Keep it (it is a one-time illustrative reveal, not UI feedback); check that reduced motion shortens it | Storytelling motion may run long; feedback may not |
| 13 | `icon-button` lifts on hover over 300ms, with no press state | Add `active:scale-[0.97] active:translate-y-0` | A lift with no press feels unfinished |
| 14 | `Reveal`: every group lands at once | Stagger children 50ms (cards, rows, chips), reusing the existing `delay` prop | Staggering guides the eye in reading order |
| 15 | `Reveal`: 0.8s with 24px travel | 0.6s with 16px travel, `power3.out` | Content that arrives faster feels more confident; 24px reads as floaty |
| 16 | Intro loader: about 2 to 5s on first visit | Cap the wait at about 1.2s (fewer frames or shorter holds), skippable on click or keypress | Visitors leave before they see the site |
| 17 | Home `<title>` duplicates the Web Design page | A distinct home title, e.g. "Mantis Studio: design and development studio, Johannesburg" (wording is your call) | Two pages with one title compete in search |
| 18 | 5 links use the default 50% focus outline | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ring` | A keyboard user needs a ring as clear as the rest of the site's |
| 19 | Chapter index markers 23×24px | Add `.tap-target` (44px hit area, same look) | Meets WCAG 2.2 target size |
| 20 | Quality page intro: "I spent 14 years…" | Rewrite in "we" (copy needed from you) | One studio voice across the site |
| 21 | Stage video loops off screen, with no pause control | Pause when out of view (IntersectionObserver); add a small pause/play control | Saves battery and CPU, and meets WCAG 2.2.2 |

## 4. What is missing from the website

- **A contact form or booking link.** Contact today is email, phone and WhatsApp only. A short form ("what do you need, budget, timeline") or a Cal.com/Calendly link would convert visitors who don't want to write an email.
- **Pricing signals on the service pages.** The home meta description says "from R5,000", but most service pages give no figure or ranges. Clients use this to qualify themselves.
- **Testimonials and client quotes.** There is a "Review us on Google" link, but no reviews are shown on the site.
- **A dedicated work/portfolio page.** Case studies live under Product & UX only; there is no single "Work" index across all services. The nav "Selected work" item needs checking against this.
- **FAQ structured data** on the service pages (the content's Q&A format already suits it). There is also no `Organization`/`LocalBusiness` schema beyond what `businessJsonLd` covers (to verify).
- **Analytics and conversion tracking** for email, WhatsApp and phone clicks. None was found in the code.
- **A 200% zoom pass and a screen-reader walkthrough.** Neither has been tested yet.
- **A motion rule for UI controls.** The written motion rule covers text only. A short rule for controls (press scale, at most 200ms for hovers, 300ms for modals) written beside it keeps future work consistent.
