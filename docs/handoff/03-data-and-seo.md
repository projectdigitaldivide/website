# Chapter 3 - Editing content and data, and SEO

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Data files (`src/data/` & `src/content/posts/`)

- `src/data/site.ts`: `SITE_URL`, `site` (name, email, Instagram, GitHub), `SUBMIT_ENDPOINT` (`/api/submit`), `donate` (`hcbUrl`, `hcbTransparencyUrl`, `hcbHomeUrl`, `wishlistUrl`), and `volunteerRoles`.
- `src/data/inventory.ts`: `inventoryUpdated`, `inventoryTotals` (`200` laptops, `200` chargers, `2` districts, `$9,500` used / `$27,000` retail), `inventoryCards` (Dell Latitude 3130, Lenovo 500e Gen 3, USB-C chargers), `bench` (4 verified OSes + 5 checks + 1-in-5 note), `batches` (with `logoWidth`/`logoHeight` and pickup photos), `pilotStatus` (`devicesDeployed: 0`).
- `src/data/team.ts`: 3 active leads (`Michelle Truong`, `Joseph Hu`, `Joshua de Leon`, with `babyPhoto`) + 2 inactive leads (`Sahil Mohammed`, `Kaleb Wu` with `active: false`).
- `src/data/contributors.ts`: `contributors` (`Evelyn Kamal`, `Rico de Leon`), `partners` (`Alvin ISD`, `Klein ISD`), `sponsors` (`[]`).
- `src/data/testimonials.ts`: `aboutTestimonials` (Heather Brown quote on Michelle Truong).
- `src/data/photos.ts`: `photos` map (18 real photo entries with `src` and `alt` only; the 5 newest entries are the December 23, 2026 album photos added on January 1, 2027).
- `src/data/curriculum.ts`: Typed verbatim port of all 4 safety rules, 8 weekly 60-minute Arduino lessons, `pitchFrame`, `pitchNote`, and 90-minute `capstone`.
- `src/lib/images.ts`: maps original `/photos/...`, `/news/...`, `/bench-joshua.jpg`, and `/team/...` paths to responsive `640w`/`1200w` WebP variants in `public/optimized/`.
- `src/content/posts/*.md`: Five newsletter posts loaded at build/server time by `src/lib/posts.ts` (sorted newest first, dates formatted in UTC): `winter-break-build-session.md`, `klein-isd-pickup.md`, `second-build-session.md`, `introducing-project-digital-divide.md`, and `welcome.md`. Legacy `/updates/alvin-isd-100-laptops` and `/newsletter/alvin-isd-100-laptops` redirect `308` to `/updates/introducing-project-digital-divide`.

## 2. SEO, Sitemap, Robots & API Route

- **Metadata:** Configured via Next.js App Router `metadata` in `src/app/layout.tsx` (`metadataBase`, `title.template: '%s | Project Digital Divide'`, `verification.google`, `geo.*`, OpenGraph `1200×630` `/og-image.jpg`, Twitter `summary_large_image`, `/favicon.webp` + `/favicon.png`, and `NGO` JSON-LD without `nonprofitStatus`) plus per-page `metadata` / `generateMetadata` exports.
- **Dynamic Sitemap & Robots:** `src/app/sitemap.ts` emits `/`, `/work`, `/workshop-guide`, `/updates`, `/about`, `/action`, `/privacy`, and `/updates/<slug>` for all 5 posts (12 URLs). `src/app/robots.ts` allows `/` and points to `https://www.projectdigitaldivide.org/sitemap.xml`.
- **Form API (`src/app/api/submit/route.ts`):** `POST /api/submit` validates `name` and `email`, treats `_gotcha` honeypot submissions as `200 {"ok":true}` before checking `RESEND_API_KEY`, formats an HTML-escaped table for either `volunteer` or `contact` forms, and sends via Resend.
