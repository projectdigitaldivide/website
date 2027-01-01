# Chapter 5 - Work history, checks, open items, conventions, and file map

Part of [HANDOFF.md](../../HANDOFF.md).

## Latest work (January 1, 2027)

- Added 5 full-resolution album photos (Canon EOS R, taken December 23, 2026, 2304 × 1536) to `public/photos/`: `christmas-tree-team-front.jpg`, `christmas-tree-team-back.jpg`, `joseph-at-table-laptop.jpg`, `joshua-couch-laptops.jpg`, and `michelle-three-laptops.jpg`. Each has an entry in `src/data/photos.ts` (now 18 entries) and a row in `public/photos/README.md`. They are not placed on site pages yet. `npm run typecheck && npm run build` passed.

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

## Checks run (December 30, 2026)

- `npm run typecheck && npm run build`: **passed** (0 errors, 16/16 static routes built, including `/workshop-guide`).
- Copy & token audit (`src/app/`, `src/components/`): 0 banned buzzwords, 0 em-dashes, 0 leftover `#46C0A9`, `#A3E8DE`, `CHECK 0`, `Packing slip`, `eBay`, or `Realistic cash value`.
- `curl` checks against production `next start`:
  - `200` on `/`, `/work`, `/workshop-guide`, `/updates`, `/updates/klein-isd-pickup`, `/about`, `/action`, `/sitemap.xml`, `/robots.txt`.
  - `308` redirects verified on `/workshop`, `/curriculum`, `/numbers`, `/newsletter`, `/donate`, `/volunteer`, `/request`.
  - `404` verified on `/hardware`.
  - `POST /api/submit` with `{"_gotcha":"bot"}` returns `200 {"ok":true}`.
  - Rendered HTML verified for `"Why this matters"`, `"Where things stand"`, `"Your donation (USD)"`, `"Open Workshop Guide"`, `"USB-C chargers included"`, `alvin-pickup-loading.jpg`, `"Student-run in Pearland, serving Greater Houston."`, and `workshop-guide` in `sitemap.xml`.

## Open items

1. **Automated browser visual & overflow check:** Chrome remote debugging (`DevToolsActivePort`) was not active in the build environment, so live visual inspection across `1440px` -> `320px` (light & dark) and interactive tab clicking in a real browser should be run next.
2. **Higher-resolution camera originals:** Done December 29, 2026. The 13 pickup and build photos in `public/photos/` and `public/news/` are now the team's full-resolution originals (2304 × 1536; `klein-pickup-3.jpg` is 2223 × 1478), byte-for-byte copies of the camera and phone files.
3. **Real Arduino workshop photos:** Currently uses `/photos/laptop-stacks.jpg` and `/photos/michelle-laughing.jpg` on `/work#workshop`.
4. **Resend domain verification & live form test:** Ensure `RESEND_API_KEY` is configured in Vercel project environment variables for production form delivery.

## File map

```
next.config.ts                Permanent 308 redirects, image config
postcss.config.mjs            Tailwind v4 PostCSS plugin
tsconfig.json                 TypeScript strict config with @/* alias
src/app/
  layout.tsx                  Fonts (Plus Jakarta Sans, Inter, JetBrains Mono), metadata, JSON-LD, theme script
  globals.css                 Tokens, 1px borders, clean flat buttons/cards, dot-grid/blueprint textures, prose, print rules
  page.tsx                    Home ("One issue: from pickup to desk")
  not-found.tsx               HTTP 404 page
  sitemap.ts / robots.ts      Dynamic sitemap (10 URLs) & robots.txt
  api/submit/route.ts         Resend contact + volunteer POST handler
  work/page.tsx               Operational numbers, 2 district cards, BenchInspector, workshop summary
  workshop-guide/page.tsx     Printable 8-week Arduino workshop guide
  updates/page.tsx            Updates list
  updates/[slug]/page.tsx     SSG article renderer (with 2-column trailing photo grid)
  about/page.tsx              Team, first-meeting video, wider circle, quote
  action/page.tsx             Take Action (Request / Donate / Volunteer hub)
src/components/
  Navbar.tsx, Footer.tsx, BrandMark.tsx, ThemeToggle.tsx, Providers.tsx
  MotionPrimitives.tsx        SPRING_TACTILE, FadeUp, StaggerGroup, StaggerItem
  ContactForm.tsx, VolunteerForm.tsx
  home/BenchPipeline.tsx, home/PartsCalculator.tsx
  work/BenchInspector.tsx, work/WorkshopExplorer.tsx, work/PrintGuideButton.tsx, work/CurriculumIcons.tsx
  about/VideoFeature.tsx
  action/ActionHub.tsx
src/data/                     site.ts, inventory.ts, team.ts, contributors.ts, testimonials.ts, photos.ts, curriculum.ts
src/lib/posts.ts              Server-side Markdown loader + UTC date formatter
src/content/posts/            klein-isd-pickup.md, second-build-session.md, introducing-project-digital-divide.md, welcome.md
public/                       All real photos, team portraits, district logos, first-meeting video & poster
```
