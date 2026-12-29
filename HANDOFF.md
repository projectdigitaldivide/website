# Project Digital Divide - Website Handoff

Last updated: December 29, 2026 (after the clean visual de-AI pass replacing cream paper, `2px` borders, and hard offset shadows with pure white `#FFFFFF`, cool gray `#F4F6F8`, and quiet `1px` borders).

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

## December 29, 2026 state at a glance

| Item | Value |
| --- | --- |
| Default branch | `main` (push directly to `main`; Vercel deploys automatically) |
| Framework | Next.js 15 (`15.5.31` App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 (`@tailwindcss/postcss`) + Framer Motion |
| Fonts | `Plus Jakarta Sans` (700, 800, `-0.03em` tracking) for display headings, `Inter` (400–700) for body/UI, `JetBrains Mono` (400–600) for hardware specs, packing slips, and code |
| Palette | Light: pure white `#FFFFFF` / cool light gray `#F4F6F8` with `1px` `#E2E8F0` borders, `#0F172A` Ink, `#46C0A9` Vibrant Teal, `#0D9488` Deep Teal, `#A3E8DE` Pale Cyan; Dark: `#0B1220` / `#0F172A` / `#152033` with `rgba(255, 255, 255, 0.14)` borders and `#F8FAFC` text. Zero orange anywhere; dark `#0F172A` ink on teal surfaces. |
| Routes (5 pages + article + 404) | `/` (Home), `/work` (Hardware & Numbers + Arduino Workshop), `/updates` & `/updates/[slug]` (4 Markdown posts), `/about` (Team, video, districts, quote), `/action` (Request / Donate / Volunteer tabbed hub), plus real HTTP `404` (`not-found.tsx`). |
| Permanent redirects (`308`) | `/numbers` -> `/work`, `/workshop` -> `/work#workshop`, `/curriculum` -> `/work#workshop`, `/newsletter` -> `/updates`, `/newsletter/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/updates/alvin-isd-100-laptops` -> `/updates/introducing-project-digital-divide`, `/newsletter/:slug` -> `/updates/:slug`, `/get-involved` -> `/action`, `/donate` -> `/action#donate`, `/volunteer` -> `/action#volunteer`, `/request` -> `/action#request`. `/hardware` intentionally returns `404`. |
| API & Forms | `src/app/api/submit/route.ts` (`POST /api/submit` via Resend; supports `form: 'contact'` and `form: 'volunteer'`, plus `_gotcha` honeypot returning `200 {"ok":true}`). |
| SEO & Crawling | Next.js Metadata API in `src/app/layout.tsx` and page exports; dynamic `src/app/sitemap.ts` (9 canonical URLs: 5 static + 4 posts) and `src/app/robots.ts`; `NGO` JSON-LD (no `501(c)(3)` claim). |
| Verification | `npm run typecheck` and `npm run build` pass (15/15 static routes); all referenced `public/` media paths exist; all `200` routes, `308` redirects, `404`s, `/api/submit` honeypot, and rendered Home HTML verified via `curl` against `next start`. Automated browser visual check pending (Chrome remote debugging not active in local environment). |

## One-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. In December 2026, the site was rebuilt from scratch from React + Vite SPA to **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**, consolidating into five focused pages (`/`, `/work`, `/updates`, `/about`, `/action`) with permanent `308` redirects from all legacy routes. Visually, the site pairs `Plus Jakarta Sans` extrabold display headings, `Inter` body copy, and `JetBrains Mono` specs/packing slips with pure white (`#FFFFFF`) and cool light gray (`#F4F6F8`) surfaces, `#0F172A` Dark Ink, Vibrant Teal (`#46C0A9`), quiet `1px` borders (`#E2E8F0` on light, `border-white/15` on dark), zero offset shadows, zero-overshoot springs (`SPRING_TACTILE`), `3px` focus rings, and `44px` minimum tap targets. Home opens with a slim `#FFFFFF` utility header and a Dark Ink cover (`alvin-pickup-loading.jpg` in a clean `1px` frame, one flat teal `Request a laptop` button plus text-and-arrow links), pairs `joseph-with-stacks.jpg` with oversized raw typographic stats (`200`, `2`, `$0`) separated by vertical hairlines above a 2-row monospace packing slip, flows into an interactive 4-step `BenchPipeline` (`bench-joshua.jpg`) and a 3-route placement spread on `#F4F6F8` (`Build It, Keep It Workshops` feature with `michelle-holding-laptops.jpg`, plus `Counselor Referrals` and `2-Week Lending`), includes a Bright Teal interactive **HCB Parts Calculator** (`"Your donation (USD)"`, 2×2 preset grid, `?amount=[cents]`), and closes with a left-aligned latest update card (`klein-pickup-1.jpg`). All facts, totals (`200` laptops, `200` chargers, `2` districts, `0` placed with students yet), HCB fiscal sponsorship, and real media assets remain 100% preserved.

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
