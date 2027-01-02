# Chapter 5 - Work history, checks, open items, conventions, and file map

Part of [HANDOFF.md](../../HANDOFF.md).

## Latest work (January 2, 2027)

1. **`/design` + `/review` final polish pass:**
   - De-jargoned `src/data/inventory.ts` and `BenchInspector.tsx` OS testing notes and hardware checks into plain student voice; removed the `<Laptop />` eyebrow and `border-t`/`border-l` dividers, aligned headings to `H1 -> H2 -> H3`, and wrapped the checklist in a soft `bg-wash` panel.
   - Upgraded `BenchPipeline.tsx` into an interactive 4-stage photo walkthrough (`alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `joshua-couch-laptops.jpg`, `bench-joshua.jpg`) with keyboard roving-tab support and reduced-motion respect.
   - Refined Home (`src/app/page.tsx`): 3-line masthead hero with matched-daylight SUV trunk diptych (`alvin-pickup-loading.jpg` + `klein-pickup-3.jpg`), tighter `"Why this matters"` copy with bolder factual anchor, removed clipped watermark behind Heather Brown's quote, and replaced the 3-column routes row with an asymmetric 1+2 composition (`justify-center` on the featured workshop card).
   - Swapped the Dell card photo on `/work` from `laptop-stacks.jpg` to `michelle-holding-laptops.jpg`, added clean seafoam bullet dots under `Request a laptop` in `ActionHub.tsx`, deleted unused `PrintGuideButton.tsx` and dead `FadeUp`/`StaggerGroup`/`StaggerItem` wrappers in `MotionPrimitives.tsx` (unwrapped in `about/page.tsx`), removed 7 narration comments, and fixed the duplicate `<h1>` inside `WorkshopExplorer.tsx`'s print cover.
2. **Humanizer, `/review` de-AI pass, color workshop PDF, and streamlined `/action` (`803d253`):**
   - Tightened copy across Home, About, `team.ts`, `curriculum.ts`, and update posts using `/humanizer`.
   - Removed the `200 / 2 / $0` and 5-column stat grids, numbered `1–4` hairline lists, quote accent bars, and divider lines across Home, `/work`, `/about`, and `PartsCalculator`.
   - Lifted light and dark palette saturation (`#1D5B79` maritime slate, `#2EBFA9` seafoam, `#E4F6F2` tint, `#152834` / `#111E26` dark bands; WCAG AA/AAA `4.66–15.78:1`) and bumped prose/detail text to `16px–17px`.
   - Streamlined `/action` (`Get involved`) into one scrollable page (`#donate` -> `#volunteer` -> `#request` at the end) with one unified `ContactForm`.
   - Rebuilt `curriculum.ts` and `WorkshopExplorer.tsx` with a **4-week core (5 pages)** and **6-week full (7 pages)** track switcher and color, margin-safe (`@page { size: letter; margin: 0; }`) PDF layouts.
2. **Logo-matched editorial redesign & `/design-research` polish (`114b51d`):**
   - Generated crisp transparent origami hummingbird WebP cutouts (`public/brand-mark-light.webp`, `public/brand-mark-dark.webp`) from `public/PDD2048light.jpg` and updated `BrandMark.tsx` to render unboxed transparent marks.
   - Sampled exact palette from the logo assets (`#4CB7A9` seafoam, `#2C546C` maritime slate, `#1D262D` dark bands) across light (`#FCFDFD` / `#EDF7F5` / `#F4F7F8`) and dark (`#151D23` / `#1B252D` / `#10171C`) modes in `globals.css`, verified at WCAG AA/AAA across all token pairs.
   - Swapped `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` for variable `Bricolage Grotesque` + `DM Sans` (`layout.tsx`) and stripped UI `font-mono` everywhere except `WorkshopExplorer` code blocks and `<code>pdd:theme</code>` in `/privacy`.
   - Slimmed `Navbar.tsx` to a 4-link translucent bar (`Our work`, `Updates`, `About`, `Get involved`, no duplicate CTA button, full wordmark visible at `320px`) and removed trailing redirect-button clutter across Home, `/about`, `/work`, `/updates`, and `/action`.
   - Removed `VideoFeature` from `/about` (keeping `first-meeting.mp4` and `VideoFeature.tsx` on disk), fixed left-edge alignment on `"What school staff say"`, and converted the sponsor CTA into a calm inline email link.
   - Fixed `/action` (`Get involved`) hash-scroll clipping via `panel-*` IDs so `#request`, `#donate`, and `#volunteer` land cleanly at `scrollY: 0` with `opacity: 1` initial mount, enforced 1 primary + 2 secondary buttons on Donate, tightened `PartsCalculator` `$25` spacing, framed Home's Latest update card with an `ArrowUpRight` affordance, and brought all visible interactive links up to `>= 44 px` tap height.
2. **Accessibility follow-up on the January 1 audit fixes:**
   - Raised the `/workshop-guide` code blocks from `13px` to `14px` (`text-sm`), closing the last sub-`14px` text on the site.
   - Enlarged the skip link to a `44px`-tall target when focused (`src/app/layout.tsx`).
   - Closed the mobile menu on taps of the logo or a nav link for the current page, where the pathname does not change (`src/components/Navbar.tsx`). Escape, focus return, and cross-route link clicks already worked.
   - Updated `HANDOFF.md`, Chapters 2–4, and `public/photos/README.md` to match the assets and behavior on `main` (brand marks, favicon, OG image, WebP derivatives, and the album photos used in `winter-break-build-session.md`).
2. **Editorial scale-contrast pass & `/review` polish (`Option 2`):**
   - Rebuilt Home (`src/app/page.tsx`) to eliminate six consecutive 50/50 split sections: 3-line hero with `Request a laptop` + `Donate parts`, full-width `200 / 2 / $0` proof strip (with `"0 placed with students yet"` stated once on the page), centered `"Why this matters"` prose, quiet centered Heather Brown pull quote band, 4-step horizontal `BenchPipeline` strip above a `joseph-with-stacks.jpg` / `bench-joshua.jpg` diptych, clean 3-column planned-routes row, tightened `#1E4959` `PartsCalculator` (duplicate unit-cost line removed; hosts `DistrictDrawer`), and compact horizontal Latest update strip (fixed `640px–767px` grid wrapping).
   - Merged the duplicate `"What we collected"` and `"Where it came from"` district grids on `/work` into one unified showcase with logos, dates, specs, chargers, estimate footnote, and Klein ISD story link; switched district mono label to `text-teal-mid`.
   - Unified photo/card corners to `rounded-xl` (`page.tsx`, `updates/page.tsx`), fixed inline `HCB.` spacing in `Footer.tsx` and `ActionHub.tsx` (`whitespace-nowrap`), collapsed the unused `tone` prop in `DistrictDrawer.tsx`, and removed no-op `FadeUp` wrappers from `page.tsx`, `work/page.tsx`, and `updates/page.tsx`.
   - Fixed focus-ring contrast on dark surfaces via scoped `--focus` overrides (`PartsCalculator` petrol band + inset card, `Footer`), removed `opacity-45` from zero-value calculator outputs (fixing `2.13:1` / `2.41:1` contrast failures), replaced hardcoded `text-slate-100/90` with `text-white/90`, added digit-only clamping (`<= 10000`) to `handleAmountChange`, and removed the silent `$5` fallback so cleared/`0` input links to bare `donate.hcbUrl` (`Donate via HCB`).

## Latest work (January 1, 2027)

1. **Five new album photos added (`7b7c2f3`):**
   - Added 5 full-resolution album photos (Canon EOS R, taken December 23, 2026, 2304 × 1536) to `public/photos/`: `christmas-tree-team-front.jpg`, `christmas-tree-team-back.jpg`, `joseph-at-table-laptop.jpg`, `joshua-couch-laptops.jpg`, and `michelle-three-laptops.jpg` (18 entries in `src/data/photos.ts`).
2. **Audit fixes, media optimization, warmth & trust upgrades, and new post (`609ad00`):**
   - Fixed `/action` URL-driven tab/hash routing (`#contact-note`, capture-phase click listener, `pushState`/`popstate`) and added shared `useRovingTabs` keyboard/ARIA navigation across all four tab widgets.
   - Generated compressed brand marks (`brand-light.webp` 1.1 KB, `brand-dark.webp` 0.9 KB), favicon (`favicon.webp`/`favicon.png`), `1200x630` `/og-image.jpg`, and responsive `640w`/`1200w` WebP derivatives in `public/optimized/` via `src/lib/images.ts` while keeping all originals untouched.
   - Updated Home H1 to `"Getting retired school laptops ready for Houston students."`, fixed `Escape` close + focus return on mobile menu, fixed `/workshop-guide` heading order (`h1 -> h2 -> h3`), removed all `text-xs` and hardcoded bracket hexes, raised all tap targets to `>= 44 px` (using an invisible `::after` hit area on `HCB.` in `Footer.tsx` and `ActionHub.tsx`), removed SSR `opacity: 0`, and added `preload="none"` on the `/about` video.
   - Added `/privacy` (linked in footer and sitemap), field-level form validation with `aria-invalid` and real server error alerts, `#EEF4F6` petrol tint + `#2A7286` mid-teal warmth tokens, dark-mode `PartsCalculator` inset tokens, Heather Brown's quote beside `"Why this matters"`, expandable `"Work at a school district?"` drawer (`DistrictDrawer`), public HCB receipts link (`https://hcb.hackclub.com/project-digital-divide`), and `/about` `"Show baby photos"` toggle (`TeamGrid`).
   - Published `winter-break-build-session.md` (`Automating our Klein ISD setup`, dated `2026-12-23T20:00:00Z`) using `christmas-tree-team-front.jpg` as cover (automatically updating Home's Latest update) and `joshua-couch-laptops.jpg` + `joseph-at-table-laptop.jpg` in the 2-column gallery.
3. **Live rolling `PartsCalculator` & final editorial polish (`c49158d`):**
   - Upgraded `PartsCalculator.tsx` with a prominent display-sized `$` input, 4-preset strip (`$5`, `$15`, `$25`, `$50`), and a 3-column live rolling output (`chargers` / `batteries` / `SSDs`) respecting `prefers-reduced-motion`, plus `sr-only` `aria-live="polite"` announcements.
   - Removed remaining `AnimatePresence mode="wait"` tab delays in `BenchInspector.tsx` and `WorkshopExplorer.tsx`, removed routine `ArrowRight` icons on standalone links across `src/app/`, replaced `[✓]` squares in `BenchPipeline.tsx` with plain `1–4` monospace numbers, varied Home/Updates photo framing (`rounded-md`, `4:3`), sentence-cased older post titles, and added the 3-part design rubric to `docs/handoff/02-design-and-system.md`.

## Latest work (December 29, 2026)

1. **Ground-up Next.js 15 App Router rebuild:**
   - Migrated from React 18 + Vite SPA to Next.js 15 (`15.5.31`) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion.
   - Consolidated 8 routes into 5 focused pages (`/`, `/work`, `/updates`, `/about`, `/action`), added `308` permanent redirects in `next.config.ts` from all legacy paths (`/numbers`, `/workshop`, `/curriculum`, `/newsletter`, `/newsletter/:slug`, `/get-involved`, `/donate`, `/volunteer`, `/request`), kept `/hardware` as real `404`, migrated `/api/submit` to `src/app/api/submit/route.ts`, and added dynamic `sitemap.ts` and `robots.ts`.
   - Ported all real data (`inventory`, `team`, `contributors`, `testimonials`, `photos`, `curriculum`, `site`) to strict TypeScript and preserved both Markdown posts.
2. **Anti-slop "One issue: from pickup to desk" upgrade:**
   - Replaced `Newsreader` + muted slate/teal washes with `Plus Jakarta Sans` (700/800, `-0.03em` tracking), `Inter`, and `JetBrains Mono`, paired with crisp cream dot-grid paper (`#FAF8F3`), `#0F172A` Ink, `#46C0A9` Vibrant Teal, `#0D9488` Deep Teal, and `#A3E8DE` Pale Cyan (zero orange).
   - Applied `2px` ink borders, solid offset shadows, `3px` focus rings, `44px` minimum tap targets, `-3px` hover lifts, `0.98` active press, and zero-overshoot `SPRING_TACTILE` (`bounce: 0, duration: 0.35`) with instant opacity fades under `prefers-reduced-motion`.
   - Rebuilt Home with a Dark Ink cover (`alvin-pickup-loading.jpg` tilted white-framed print), 3 clickable ledger cards overlapping `joseph-with-stacks.jpg` + a 2-row monospace packing slip, an interactive 4-step `BenchPipeline` (`bench-joshua.jpg` + `"Bench proof"` sticker), an uneven 3-route placement spread (`Build It, Keep It Workshops` wide feature with `michelle-holding-laptops.jpg` + `Counselor Referrals` + `2-Week Lending`), the interactive Bright Teal **HCB Parts Calculator** (`?amount=[cents]`), and a left-aligned latest update card. Removed the Arduino teaser from Home.
3. **Four separate newsletter posts restored (commit `4e5acbc`, rebased onto `661a0c6`):**
   - Split the merged `alvin-isd-100-laptops.md` back into `second-build-session.md`, `introducing-project-digital-divide.md`, and `welcome.md` alongside `klein-isd-pickup.md`, with clean copy, a 2-column trailing photo grid on `/updates/[slug]`, and `308` redirects from `/updates/alvin-isd-100-laptops` and `/newsletter/alvin-isd-100-laptops`.
   - Preserved `317c662` (`README.md` Next.js update) and `661a0c6` (full-resolution originals for all 13 pickup and build photos).
4. **Visual de-AI pass (December 29, 2026):**
   - Replaced cream `#FAF8F3` / `#F2EFE7` surfaces, `2px` black borders, and hard offset shadows with pure white (`#FFFFFF`), cool light gray (`#F4F6F8`), and quiet `1px` borders (`#E2E8F0` on light, `border-white/15` on dark) across `globals.css` and all pages/components.
   - Slimmed `Navbar.tsx` into a `#FFFFFF` utility bar (`h-14 md:h-16`) with medium-weight links and a flat `rounded-md` teal `Request a laptop` button.
   - Simplified Home hero buttons to one flat teal `Request a laptop` CTA plus text-and-arrow links, removed the tilted Polaroid frame, replaced the overlapping KPI cards with raw oversized typography (`200`, `2`, `$0`) separated by `border-white/15` dividers beside `joseph-with-stacks.jpg`, removed the `"Bench proof"` sticker, and tightened section spacing.
   - Updated `PartsCalculator.tsx` with `"Your donation (USD)"` and a 2×2 preset grid.
   - Fixed `/about` spacing by stacking `"First meeting, 2026."` above the video and turning `"Outreach & volunteers"` into an even 2-column card grid.
5. **Unified `#1E4959` Deep Petrol Slate overhaul & `/workshop-guide` split (December 30, 2026):**
   - Replaced `#46C0A9` mint and `#0F172A` dark hero mismatch with Deep Petrol Slate (`#1E4959`, matching `PDD2048light.jpg`), `#FFFFFF` / `#F6F7F8` surfaces, `#E4E7EC` hairlines, and `#18181B` charcoal ink/footer.
   - Rebuilt Home on light `#FFFFFF`, added the plainspoken `"Why this matters"` section, removed the monospace Packing Slip and `CHECK 01`–`04` tags, and updated `PartsCalculator` to `#1E4959`.
   - Streamlined `/work` to lead with operational numbers (`200`, `200`, `2`, `~1 in 5`, `0`), folded chargers into the 2 district cards (removing the blank 3rd card), shrank the valuation estimate to a single footnote line, swapped `alvin-pickup-hand-truck.jpg` to `alvin-pickup-loading.jpg`, and moved the 8-week Arduino LMS to `/workshop-guide` (added to `sitemap.ts`).
   - Updated `/about` H1 to `"Student-run in Pearland, serving Greater Houston."` to match the 4-student `klein-pickup-1.jpg` photo.

## Checks run (January 2, 2027)

- `npm run typecheck` and `npm run build`: **passed** (0 errors, 18/18 static routes).
- Browser check (Playwright, production `next start`):
  - `/workshop-guide` at `1280px`: smallest visible text `14px`, code blocks `14px`, one `h1` with no skipped heading levels, focused skip link `136 × 44px`.
  - At `390px`: `/workshop-guide` has no horizontal overflow and `14px` code text; the mobile menu closes after tapping the current-page nav link (`Our work` on `/work`) and after tapping the logo on `/`.
  - Option 2 & `/review` pass (`1440`, `1280`, `768`, `640`, `375`, `320 px`, light & dark): zero console/page/network errors, zero overflow across `/`, `/work`, `/updates`, and `/action`, zero `< 14 px` text, `>= 44 px` tap targets (`HCB.` at `47 px` height with tight kerning before the period), zero skipped heading levels, zero contrast failures on Home (incl. `$5` zero-value calculator outputs in light & dark), focus-ring contrast verified at `8.01–12.29:1` across petrol links/drawer, `#hcb-amount`, and footer `HCB` link, `PartsCalculator` edge cases verified (empty → bare HCB URL / `Donate via HCB`, `20000` → clamped `10000`, `3` → `?amount=300`), and keyboard tab order through `PartsCalculator` + `DistrictDrawer` verified.
- The January 1 Playwright pass missed the `13px` code text and the unfocused skip link; both are fixed and rechecked above.

## Checks run (January 1, 2027)

- `npm run typecheck && npm run build`: **passed** (0 errors, 18/18 static routes built, including `/privacy` and `/updates/winter-break-build-session`).
- Static grep audits: `0` `text-xs`, `0` hardcoded bracket hexes (`[#...]`), `0` `mode="wait"`, `0` `ArrowRight` in `src/app/`.
- Live production verification on `https://www.projectdigitaldivide.org`: `200` on `/`, `/privacy`, `/updates/winter-break-build-session`; `308` redirects on `/numbers` and `/donate`; `404` on `/hardware`; `POST /api/submit` honeypot returns `{"ok":true}`.

## Open items

1. **Real phone check & live form test:** Open `https://www.projectdigitaldivide.org` on a physical phone (iOS Safari/Chrome) to verify calculator `?amount=` prefill and wrapping, and submit one real test note on `/action` to confirm `RESEND_API_KEY` delivers to `projectdigitaldivide.org@gmail.com`.
2. **Finished laptop desk photo:** Shoot one bright photo of a single finished laptop turned on at a desk so families can picture what a student opens at home.
3. **Real Arduino workshop photos:** Currently uses `/photos/joshua-working-laptop.jpg` on `/work#workshop` and `/photos/michelle-laughing.jpg` on `/workshop-guide`.
4. **Optional parent reassurance line on `/action#request`:** Add a one-line reply-window note once the team locks in its schedule.

## File map

```
next.config.ts                Permanent 308 redirects, image config
postcss.config.mjs            Tailwind v4 PostCSS plugin
tsconfig.json                 TypeScript strict config with @/* alias
src/app/
  layout.tsx                  Fonts (Plus Jakarta Sans, Inter, JetBrains Mono), metadata, OG/favicon, JSON-LD, theme script
  globals.css                 Tokens (#1E4959, #EEF4F6, #2A7286, dark inset overrides), hairlines, prefers-contrast, prose, print rules
  page.tsx                    Home (hero, 200/2/$0 proof strip, Why this matters, Heather Brown quote, BenchPipeline, 3 routes, PartsCalculator + DistrictDrawer, Latest update strip)
  not-found.tsx               HTTP 404 page
  privacy/page.tsx            Plain-language privacy summary
  sitemap.ts / robots.ts      Dynamic sitemap (12 URLs) & robots.txt
  api/submit/route.ts         Resend contact + volunteer POST handler
  work/page.tsx               Operational numbers, unified district showcase, BenchInspector, workshop summary
  workshop-guide/page.tsx     Printable 8-week Arduino workshop guide
  updates/page.tsx            Updates list (featured + hairline-divided horizontal list)
  updates/[slug]/page.tsx     SSG article renderer (with 2-column trailing photo grid)
  about/page.tsx              Team (with baby-photo toggle), first-meeting video, wider circle, quote
  action/page.tsx             Take Action (Request / Donate / Volunteer hub)
src/components/
  Navbar.tsx, Footer.tsx, BrandMark.tsx, ThemeToggle.tsx, Providers.tsx, Tabs.tsx
  MotionPrimitives.tsx        SPRING_TACTILE, no-JS-safe FadeUp/Stagger wrappers
  ContactForm.tsx, VolunteerForm.tsx
  home/BenchPipeline.tsx, home/DistrictDrawer.tsx, home/PartsCalculator.tsx
  work/BenchInspector.tsx, work/WorkshopExplorer.tsx, work/CurriculumIcons.tsx
  about/TeamGrid.tsx, about/VideoFeature.tsx
  action/ActionHub.tsx
src/data/                     site.ts, inventory.ts, team.ts, contributors.ts, testimonials.ts, photos.ts, curriculum.ts
src/lib/images.ts             Responsive 640w/1200w WebP asset map
src/lib/posts.ts              Server-side Markdown loader + UTC date formatter
src/content/posts/            winter-break-build-session.md, klein-isd-pickup.md, second-build-session.md, introducing-project-digital-divide.md, welcome.md
public/                       Original camera photos, district logos, video, brand/favicon/OG assets
public/optimized/             Compressed responsive WebP derivatives (640w, 1200w, team portraits)
```
