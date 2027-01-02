# Project Digital Divide - Website Handoff

Last updated: January 2, 2027 (after the accessibility follow-up, editorial scale-contrast pass on Home, unified `/work` batch showcase, `/review` focus/contrast fixes, and `HCB.` footer kerning fix).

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
| Fonts | `Plus Jakarta Sans` (700, 800, `-0.025em` tracking) for display headings, `Inter` (400–700) for body/UI, `JetBrains Mono` (400–600) for dates, code, and inline calculator/status labels |
| Palette | Light: crisp white `#FFFFFF`, soft hummingbird petrol tint `#EEF4F6`, cool stone `#F6F7F8`, `1px` `#E4E7EC` hairlines, `#18181B` Ink (`#52525B` muted), `#1E4959` Deep Petrol Slate accent, and `#2A7286` mid-teal for action links and highlights. Dark: `#0D1117` / `#131922` / `#111C24` (tint) / `#1A222E` with `rgba(255, 255, 255, 0.12)` borders, `#7AB8CA` accent, and `#F4F4F5` text. Dark `#18181B` reserved for Footer (and dark mode). |
| Routes (7 pages + article + 404) | `/` (Home), `/work` (Operational Numbers + Bench OS Inspector + Workshop Summary), `/workshop-guide` (Printable 8-week Arduino Workshop Guide), `/updates` & `/updates/[slug]` (5 Markdown posts), `/about` (Team + baby-photo toggle, video, districts, quote), `/action` (Request / Donate / Volunteer tabbed hub), `/privacy` (Plain-language privacy note), plus real HTTP `404` (`not-found.tsx`). |
| Permanent redirects (`308`) | `/numbers` -> `/work`, `/workshop` -> `/work#workshop`, `/curriculum` -> `/work#workshop`, `/newsletter` -> `/updates`, `/newsletter/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/updates/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/newsletter/:slug` -> `/updates/:slug`, `/get-involved` -> `/action`, `/donate` -> `/action#donate`, `/volunteer` -> `/action#volunteer`, `/request` -> `/action#request`. `/hardware` intentionally returns `404`. |
| API & Forms | `src/app/api/submit/route.ts` (`POST /api/submit` via Resend; supports `form: 'contact'` and `form: 'volunteer'`, plus `_gotcha` honeypot returning `200 {"ok":true}`). |
| SEO & Crawling | Next.js Metadata API in `src/app/layout.tsx` and page exports; dynamic `src/app/sitemap.ts` (12 canonical URLs: 7 static + 5 posts) and `src/app/robots.ts`; `NGO` JSON-LD (no `501(c)(3)` claim); `1200x630` `/og-image.jpg`. |
| Verification | `npm run typecheck` and `npm run build` pass (18/18 static routes); Playwright live audit across `1440`, `1280`, `768`, `640`, `375`, and `320 px` (light & dark) passes with zero console/page/network errors, zero overflow, zero `< 14 px` text (incl. `14 px` workshop code text), zero skipped heading levels, `>= 44 px` tap targets (incl. `136 × 44 px` focused skip link), mobile menu close on same-page link and logo taps, WCAG AA contrast on Home (incl. zero-value calculator outputs), `8.01–12.29:1` focus ring contrast on petrol/inset/footer controls, and calculator edge cases + keyboard tab flow verified. |

## One-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. In December 2026 and January 2027, the site was rebuilt on **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion** across seven focused pages (`/`, `/work`, `/workshop-guide`, `/updates`, `/about`, `/action`, `/privacy`) with permanent `308` redirects from all legacy routes. Visually, every page uses `Plus Jakarta Sans` display headings, `Inter` body copy, `JetBrains Mono` for dates and code, crisp white (`#FFFFFF`) surfaces, soft hummingbird petrol tint (`#EEF4F6`) bands, `#18181B` charcoal ink, `#1E4959` Deep Petrol Slate accent, and `#2A7286` mid-teal for action links and highlights, with `1px` hairlines (`#E4E7EC`), consistent `rounded-xl` photo/card corners, zero offset shadows, critically damped springs (`SPRING_TACTILE`), `3px` focus rings (scoped with `--focus` overrides on dark petrol and footer bands), and `44px` minimum tap targets. Home uses pure editorial scale contrast with zero repeated photos: a 3-line hero (`alvin-pickup-loading.jpg` + `Request a laptop` + `Donate parts`), a full-width `200 / 2 / $0` proof strip (with the single `"First batch prepping now. 0 placed with students yet."` status line), centered `"Why this matters"` prose, a quiet centered Heather Brown quote band, a 4-step horizontal `BenchPipeline` strip with a `joseph-with-stacks.jpg` / `bench-joshua.jpg` diptych, a 3-column planned-routes row, the tightened `#1E4959` **HCB Parts Calculator** (hosting `DistrictDrawer`, public HCB receipts link, clamped input, and high-contrast zero-value outputs), and a compact horizontal Latest update strip (`winter-break-build-session.md`, `christmas-tree-team-front.jpg`). `/work` merges the district inventory and pickup details into one unified `"What we collected"` showcase. All media uses compressed responsive WebP variants in `public/optimized/` while preserving full-res originals in `public/`. All facts, totals (`200` laptops, `200` chargers, `2` districts, `0` placed with students yet), HCB fiscal sponsorship, and the `/about` `"Show baby photos"` toggle remain intact.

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
