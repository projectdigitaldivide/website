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
| `/` | `src/app/page.tsx` | Home: 3-line masthead hero + matched-daylight SUV trunk diptych (`alvin-pickup-loading.jpg`, `klein-pickup-3.jpg`, single `Request a laptop` CTA), `"Why this matters"` with real counts (`200` laptops/chargers, `0` placed), interactive 4-stage `BenchPipeline` photo walkthrough, pure centered Heather Brown quote on seafoam mist, asymmetric 1+2 planned-routes layout, `#152834` `PartsCalculator` (with `DistrictDrawer`, clamped input, `?amount=[cents]`, inline HCB receipts link), and open Latest update teaser (`christmas-tree-team-front.jpg`). |
| `/work` | `src/app/work/page.tsx` | Plainspoken operational summary (`200` laptops, `200` chargers, `~1 in 5` minor parts, `0` placed), unified `"What we collected"` showcase (`michelle-holding-laptops.jpg`, `klein-pickup-3.jpg`) pairing district logos, pickup dates, hardware specs, and chargers (plus valuation footnote), clean `BenchInspector` with plainspoken OS notes and `bg-wash` checklist panel, and `#workshop` summary (`joshua-working-laptop.jpg`) with single `Open printable workshop guide` CTA -> `/workshop-guide`. |
| `/workshop-guide` | `src/app/workshop-guide/page.tsx` | Dedicated print-ready 4-week core (5 pages) / 6-week full (7 pages) Arduino workshop guide (`WorkshopExplorer` with track switcher, safety rules, copyable code, Demo Day, and color margin-safe `Print / Save as PDF`). |
| `/updates` | `src/app/updates/page.tsx` | Featured newest post + hairline-divided horizontal post list (linked titles with hover underline, no trailing `"Read"` labels). |
| `/updates/[slug]` | `src/app/updates/[slug]/page.tsx` | SSG article page (`react-markdown` + 2-column trailing photo grid; `notFound()` for unknown slugs). |
| `/about` | `src/app/about/page.tsx` | Story intro + warehouse photo (`klein-pickup-1.jpg`), 3 active leads (`TeamGrid` with `"Show baby photos"` toggle), Outreach & volunteers, Districts & sponsors (with inline sponsor email link), Heather Brown quote. Video section removed. |
| `/action` | `src/app/action/page.tsx` | `Get involved`: single scrollable hub (`ActionHub`: `#donate` -> `#volunteer` -> `#request` / `#contact-note` at the end) with one unified `ContactForm`, field-level form validation, and privacy notes. |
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
