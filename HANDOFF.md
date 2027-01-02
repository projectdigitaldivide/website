# Project Digital Divide - Website Handoff

Last updated: January 2, 2027 (after the `/design` + `/review` final polish pass: de-jargoned bench notes, interactive 4-stage `BenchPipeline`, 3-line masthead hero with matched-daylight SUV trunk diptych, 1+2 planned-routes layout, `/work` photo swap and clean `BenchInspector`, dead-code cleanup, and single-`<h1>` fix on `/workshop-guide`).

- Repo: https://github.com/projectdigitaldivide/website (owner: `projectdigitaldivide` organization, public)
- Live site: https://www.projectdigitaldivide.org (canonical host). https://projectdigitaldivide.org redirects (HTTP 308) to `www`.
- Hosting: Vercel (production branch `main`, Next.js 15 App Router detected automatically).
- Team: Michelle Truong, Joseph Hu, Joshua de Leon — Pearland, Texas
- Contact: projectdigitaldivide.org@gmail.com

This is the master handoff for the website. Read it before changing anything. It records the current stack, routes, redirects, design system, interactive components, data files, SEO/API setup, media inventory, verification results, and open items.

## Chapters

1. [Project facts, stack, routes, and pages](docs/handoff/01-project-and-pages.md)
2. [Design direction and design system](docs/handoff/02-design-and-system.md)
3. [Editing content and data, and SEO](docs/handoff/03-data-and-seo.md)
4. [Photos, media, and the first-meeting video](docs/handoff/04-photos-and-video.md)
5. [Work history, checks, open items, conventions, file map](docs/handoff/05-history-checks-open-items.md)
6. [Hack Club research: brand, design system, styling, and interactivity](docs/handoff/06-hack-club-research.md) (background reference only)
7. [Photo list and site hierarchy](docs/handoff/07-photo-list-and-site-hierarchy.md)

## January 2, 2027 state at a glance

| Item | Value |
| --- | --- |
| Default branch | `main` (push directly to `main`; Vercel deploys automatically) |
| Framework | Next.js 15 (`15.5.31` App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 (`@tailwindcss/postcss`) + Framer Motion |
| Fonts | `Bricolage Grotesque` (variable, `-0.025em` tracking) for display headings and numbers, `DM Sans` (variable) for body/UI; system monospace (`ui-monospace`) restricted strictly to Arduino code blocks (`WorkshopExplorer`) and `<code>pdd:theme</code>` (`/privacy`) |
| Palette | Sampled from `PDD2048light.jpg` and `PDD2048dark.jpeg` with lifted saturation. Light: `#FCFDFD` canvas, `#E4F6F2` seafoam mist tint, `#F1F6F8` wash, `#FFFFFF` surface, `1px` `#D4E2E7` hairlines, `#12232E` heading (`#334B59` ink, `#4E6877` muted), `#1D5B79` maritime slate accent, `#2EBFA9` seafoam (`#0F7A6D` WCAG AA text), `#152834` dark bands (`PartsCalculator` + `Footer`). Dark: `#111E26` canvas, `#172833` wash, `#143035` tint, `#1D323F` surface, `rgba(208, 236, 242, 0.14)` borders, `#3CCBB6` seafoam accent (`#56DEC9` text), `#F0F7FA` heading, `#0C161D` dark bands. |
| Routes (7 pages + article + 404) | `/` (Home), `/work` (Operational summary + Unified district showcase + Bench OS Inspector + Workshop Summary), `/workshop-guide` (Printable 4-week/6-week Arduino Workshop Guide, 5 or 7 color PDF pages), `/updates` & `/updates/[slug]` (5 Markdown posts), `/about` (Team + baby-photo toggle, outreach & volunteers, districts, quote; no video), `/action` (`Get involved`: Donate -> Volunteer -> Request a laptop scrollable hub), `/privacy` (Plain-language privacy note), plus real HTTP `404` (`not-found.tsx`). |
| Permanent redirects (`308`) | `/numbers` -> `/work`, `/workshop` -> `/work#workshop`, `/curriculum` -> `/work#workshop`, `/newsletter` -> `/updates`, `/newsletter/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/updates/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/newsletter/:slug` -> `/updates/:slug`, `/get-involved` -> `/action`, `/donate` -> `/action#donate`, `/volunteer` -> `/action#volunteer`, `/request` -> `/action#request`. `/hardware` intentionally returns `404`. |
| API & Forms | `src/app/api/submit/route.ts` (`POST /api/submit` via Resend; supports `form: 'contact'` and `form: 'volunteer'`, plus `_gotcha` honeypot returning `200 {"ok":true}`). |
| SEO & Crawling | Next.js Metadata API in `src/app/layout.tsx` and page exports; dynamic `src/app/sitemap.ts` (12 canonical URLs: 7 static + 5 posts) and `src/app/robots.ts`; `NGO` JSON-LD (no `501(c)(3)` claim); `1200x630` `/og-image.jpg`. |
| Verification | `npm run typecheck` and `npm run build` pass (18/18 static routes); headless Chrome CDP audit across all 8 routes (`/`, `/work`, `/updates`, `/updates/winter-break-build-session`, `/about`, `/action`, `/workshop-guide`, `/privacy`) at `375 px` and `1440 px` (light & dark) passes with zero console/network errors, zero broken images, zero horizontal overflow, strictly one `<h1>` per page, zero `< 44 px` visible tap targets, WCAG AA/AAA contrast (`4.66–15.78:1`), and real PDF exports verified at 5 pages (4-week core) and 7 pages (6-week full) with margins off. |

## One-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. In December 2026 and January 2027, the site was rebuilt on **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion** across seven focused pages (`/`, `/work`, `/workshop-guide`, `/updates`, `/about`, `/action`, `/privacy`) with permanent `308` redirects from all legacy routes. Visually, every page uses variable `Bricolage Grotesque` display headings and `DM Sans` body/UI copy (reserving `ui-monospace` strictly for Arduino code blocks and `<code>pdd:theme</code>`), `#FCFDFD` surfaces, `#E4F6F2` seafoam mist bands, `#12232E` ink, `#1D5B79` maritime slate buttons, `#2EBFA9` seafoam accents (`#0F7A6D` WCAG AA text), `#152834` dark bands (`PartsCalculator` and `Footer`), transparent origami hummingbird cutouts (`brand-mark-light.webp` / `brand-mark-dark.webp`), `rounded-2xl` photo/card corners, `3px` focus rings, and `44px` minimum tap targets. Navigation uses a calm 4-link translucent bar (`Our work`, `Updates`, `About`, `Get involved`) without a duplicate header CTA button, and stat grids, divider-line clutter, and trailing redirect buttons were removed across pages. Home keeps 7 distinct sections with zero repeated photos (`alvin-pickup-loading.jpg`, `klein-pickup-3.jpg`, `alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `joshua-couch-laptops.jpg`, `bench-joshua.jpg`, `christmas-tree-team-front.jpg`): a 3-line masthead hero over a matched-daylight SUV trunk diptych with a single `Request a laptop` CTA, `"Why this matters"` with the real donation counts (`200` laptops/chargers, `0` placed), an interactive 4-stage `BenchPipeline` photo walkthrough, a pure centered Heather Brown quote on seafoam mist, an asymmetric 1+2 planned-routes layout, the `#152834` **HCB Parts Calculator** (with `DistrictDrawer` and inline HCB receipts link), and an open Latest update teaser. `/action` (`Get involved`) flows cleanly in one scrollable page (`#donate` -> `#volunteer` -> `#request` with a single unified `ContactForm`), `/work` features plainspoken `BenchInspector` notes beside `michelle-holding-laptops.jpg` and `klein-pickup-3.jpg`, and `/workshop-guide` offers a 4-week core (5-page color PDF) and 6-week full (7-page color PDF) track that prints cleanly even with margins turned off. All media uses compressed responsive WebP variants in `public/optimized/` while preserving full-res originals in `public/`. All facts, totals (`200` laptops, `200` chargers, `2` districts, `0` placed with students yet), HCB fiscal sponsorship, and the `/about` `"Show baby photos"` toggle remain intact.

## Project facts (use only real facts)

- **Who:** Student-run laptop program in Pearland, Texas, serving Greater Houston. Active leads: Michelle Truong (Narrative & Workshops), Joseph Hu (Operations & Web), Joshua de Leon (Hardware & Systems). Inactive leads kept in `src/data/team.ts` with `active: false`: Sahil Mohammed, Kaleb Wu. Wider circle: Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty (`[]`); About shows "Be our first sponsor".
- **What:** Students collect retired laptops from school districts, clean and test them on the bench, and prepare them for students at no cost to families. **0 laptops have been placed with students yet.** Three placement routes are planned: Build It, Keep It workshops, Counselor referrals, and 2-Week Lending (none has started yet).
- **Collected hardware:** Alvin ISD — 100 Dell Latitude 3130 laptops (Intel Pentium Silver, 4 GB RAM, 128 GB SSD) and 100 Dell 65W USB-C chargers (2026). Klein ISD — 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers (December 2026).
- **Totals:** 400 items from 2 districts (`200` laptops, `200` chargers). `pilotStatus.devicesDeployed = 0`. Inventory last updated December 23, 2026.
- **Value (low-end estimates, not appraisals):** `$9,500` used resale value (`$4,000` Dell + `$4,500` Lenovo + `$1,000` chargers) and `$27,000` retail replacement value (`$14,000` + `$10,000` + `$3,000`).
- **Bench notes:** Verified OSes in testing on the Dell Latitude 3130: `Lubuntu`, `Linux Mint Xfce`, `ChromeOS Flex`, `Raspberry Pi Desktop` (plus `"Windows 11 for comparison"` in the Alvin ISD story post; never `"mini Windows 11"`). Checks: cold boot time, memory with eight open browser tabs, Wi-Fi, trackpad, audio. "About one in five machines needs a minor part swapped. The rest need software."
- **Fiscal sponsor:** HCB (https://hackclub.com/hcb), giving link `https://hcb.hackclub.com/donations/start/project-digital-divide` (supports `?amount=<cents>`), public transparency ledger `https://hcb.hackclub.com/project-digital-divide`. The project is **not** itself a 501(c)(3); JSON-LD omits `nonprofitStatus`. Keep copy as `"HCB"`, never `"Hack Club Bank"`.
- **Socials & Contact:** Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; Amazon wishlist in `src/data/site.ts`; email `projectdigitaldivide.org@gmail.com`.
- **Never invent** numbers, quotes, specs, events, photos, impact claims, or partner names.
