# Chapter 1 - Project facts, stack, routes, and pages

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Stack, commands, and deployment

- **Framework:** Next.js 15 (`15.5.31`, App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion (`12.x`), `lucide-react`, `react-markdown` + `remark-gfm`.
- **Commands:**
  ```bash
  npm install
  npm run dev         # Next.js dev server on http://localhost:3000
  npm run typecheck   # tsc --noEmit
  npm run build       # Production Next.js build (.next/)
  npm run start       # Serve production build locally
  ```
- **Environment variables (`.env.local` / Vercel Project Settings):**
  - `RESEND_API_KEY` (required for sending emails through `POST /api/submit`)
  - `TO_EMAIL` (optional, defaults to `josephbhu2010@gmail.com`)
  - `FROM_EMAIL` (optional, defaults to `Project Digital Divide <onboarding@resend.dev>`)
- **Deployment:** Vercel connects to `projectdigitaldivide/website` (`main` branch), detects Next.js automatically, builds static + SSG + API routes, and serves `https://www.projectdigitaldivide.org`.

## 2. Routes and permanent redirects

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home: 3-line `#FFFFFF` hero (`alvin-pickup-loading.jpg`, `Request a laptop` + `Donate parts`), full-width `200 / 2 / $0` proof strip (`#EEF4F6`) with single `"0 placed with students yet"` status line, centered `"Why this matters"` prose, quiet centered Heather Brown quote band, 4-step horizontal `BenchPipeline` strip + `joseph-with-stacks.jpg` / `bench-joshua.jpg` diptych, 3-column planned-routes row, `#1E4959` `PartsCalculator` (hosting `DistrictDrawer`, clamped input, `?amount=[cents]`, public HCB receipts link), and compact horizontal Latest update strip (`christmas-tree-team-front.jpg`). |
| `/work` | `src/app/work/page.tsx` | Operational numbers (`200` laptops, `200` chargers, `2` districts, `~1 in 5` minor parts, `0` placed), unified `"What we collected"` showcase pairing district logos, pickup dates, hardware specs, and chargers (plus valuation footnote and Klein ISD story link), open `BenchInspector`, and `#workshop` summary (`joshua-working-laptop.jpg`) linking to `/workshop-guide`. |
| `/workshop-guide` | `src/app/workshop-guide/page.tsx` | Dedicated print-ready 8-week Arduino workshop guide (`WorkshopExplorer` with safety rules, copyable code, Demo Day, and `Print / Save as PDF` button). |
| `/updates` | `src/app/updates/page.tsx` | Featured newest post + hairline-divided horizontal post list. |
| `/updates/[slug]` | `src/app/updates/[slug]/page.tsx` | SSG article page (`react-markdown` + 2-column trailing photo grid; `notFound()` for unknown slugs). |
| `/about` | `src/app/about/page.tsx` | Story intro + warehouse photo, 32-second first-meeting video (`VideoFeature`, `preload="none"`), 3 active leads (`TeamGrid` with `"Show baby photos"` toggle), Outreach & volunteers, Districts & sponsors, Heather Brown quote. |
| `/action` | `src/app/action/page.tsx` | Hash-synced 3-tab hub (`ActionHub`: `#request`, `#donate`, `#volunteer`) with underline tabs, keyboard roving-tab support, field-level form validation, and privacy notes. |
| `/privacy` | `src/app/privacy/page.tsx` | Plain-language privacy summary for contact and volunteer form submissions. |
| `404` | `src/app/not-found.tsx` | Real HTTP 404 page with `noindex` and links to Home, Our Work, and Take Action. |

### Legacy `308` redirects (`next.config.ts`)
- `/numbers` -> `/work`
- `/workshop` -> `/work#workshop`
- `/curriculum` -> `/work#workshop`
- `/newsletter` -> `/updates`
- `/newsletter/:slug` -> `/updates/:slug`
- `/get-involved` -> `/action`
- `/donate` -> `/action#donate`
- `/volunteer` -> `/action#volunteer`
- `/request` -> `/action#request`
- `/hardware` intentionally has **no redirect** and returns `404`.
