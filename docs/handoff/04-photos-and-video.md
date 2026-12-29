# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

> **December 28, 2026 - Home follow-up photos, fonts, deferred motion, and fallback (this commit, on top of `4d6c3c2`).** No image files or crops were added. This supersedes the earlier December 28 note below and older Home photo, font, or motion state text:
>
> - **Home placements (unchanged):** `PhotoStack` = `/photos/alvin-pickup-loading.jpg` (first, `loading="eager"`, `fetchpriority="high"`, Home-only preload), `/photos/laptop-stacks.jpg`, `/news/klein-pickup-1.jpg`; `BatchSwitcher` = `/photos/laptop-stacks.jpg` (Alvin) and `/news/klein-pickup-2.jpg` (Klein); latest update cover = `/news/klein-pickup-1.jpg`; bench card = `/photos/joshua-working-laptop.jpg`. All Home non-first images (other two prints, both batch photos, latest cover, bench photo) are `loading="lazy"` with `decoding="async"`; sizes are 800x533 (3:2 crops). `HomeHero.jsx`, `WhatWeDo.jsx`, and `.hero-scrim` stay deleted; `/bench-joshua.jpg` is still unused.
> - **Home photo treatment.** `PhotoStack` prints keep 8px white frames (`p-2`), 2px ink borders, fixed ink hard shadows `4px 4px 0 #0F172A`, rotations `-3deg`, `2deg`, `-1deg`, and a caption strip rendered as `<figcaption class="pdd-mono ...">` (JetBrains Mono, uppercase, 10-11px) inside the print. Batch and latest images are plain `<img>` inside `pdd-*` cards (no `Photo`, no `.photo-zoom` on the latest cover); the bench card uses a fixed white "On the bench" sticker. Dark mode is handled by `.home-pdd` / `.dark .home-pdd` tokens; print frames and the sticker stay fixed white/ink.
> - **Fonts and motion.** `index.html` loads Inter 400..800, Plus Jakarta Sans 700/800, and JetBrains Mono 500/700 (`Inter...&family=Plus+Jakarta+Sans...&family=JetBrains+Mono...`). `src/index.css` adds `--font-mono`; `tailwind.config.js` maps `font-mono` to it, and Home uses `.pdd-mono` for captions/labels. `motion@^15.0.3` is imported only by `Home.jsx` (`AnimatePresence`, `LazyMotion`, `m`, `useReducedMotion`) and `src/lib/motionFeatures.js` (`domMax`). `LazyMotion features={loadFeatures}` loads `motionFeatures-*.js` (135.14 kB raw / 47.37 kB gzip) async after first paint; main JS is `index-*.js` 531.17 kB / 163.19 kB gzip. Click, x-only drag past 56px or 420 px/s, or Enter/Space cycles the stack; a 250ms drag-click guard prevents duplicates, focus moves to the new top card, and smaller drags snap back (`dragSnapToOrigin`, no constraints). On feature-load failure, `motionFailed` adds `motion-off`, `PhotoStack`/`BatchSwitcher` render plain static `div`s with working click/keyboard/tab behavior, hint reads "Click photo", and `.home-pdd.motion-off [data-reveal]` shows reveal blocks. Reduced motion disables drag, uses a 220ms opacity fade with instant position jump, a static pill, and no hover/reveal transforms.
> - **Checks.** Build exit 0: 2336 modules; CSS `index-BD0bAL0B.css` 63.30 kB (11.27 kB gzip); `motionFeatures-D6IDVk2f.js` 135.14 kB (47.37 kB gzip); JS `index-x5-ekdmE.js` 531.17 kB (163.19 kB gzip); sitemap 10 URLs. Local browser checks passed for click/drag thresholds/keyboard focus/tabs/390px overflow/reduced motion/blocked-chunk fallback. Not checked: real touch hardware, live deploy, separate dark-mode visual audit.


> **December 28, 2026 - Home redesign photos, fonts, and motion (superseded by the follow-up note above; code commit `9914e86` `feat(home): rebuild the home page with an animated photo stack`, pushed straight to `main`, docs `7d2617b`; cleanup commit `682a966`).** No image files or crops were added. Home placements and treatment changed:
>
> - **Home placements now:** `PhotoStack` = `/photos/alvin-pickup-loading.jpg` (first, `loading="eager"`, `fetchPriority="high"`; also the Home-only preload target), `/photos/laptop-stacks.jpg`, `/news/klein-pickup-1.jpg` (both lazy); `BatchSwitcher` = `/photos/laptop-stacks.jpg` (Alvin) and `/news/klein-pickup-2.jpg` (Klein); bench proof = `/photos/joshua-working-laptop.jpg`; latest update cover = the Klein post cover `/news/klein-pickup-1.jpg`. The old Home `HomeHero` photo, WhatWeDo trio, and `/bench-joshua.jpg` help block are gone; `/bench-joshua.jpg` is no longer used on the site. `HomeHero.jsx`, `WhatWeDo.jsx`, and the `.hero-scrim` rule in `src/index.css` are deleted (commit `682a966`).
> - **Home photo treatment (local to `src/pages/Home.jsx`):** each `PhotoStack` print has an 8px white frame (`p-2`), 2px ink border, ink hard shadow `4px 4px 0 #0F172A`, and rotations `-3deg`, `2deg`, `-1deg`. Captions are uppercase JetBrains Mono 500 strips inside the print (for example "Alvin ISD pickup — 100 Dell Latitude 3130s", "100/100 cleaned, de-stickered & benchmarked", "Klein ISD warehouse — 100 Lenovo 500e Chromebooks"); they are not `<figcaption>` elements. All other pages keep plain `rounded-xl` photos with no frames and no visible captions. The 800 px source limit still applies (Home photos are all 800 px wide; higher-resolution originals stay open).
> - **Fonts.** `index.html` now loads Plus Jakarta Sans 700/800, Inter variable 400..800, and JetBrains Mono 500/700: `https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap`. JetBrains Mono 500 is used only on Home (labels, captions, chips, badges, tabs, hint pill).
> - **Motion dependency.** `motion@^15.0.3` is added to `package.json` and `package-lock.json` and imported only by `src/pages/Home.jsx`. It drives the `PhotoStack` spring toss on click, drag over 32px, or Enter/Space (exiting top card `z-index: 40`, `pointer-events: none`), the sliding tab pill (`layoutId="activeBatch"`), scroll reveals, and hover lifts. Under `useReducedMotion()`, drag is off, click advances with an opacity fade, and reveals end at `opacity: 1; transform: none`. The old blurred `heroPlaceholder` data URI is gone with `HomeHero.jsx`; the Home-only preload in `index.html` stays (comment now "first Home photo"). Checks and fragility notes are in `HANDOFF.md` and chapter 5.
>
> **December 26, 2026 - crops removed.** The three design-review crop files (`public/photos/chargers.jpg`, `public/team/evelyn-headshot.jpg`, `public/team/rico-straight.jpg`) were deleted on December 26, 2026. About uses the originals `/team/evelyn.jpg` and `/team/rico.webp` in the 4:5 `Photo` frame; the Numbers chargers card has no photo.

> **December 25, 2026 - route hierarchy redo and photo-led style refresh committed and pushed (commit `8c029c0`, on top of `bb3f28a`; docs update in the next commit).**
>
> - **Current pushed tree:** routes are `/workshop` (was `/curriculum`) and `/get-involved` (was `/donate`), with redirects from the old paths; the Home hero is `/photos/alvin-pickup-loading.jpg` (hero overlay with scrim and preload), not `klein-pickup-3.jpg`; Volunteer uses `/photos/michelle-laughing.jpg`; Get involved has a closing duet of `/photos/alvin-pickup-trunk.jpg` and `/news/klein-pickup-3.jpg`; Workshop uses `/photos/laptop-stacks.jpg` and `/photos/michelle-laughing.jpg` (3:2, `print:hidden`); `/bench-joshua.jpg` is used in the Home help block.
> - **Photo-led style refresh (implemented):** spec `docs/superpowers/specs/2026-12-25-photo-led-style-refresh.md`, plan `docs/superpowers/plans/2026-12-25-photo-led-style-refresh.md`. All page photos use the shared `Photo` component (`src/components/Photo.jsx`) with fixed ratios (3:2 default, 4:3 for the Numbers model row only, 4:5 portraits, 16:9 video) and `rounded-xl`. `photos.benchJoshua` is added (13 entries); `batches` carry `photo` and `photoAlt`. No image files or crops were added; fit checks passed (equal row heights, all photos loaded with alt, no new 800 px-source placement wider than about 600 CSS px). Linked photos zoom to 1.02 on hover (hover-capable devices) and keyboard focus-visible; reduced motion disables the zoom via `.photo-zoom`.
>
> Placements (pushed):
>
> | Page | Placement | Photo(s) | Ratio |
> | --- | --- | --- | --- |
> | Home | Hero (keep) | `/photos/alvin-pickup-loading.jpg` | 3:2 mobile / cover desktop |
> | Home | WhatWeDo trio (replaces the single 4:3) | `/news/klein-pickup-2.jpg`, `/photos/joshua-working-laptop.jpg`, `/photos/laptop-stacks.jpg` | 3:2 |
> | Home | Latest update linked cover (zoom) | latest post cover | 3:2 |
> | Home | Help block, new large photo | `/bench-joshua.jpg` (1600 px) | 3:2 |
> | About | Header | `/news/klein-pickup-1.jpg` (eager) | 3:2 |
> | About | Team 3, Wider circle 2 | team and contributor portraits | 4:5 |
> | Numbers | Model row (keep) | `/photos/laptop-stacks.jpg`, `/news/klein-pickup-3.jpg` (chargers card has no photo) | 4:3 |
> | Numbers | Where it came from, 2 batch columns | `/photos/alvin-pickup-hand-truck.jpg`, `/news/klein-pickup-2.jpg` | 3:2 |
> | Get involved | Closing duet (replaces the 2:1 photo) | `/photos/alvin-pickup-trunk.jpg`, `/news/klein-pickup-3.jpg` | 3:2 |
> | Volunteer | Left photo | `/photos/michelle-laughing.jpg` | 3:2 |
> | Workshop | Hero and capstone (print hidden) | `/photos/laptop-stacks.jpg`, `/photos/michelle-laughing.jpg` | 3:2 |
> | Newsletter | Featured + earlier-post thumbnails (zoom; thumbnails now show on mobile) | post covers | 3:2 |
> | Story post | Cover, section photos (2 cols when 2+), extras grid max 3 cols; `rounded-xl` | existing story photos | 3:2 |
>
> Fit rules: same ratio per row; no new 800 px-source placement wider than about 600 CSS px (the Home hero stays the only full-bleed exception); real photos only; no visible captions; no new image files or crops. Request, 404, and (until real Arduino photos exist) Workshop get no new photos. Sections 9.2 and 9.3 below are updated for this pass; the trunk-photo request note in 9.1 predates the hero change (the hero now uses `/photos/alvin-pickup-loading.jpg`, also 800 px wide).

## 9. Photos, media, and the video

### 9.1 Where the photos came from (and why not Instagram)

- **LinkedIn** (`https://www.linkedin.com/company/project-digital-divide/posts/`). The public company posts page loads without a login and holds 3 posts with 13 real photos at 800 px wide (800x533; klein-pickup-3 is 800x531). The larger LinkedIn variants (`feedshare-shrink_1280` and similar) return 403, so 800 px is the largest copy available there. The build session pulled 12 of the photos into the site (`.freebuff/photos/li_01.jpg` ... `li_12.jpg`, gitignored). On December 23, 2026 the missing 13th photo (the last photo in the November 14 intro post) was added to the repo as `public/photos/alvin-pickup-hand-truck.jpg`. All 13 photos are in `public/` and shown in the album at `public/photos/README.md`, which also lists the team photos, logos, and the file and raw-link paths for each image.
- **Higher-resolution trunk photo (open).** When the email was sent, the Home hero used `/news/klein-pickup-3.jpg` (800x531); the December 25 hierarchy redo moved the hero to `/photos/alvin-pickup-loading.jpg` (800x533), so a camera original is now worth asking for for that photo too. No larger copy exists in the repo, Google Drive, Google Docs, Gmail, GitHub issues, or PRs. On December 25, 2026, Michelle emailed the team account (`projectdigitaldivide.org@gmail.com`) with Joseph in Cc (`josephbhu2010@gmail.com`), subject "Original trunk photo from the Klein ISD pickup?" (Gmail thread `1a2aaef46294db4a`), asking for the camera original or a larger copy. No reply as of December 25, 2026. Swap it in at the same crop when it arrives. December 28, 2026: `/photos/alvin-pickup-loading.jpg` is still the first Home photo (now in the `PhotoStack`, no longer a full-bleed hero) and is still 800 px wide.
- **Instagram** (`https://www.instagram.com/projectdigitaldivide/`). The profile page returns a login wall to logged-out requests and exposes no post photos, so photos cannot be pulled from it programmatically. If Instagram photos are wanted, export them by hand and add them through `src/data/photos.js`.
- **Team photos and crops.** The repo's own team photos (`public/team/*`) supply the About portraits and contributor photos. The design review pass made three JPEG crops with `ffmpeg` from existing real photos (originals untouched): `public/photos/chargers.jpg` from the charger box in `klein-pickup-3.jpg`, `public/team/evelyn-headshot.jpg` from `evelyn.jpg`, and `public/team/rico-straight.jpg` from `rico.webp`. All three crop files were deleted on December 26, 2026, so no crop files remain. About uses the originals `/team/evelyn.jpg` and `/team/rico.webp` in the shared 4:5 `Photo` frame, and the Numbers chargers card has no photo.

Decision on record: **use LinkedIn** for photos from the project's posts; it is public, holds full photos, and the post text gives true context for the photos.

### 9.2 File list and where each photo is used

| File | What it shows | Source | Used in (after the December 28, 2026 Home redesign) |
| --- | --- | --- | --- |
| `/news/klein-pickup-1.jpg` | The team outside the Klein ISD warehouse with the new Chromebooks (four people holding laptops) | LinkedIn li_01 | Home `PhotoStack` print (lazy) + latest-update linked cover (zoom); About header (eager, 3:2); Newsletter featured cover (linked, zoom); Klein post cover (`image` frontmatter) + body photo; alt in frontmatter and body is "The team outside the Klein ISD warehouse with the new Chromebooks." |
| `/news/klein-pickup-2.jpg` | The team with the loaded car / open trunk after the Klein ISD pickup | LinkedIn li_02 | Home `BatchSwitcher` Klein panel photo; Numbers "Where it came from" Klein column (3:2); Klein post body |
| `/news/klein-pickup-3.jpg` | Trunk packed with Lenovo 500e Gen 3 Chromebooks and chargers | LinkedIn li_03 | Numbers Lenovo card (4:3); Get involved closing duet (3:2); Klein post body |
| `/photos/alvin-pickup-loading.jpg` | Three team members loading a box of Dell Latitude 3130s into a car | LinkedIn li_09 | Home `PhotoStack` first print (eager, Home-only preload); story post lead photo (full-width, no frame; story posts do not use `coverInBody`); Newsletter earlier-post thumbnail (3:2, shown at all widths, linked with zoom) |
| `/photos/alvin-pickup-trunk.jpg` | A box of Dell Latitude 3130s in the trunk | LinkedIn li_10 | Get involved closing duet (3:2, left photo) + story extras grid (3:2) |
| `/photos/alvin-pickup-hand-truck.jpg` | Hand truck loaded with stacks of Dell Latitude 3130s in a home entryway while a team member carries one to the front door | LinkedIn li_13 | Numbers "Where it came from" (3:2, Alvin column) + story "The pickup" section |
| `/photos/laptop-stacks.jpg` | Stacks of Dell Latitude 3130s on the floor, one open and booting | LinkedIn li_12 | Home `PhotoStack` print + `BatchSwitcher` Alvin panel photo; Numbers Dell card (4:3); Workshop hero photo (3:2, `print:hidden`); story "Testing on 4 GB of RAM" section |
| `/photos/michelle-holding-laptops.jpg` | Michelle holding two cleaned Dell Latitude 3130s | LinkedIn li_04 | Story "Testing on 4 GB of RAM" section (About no longer uses a gallery strip) |
| `/photos/michelle-laughing.jpg` | Michelle laughing beside an open laptop during a build session | LinkedIn li_07 | Volunteer page (3:2 photo beside the form); Workshop capstone photo (3:2, `print:hidden`); story extras grid |
| `/photos/joshua-working-laptop.jpg` | Joshua working on a Dell laptop at a table | LinkedIn li_08 | Home bench proof card + story "What's next" section |
| `/photos/joshua-coffee-break.jpg` | Joshua holding a mug on a break at the build table | LinkedIn li_05 | Story extras grid only (not in `src/data/photos.js`; the file stays in `public/photos/` for the post) |
| `/photos/joseph-with-stacks.jpg` | Joseph kneeling beside stacks of Dell Latitude 3130s | LinkedIn li_11 | Story extras grid only |
| `/photos/asleep-on-laptops.jpg` | A team member resting their head on a stack of laptops at the table | LinkedIn li_06 | Story extras grid only |
| `/bench-joshua.jpg` | Joshua at the bench with three laptops running different systems | Repo asset | Not used on the site now (was the Home help block until the December 28, 2026 redesign); kept in the repo |

Team and contributor photos: `/team/michelle.jpg`, `/team/joseph.jpg`, `/team/josh.jpg` (About leads, 4:5 frame via `object-cover`), `/team/evelyn.jpg` and `/team/rico.webp` (About wider circle, 4:5; the crop files `evelyn-headshot.jpg` and `rico-straight.jpg` were deleted on December 26, 2026), and the unused baby photos `/team/babyjoseph.jpg`, `/team/babyjoshua.jpg`, `/team/babymichelle.jpg`. The old bio-dialog baby-photo toggle was removed in the design review pass; the baby photos stay in `public/team/` but are not referenced by code.

Other assets: `/PDD2048light.jpg` and `/PDD2048dark.jpeg` (logo tiles cropped by `BrandMark` with `scale-[1.38]` in Navbar and Footer so the bird itself reads about 30-33px), `/logo.webp` (favicon and default OG image), `/partners/alvin-isd.png`, `/partners/klein-isd.png` (Numbers batch blocks and About partner blocks; both use the `.logo-mark` class, which adds a small white plate in dark mode so the dark-navy Klein ISD mark stays readable), `/media/first-meeting-poster.jpg` (video poster).

Curriculum art: `/curriculum` now uses two real photos (`/photos/laptop-stacks.jpg` in the hero, `/photos/michelle-laughing.jpg` in the capstone) instead of the old hero and week illustrations. The only remaining inline SVG art is `SafetyIcon` (four safety-rule icons) and `MissionArt` (Week 7 mission icons) in `src/components/curriculum/CurriculumArt.jsx`, styled by `src/components/curriculum/curriculum-art.css` with token classes (`.ca-fill-accent` / `.ca-stroke-accent` via `var(--focus)`, soft `--border` lines, white gloss, and small fixed LED/resistor colors). `HeroBenchArt` and `WeekArt` were removed from `CurriculumArt.jsx`; the unused `.ca-glow` motion rule was later removed from `curriculum-art.css` in the cleanup pass, while `.ca-target` and `.ca-wave` stay for `SafetyIcon` and `MissionArt`. The signal-path dot and wire are CSS in `curriculum.css` (`.curriculum-wire`).

Album: `public/photos/README.md` shows every photo in `public/` (the 13 LinkedIn photos, bench photo, video poster, team photos, and logos) with descriptions, file paths, and direct link patterns. The story pass updated it to say photos show no visible captions, that the photos from the two November 14 LinkedIn posts are combined in the story post, and that `alvin-pickup-loading.jpg` is the story lead photo and `bench-joshua.jpg` is used in the Home help block. GitHub renders it when you open `public/photos/`. Vite copies it into `dist/photos/README.md` with the rest of `public/`.

Data in `src/data/photos.js`:

- `photos`: record map with `src` and `alt` only for 13 entries (keys: kleinWarehouse, kleinCar, kleinTrunk, alvinLoading, alvinTrunk, alvinHandTruck, laptopStacks, michelleLaptops, michelleLaughing, joshuaWorking, josephStacks, asleepOnLaptops, benchJoshua). There is no `caption` field. `kleinWarehouse.alt` is "The team outside the Klein ISD warehouse with the new Chromebooks." `benchJoshua.alt` is "Joshua testing laptops at the bench."
- `aboutGallery` and `joshuaCoffee` were removed in the design review pass (About has no gallery strip; the coffee-break file is only used by the Alvin ISD story post extras grid).
- `homeGallery` and `hardwareGallery` were removed earlier with the Home photo roll and the Hardware photo log. Numbers uses per-card photos from `inventoryCards` (Dell and Lenovo; the chargers card has no `photo`) and batch photos from `batches` in `inventory.js` (`photo` and `photoAlt`; `Numbers.jsx` no longer imports the `photos` map). `Home.jsx` no longer imports `photos` from `src/data/photos.js`; its photo paths, alt text, and captions are inline in `src/pages/Home.jsx`. `HomeHero.jsx` and `WhatWeDo.jsx` (which imported `photos.alvinLoading`, `photos.kleinCar`, `photos.joshuaWorking`, `photos.laptopStacks`, and `photos.benchJoshua`) are deleted. About imports `photos.kleinWarehouse`; `GetInvolved` imports `photos.alvinTrunk` and `photos.kleinTrunk`; `Volunteer` and `Workshop` import `photos.michelleLaughing` (Workshop also `photos.laptopStacks`).
- Post photos: Klein post has 3 (pickup-1, pickup-2, pickup-3) and its cover is pickup-1; the story post has 5 main photos (lead alvin-pickup-loading, then alvin-pickup-hand-truck, michelle-holding-laptops, laptop-stacks, joshua-working-laptop) and 5 extras in the small grid (alvin-pickup-trunk, joseph-with-stacks, joshua-coffee-break, michelle-laughing, asleep-on-laptops), now at most 3 columns on `lg` and 2 on mobile. Article and story photos use `Photo` (3:2, `rounded-xl`, no frame).

### 9.3 Photo rules

- Real photos only. No visible photo captions anywhere on the site or in posts. Alt text describes the frame for someone who cannot see it and stays on every image. Alt text lives in `src/data/photos.js` (`alt`), in `inventoryCards` (`photoAlt` for Numbers photos), in component `alt` props, or in the Markdown image line (post figures); frontmatter `imageAlt` is alt text for the cover. Never use alt text as a visible caption and do not add `figcaption` to photos. Home's `PhotoStack` prints use a `<figcaption class="pdd-mono ...">` caption strip; the quote attribution in `Testimonials.jsx` and the code header in `CodeBlock.jsx` are the only other `<figcaption>` elements. All other photos stay captionless.
- Treatment: plain photos, no frames. Every page photo outside Home goes through `Photo` (`w-full rounded-xl object-cover`, 12 px radius) with no mat, no border, no shadow, and no wrapper panel. This replaced the old `.photo-frame` system (12px border, surface padding, hairline, soft shadow) and the tilted gallery photos (`.tilt-l`/`.tilt-r`) in the design review pass. Article figures and story-post photos also use `Photo` with `rounded-xl` and no frame. On pages other than Home: no colored border, no offset shadow, no tilt. The December 28, 2026 Home redesign is the one page-level exception: its `PhotoStack` prints are tilted (`-3deg`, `2deg`, `-1deg`) with an 8px white frame (`p-2`), 2px `#0F172A` border, hard shadow `4px 4px 0 #0F172A`, and a `<figcaption>` styled by `.pdd-mono` inside `Home.jsx`; the old full-bleed Home hero is gone.
- Crops and aspect ratios: `Photo` fixes ratios: 3:2 for About header, Numbers batch columns, Get involved duet, Volunteer photo, Workshop hero and capstone, Newsletter featured cover and earlier thumbnails, story cover, section photos, and extras; 4:3 for the Numbers model row only; 4:5 for About team and contributor portraits; 16:9 for the About video. Home does not use `Photo`: its `PhotoStack` prints, batch switcher images, bench proof image, and latest-update cover set their own 3:2 crops and `width`/`height` attributes in `src/pages/Home.jsx`, with no `.photo-zoom` (the Home latest cover no longer zooms). Earlier-post Newsletter thumbnails show at all widths (no longer `h-24 w-36` from `sm` up). No new image files or crops were made in the December 25 or December 28 passes. The three crop files from the December 24 pass were deleted on December 26, 2026; all photo files are originals.
- Below-the-fold images use `loading="lazy"`. Home's first `PhotoStack` photo (`/photos/alvin-pickup-loading.jpg`) is `loading="eager"` with `fetchPriority="high"` and the Home-only preload in `index.html`; the other two `PhotoStack` prints, both `BatchSwitcher` images, the latest-update cover, and the bench photo are lazy (`decoding="async"`). `HomeHero.jsx` and its `heroPlaceholder` data URI are gone (December 28, 2026 cleanup). Other photos keep their existing loading attributes.
- About portraits: all six (three leads, two contributors, video poster style) render in the 4:5 `Photo` frame. The two contributors use the original files `/team/evelyn.jpg` and `/team/rico.webp`; the crop files `evelyn-headshot.jpg` and `rico-straight.jpg` were deleted on December 26, 2026.
- Current placements: Home `PhotoStack` = `alvin-pickup-loading.jpg` (first, eager), `laptop-stacks.jpg`, `klein-pickup-1.jpg`; Home `BatchSwitcher` = `laptop-stacks.jpg` (Alvin), `klein-pickup-2.jpg` (Klein); Home bench proof = `joshua-working-laptop.jpg`; Home latest cover = `klein-pickup-1.jpg`; About header = `klein-pickup-1.jpg`; Klein newsletter card = `klein-pickup-1.jpg`; story card = `alvin-pickup-loading.jpg`; About = team portraits + video poster; Workshop = `laptop-stacks.jpg` + `michelle-laughing.jpg`; Volunteer = `michelle-laughing.jpg`; Get involved = `alvin-pickup-trunk.jpg` + `klein-pickup-3.jpg`; Numbers = `laptop-stacks.jpg`, `klein-pickup-3.jpg`, `alvin-pickup-hand-truck.jpg`, `klein-pickup-2.jpg` (the chargers card has no photo). Check the full table in 9.2 before swapping.
- 800 px wide is fine for two-column grids and thumbnails but soft on wide 1440 px tiles. When the team supplies camera originals, replace files at the same paths (or add new paths and update `photos.js`) at about 1600 px wide, JPEG quality around 80, and keep the total photo payload reasonable (the 13 LinkedIn files total about 1 MB together). Home's `PhotoStack` photos are 800 px wide (`/photos/alvin-pickup-loading.jpg` is 800x533); if one changes, keep a 3:2 crop and replace the file at the same path (no `HomeHero.jsx` dimensions or `heroPlaceholder` remain; Home images use inline `width="800" height="533"`).
- Do not add stock photos, AI-generated images, or composites of the team.

**Photos still worth replacing.** Two Numbers cards use real photos and both contributor photos use originals; these are stand-ins or gaps:

1. The USB-C chargers card has no photo. Its crop (`/photos/chargers.jpg`) was deleted on December 26, 2026. A bright-light flat-lay of coiled Dell 65W + Lenovo 45W USB-C chargers on a clean desk can fill it with a new path plus `photo`/`photoAlt` in `inventoryCards` (the card renders without a photo when `photo` is absent).
2. The Dell card uses `/photos/laptop-stacks.jpg` and the Lenovo card uses `/news/klein-pickup-3.jpg`; dedicated clean-desk shots (open Dell Latitude 3130, stack of Lenovo 500e Gen 3s) can replace them the same way.
3. Evelyn's contributor photo is her original sunlit beach photo (`public/team/evelyn.jpg`), not a studio portrait like the other leads. A camera portrait can replace it at the same path, or update `photo` in `src/data/contributors.js` for a new file.

Keep new files under `public/photos/` or `public/team/` and update `photo`/`photoAlt` or the path in `src/data/contributors.js`; never add a visible caption.

### 9.4 First-meeting video

Added December 23, 2026 (commit `7b51fc1`). The team supplied `9V0A8854.mov` through Google Drive (`https://drive.google.com/file/d/1NunffyMtYcmhtpG21fZNIViVBLaCHhEI/view`). The raw file is not in the repo; the working copy was kept at `.freebuff/media/9V0A8854.mov`.

- Source: 12,571,866 bytes, 32.2 s, 1280x720 landscape, 29.97 fps, H.264 High (yuvj420p, bt709), AAC stereo 48 kHz, no rotation.
- Web file: `/media/first-meeting.mp4` (`public/media/first-meeting.mp4`, 9,174,510 bytes). H.264 High, yuv420p (tv, bt709), 1280x720, 30 fps, AAC 128k stereo 48 kHz, `+faststart`. Made with ffmpeg 7.0.2:

  ```bash
  ffmpeg -i .freebuff/media/9V0A8854.mov \
    -map 0:v:0 -map 0:a:0 \
    -vf "scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p" \
    -c:v libx264 -profile:v high -preset slow -crf 23 -pix_fmt yuv420p \
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 \
    -c:a aac -b:a 128k -ac 2 -ar 48000 -movflags +faststart -map_metadata -1 \
    public/media/first-meeting.mp4
  ```

- Poster: `/media/first-meeting-poster.jpg` (`public/media/first-meeting-poster.jpg`, 46 KB, 1280x720, same 16:9 aspect). Frame at 3.6 s, where Michelle is smiling at the camera; the 2 s frame is softer. Command: `ffmpeg -ss 00:00:03.6 -i public/media/first-meeting.mp4 -frames:v 1 -q:v 3 public/media/first-meeting-poster.jpg`. This poster is the custom thumbnail; no separate poster image was made.
- Embed (design review state): `src/pages/About.jsx`, in a wash band directly after the header intro and before `TeamGrid`. Two columns on `lg`: left is the copy (h2 "First meeting, 2026.", the line "Thirty-two seconds from our first meeting.", and a `.link-more` "Read the newsletter" -> `/newsletter`; no accent bar); right is a plain `figure.relative` holding the video at `aspect-video w-full rounded-xl` (no `.photo-frame`) and a centered play button overlay (`bg-brand-slate` with white text, hover `bg-brand-slate-hover`; dark `bg-brand-teal` with `#0E1A1F` text and `brand-cyan` hover, over a `bg-[#0E1A1F]/25` scrim, `shadow-lg`):

  ```jsx
  <figure className="relative">
    <video
      ref={videoRef}
      controls
      playsInline
      preload="metadata"
      poster="/media/first-meeting-poster.jpg"
      className="aspect-video w-full rounded-xl"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => setPlaying(false)}
    >
      <source src="/media/first-meeting.mp4" type="video/mp4" />
    </video>
    {!playing && (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-[#0E1A1F]/25">
        <button
          type="button"
          onClick={() => videoRef.current?.play()}
          aria-label="Play the first meeting video"
          className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-slate text-white shadow-lg ... hover:bg-brand-slate-hover dark:bg-brand-teal dark:text-[#0E1A1F] dark:hover:bg-brand-cyan"
        >
          <Play size={26} className="ml-1" aria-hidden="true" />
        </button>
      </div>
    )}
  </figure>
  ```

  The overlay wrapper is `pointer-events-none` so the native video controls stay usable while it shows; only the play button itself takes pointer events. `playing` comes from `useState(false)` and flips on `onPlay`/`onPause`/`onEnded`, so the button hides while the video plays and returns when paused or ended. No autoplay, no loop, no muted autoplaying background video. No figcaption: the section heading "First meeting, 2026." and the line "Thirty-two seconds from our first meeting." label the video (`ac21077`).
- Captions: none. The audio track is continuous music with a steady beat (no speech-like gaps in the spectrogram), so no one speaks on camera. Nobody in the build workspace listened to the audio; add a transcript or WebVTT captions if someone does speak.
- Checks: ffmpeg decode exits 0; `moov` comes before `mdat`; earlier check on `/about` at 1440 and 390 px in light and dark mode showed the poster, `readyState` 4, `videoWidth` 1280, and no horizontal overflow. The design review browser sweep confirmed the About video keeps `controls`, `playsInline`, `preload="metadata"`, poster `/media/first-meeting-poster.jpg`, the play-overlay button with `aria-label`, and no console errors; actual playback with sound was not exercised in this pass.
- Live deploy check (December 23, 2026, on the live deploy `eb43dda`, curl over HTTP): `/media/first-meeting.mp4` on `https://www.projectdigitaldivide.org` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg` and 46,496 bytes. The same check found `/photos/alvin-pickup-hand-truck.jpg` returns 200 with `content-type: image/jpeg` and 64,808 bytes, and the other page photos serve with image content types. The December 24 design review deploy (`8825789588`) is checked by curl for assets and route HTML only; playback in a browser was not re-run on the live domain.
