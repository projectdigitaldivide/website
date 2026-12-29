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
| `/` | `src/app/page.tsx` | Home ("One issue: from pickup to desk"): Dark Ink cover, oversized typographic stats (`200`, `2`, `$0`) beside `joseph-with-stacks.jpg` + 2-row monospace packing slip, interactive `BenchPipeline` (`bench-joshua.jpg`), 3-route placement spread on `#F4F6F8`, Bright Teal `PartsCalculator` (`"Your donation (USD)"`, 2×2 presets, `?amount=[cents]`), left-aligned latest update card. |
| `/work` | `src/app/work/page.tsx` | Hardware & Numbers (`#numbers`: 4 stats, 3 model blocks, interactive `BenchInspector`, batch cards, valuation `<details>` accordion) + separate 8-week Arduino Workshop (`#workshop`: safety rules, interactive `WorkshopExplorer` with copyable code & `@media print` handout, Demo Day capstone). |
| `/updates` | `src/app/updates/page.tsx` | Featured newest post + earlier post list. |
| `/updates/[slug]` | `src/app/updates/[slug]/page.tsx` | SSG article page (`StoryArticle` for `layout: story`; `react-markdown` for standard posts; `notFound()` for unknown slugs). |
| `/about` | `src/app/about/page.tsx` | Story intro + warehouse photo, 32-second first-meeting video (`VideoFeature`), 3 active leads, Outreach & volunteers, Districts & sponsors, Heather Brown quote. |
| `/action` | `src/app/action/page.tsx` | Hash-synced 3-tab hub (`ActionHub`: `#request`, `#donate`, `#volunteer`) combining laptop requests (`defaultReason="Request a laptop for a student"`), HCB + Amazon wishlist + 4-step handover + general note form, and volunteer signup (`VolunteerForm`). |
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
