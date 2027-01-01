# Project Digital Divide - Website Handoff

Last updated: January 1, 2027 (added 5 new album photos to `public/photos/`; the site itself is unchanged since the December 30, 2026 `#1E4959` Deep Petrol Slate + `#FFFFFF` / `#F6F7F8` overhaul, Home human-story rewrite, `/work` streamlining, and dedicated `/workshop-guide` route — all pushed to `main`).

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

## December 30, 2026 state at a glance

| Item | Value |
| --- | --- |
| Default branch | `main` (push directly to `main`; Vercel deploys automatically) |
| Framework | Next.js 15 (`15.5.31` App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 (`@tailwindcss/postcss`) + Framer Motion |
| Fonts | `Plus Jakarta Sans` (700, 800, `-0.025em` tracking) for display headings, `Inter` (400–700) for body/UI, `JetBrains Mono` (400–600) for dates, code, and inline calculator/status labels |
| Palette | Light: crisp white `#FFFFFF` / cool stone `#F6F7F8` with `1px` `#E4E7EC` hairlines, `#18181B` Ink (`#52525B` muted), and `#1E4959` Deep Petrol Slate accent (hover `#153642`, tint `#EEF4F6`). Dark: `#0D1117` / `#131922` / `#1A222E` with `rgba(255, 255, 255, 0.12)` borders, `#7AB8CA` accent, and `#F4F4F5` text. Dark `#18181B` reserved for Footer (and dark mode). |
| Routes (6 pages + article + 404) | `/` (Home), `/work` (Operational Numbers + Bench OS Inspector + Workshop Summary), `/workshop-guide` (Printable 8-week Arduino Workshop Guide), `/updates` & `/updates/[slug]` (4 Markdown posts), `/about` (Team, video, districts, quote), `/action` (Request / Donate / Volunteer tabbed hub), plus real HTTP `404` (`not-found.tsx`). |
| Permanent redirects (`308`) | `/numbers` -> `/work`, `/workshop` -> `/work#workshop`, `/curriculum` -> `/work#workshop`, `/newsletter` -> `/updates`, `/newsletter/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/updates/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/newsletter/:slug` -> `/updates/:slug`, `/get-involved` -> `/action`, `/donate` -> `/action#donate`, `/volunteer` -> `/action#volunteer`, `/request` -> `/action#request`. `/hardware` intentionally returns `404`. |
| API & Forms | `src/app/api/submit/route.ts` (`POST /api/submit` via Resend; supports `form: 'contact'` and `form: 'volunteer'`, plus `_gotcha` honeypot returning `200 {"ok":true}`). |
| SEO & Crawling | Next.js Metadata API in `src/app/layout.tsx` and page exports; dynamic `src/app/sitemap.ts` (10 canonical URLs: 6 static + 4 posts) and `src/app/robots.ts`; `NGO` JSON-LD (no `501(c)(3)` claim). |
| Verification | `npm run typecheck` and `npm run build` pass (16/16 static routes); copy/token audit clean; all `200` routes, `308` redirects, `404`s, `/api/submit` honeypot, and rendered HTML verified via `curl` against `next start`. Automated browser visual check pending (Chrome remote debugging not active in local environment). |

## One-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. In December 2026, the site was rebuilt from scratch from React + Vite SPA to **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**, consolidating into focused pages (`/`, `/work`, `/workshop-guide`, `/updates`, `/about`, `/action`) with permanent `308` redirects from all legacy routes. Visually, every page shares one unified system: `Plus Jakarta Sans` display headings, `Inter` body copy, `JetBrains Mono` for dates and code, crisp white (`#FFFFFF`) and cool stone (`#F6F7F8`) surfaces, `#18181B` charcoal ink, `#1E4959` Deep Petrol Slate accent (pulled from `PDD2048light.jpg`), quiet `1px` hairlines (`#E4E7EC`), zero offset shadows, zero-overshoot springs (`SPRING_TACTILE`), `3px` focus rings, and `44px` minimum tap targets. Home opens on `#FFFFFF` (`alvin-pickup-loading.jpg` + one `#1E4959` `Request a laptop` CTA + text links), continues into a plainspoken `"Why this matters"` story block, pairs `joseph-with-stacks.jpg` with unboxed `"Where things stand"` figures (`200`, `2`, `$0`), flows into an interactive 4-step `BenchPipeline` (`bench-joshua.jpg`) and 3 planned placement routes, features a `#1E4959` **HCB Parts Calculator** (`"Your donation (USD)"`, 2×2 preset grid, `?amount=[cents]`), and closes with a single latest update card (`klein-pickup-1.jpg`). All facts, totals (`200` laptops, `200` chargers, `2` districts, `0` placed with students yet), HCB fiscal sponsorship, and real media assets remain 100% preserved.

## Project facts (use only real facts)

- **Who:** Student-run laptop program in Pearland, Texas, serving Greater Houston. Active leads: Michelle Truong (Narrative & Workshops), Joseph Hu (Operations & Web), Joshua de Leon (Hardware & Systems). Inactive leads kept in `src/data/team.ts` with `active: false`: Sahil Mohammed, Kaleb Wu. Wider circle: Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty (`[]`); About shows "Be our first sponsor".
- **What:** Students collect retired laptops from school districts, clean and test them on the bench, and prepare them for students at no cost to families. **0 laptops have been placed with students yet.** Three placement routes are planned: Build It, Keep It workshops, Counselor referrals, and 2-Week Lending (none has started yet).
- **Collected hardware:** Alvin ISD — 100 Dell Latitude 3130 laptops (Intel Pentium Silver, 4 GB RAM, 128 GB SSD) and 100 Dell 65W USB-C chargers (2026). Klein ISD — 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers (December 2026).
- **Totals:** 400 items from 2 districts (`200` laptops, `200` chargers). `pilotStatus.devicesDeployed = 0`. Inventory last updated December 23, 2026.
- **Value (low-end estimates, not appraisals):** `$9,500` used resale value (`$4,000` Dell + `$4,500` Lenovo + `$1,000` chargers) and `$27,000` retail replacement value (`$14,000` + `$10,000` + `$3,000`).
- **Bench notes:** Verified OSes in testing on the Dell Latitude 3130: `Lubuntu`, `Linux Mint Xfce`, `ChromeOS Flex`, `Raspberry Pi Desktop` (plus `"Windows 11 for comparison"` in the Alvin ISD story post; never `"mini Windows 11"`). Checks: cold boot time, memory with eight open browser tabs, Wi-Fi, trackpad, audio. "About one in five machines needs a minor part swapped. The rest need software."
- **Fiscal sponsor:** HCB (https://hackclub.com/hcb), giving link `https://hcb.hackclub.com/donations/start/project-digital-divide` (supports `?amount=<cents>`). The project is **not** itself a 501(c)(3); JSON-LD omits `nonprofitStatus`. Keep copy as `"HCB"`, never `"Hack Club Bank"`.
- **Socials & Contact:** Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; Amazon wishlist in `src/data/site.ts`; email `projectdigitaldivide.org@gmail.com`.
- **Never invent** numbers, quotes, specs, events, photos, impact claims, or partner names.
