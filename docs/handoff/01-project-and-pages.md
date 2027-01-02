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
| `/` | `src/app/page.tsx` | Home: asymmetric hero (`alvin-pickup-loading.jpg`, single `Request a laptop` CTA), `200 / 2 / $0` proof strip with seafoam ticks, `"Why this matters"` photo + story split (`michelle-holding-laptops.jpg`), offset Heather Brown quote, 2-column `BenchPipeline` (`joseph-with-stacks.jpg` + `bench-joshua.jpg`), 3-row planned-routes ledger, `#1D262D` `PartsCalculator` (with `DistrictDrawer`, clamped input, `?amount=[cents]`, inline HCB receipts link), and bordered Latest update card (`christmas-tree-team-front.jpg`). |
| `/work` | `src/app/work/page.tsx` | Operational numbers (`200` laptops, `200` chargers, `2` districts, `~1 in 5` minor parts, `0` placed), unified `"What we collected"` showcase pairing district logos, pickup dates, hardware specs, and chargers (plus valuation footnote), open `BenchInspector`, and `#workshop` summary (`joshua-working-laptop.jpg`) with single `Open printable workshop guide` CTA -> `/workshop-guide`. |
| `/workshop-guide` | `src/app/workshop-guide/page.tsx` | Dedicated print-ready 8-week Arduino workshop guide (`WorkshopExplorer` with safety rules, copyable code, Demo Day, and `Print / Save as PDF` button). |
| `/updates` | `src/app/updates/page.tsx` | Featured newest post + hairline-divided horizontal post list (linked titles with hover underline, no trailing `"Read"` labels). |
| `/updates/[slug]` | `src/app/updates/[slug]/page.tsx` | SSG article page (`react-markdown` + 2-column trailing photo grid; `notFound()` for unknown slugs). |
| `/about` | `src/app/about/page.tsx` | Story intro + warehouse photo (`klein-pickup-1.jpg`), 3 active leads (`TeamGrid` with `"Show baby photos"` toggle), Outreach & volunteers, Districts & sponsors (with inline sponsor email link), Heather Brown quote. Video section removed. |
| `/action` | `src/app/action/page.tsx` | `Get involved`: hash-synced 3-tab hub (`ActionHub`: `#request`, `#donate`, `#volunteer`) with `panel-*` IDs so hash navigation lands at `scrollY: 0`, underline tabs, keyboard roving-tab support, field-level form validation, and privacy notes. |
| `/privacy` | `src/app/privacy/page.tsx` | Plain-language privacy summary for contact and volunteer form submissions. |
| `404` | `src/app/not-found.tsx` | Real HTTP 404 page with `noindex` and links to Home and Our work. |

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
