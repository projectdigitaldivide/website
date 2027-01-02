# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md).

All original photos in `public/` remain untouched alongside responsive WebP derivatives in `public/optimized/` (`640w`/`1200w`, mapped in `src/lib/images.ts`). Brand and social assets sit at the root of `public/`: transparent origami hummingbird cutouts `brand-mark-light.webp` and `brand-mark-dark.webp` (266×240, used by `BrandMark`, replacing the legacy `brand-light.webp`/`brand-dark.webp` square boxes), `favicon.webp` and `favicon.png` (48×48, linked from `src/app/layout.tsx`), and `og-image.jpg` (1200×630, Open Graph and Twitter share image):

- **Home (7 unique photos, zero repeats):**
  - Hero diptych: `/photos/alvin-pickup-loading.jpg`, `/news/klein-pickup-3.jpg`
  - `BenchPipeline` (interactive 4-stage tabs): `/photos/alvin-pickup-trunk.jpg`, `/photos/joseph-with-stacks.jpg`, `/photos/joshua-couch-laptops.jpg`, `/bench-joshua.jpg`
  - Latest update: `/photos/christmas-tree-team-front.jpg` (from `winter-break-build-session.md`)
- **Our Work (`/work`):**
  - Inventory model row: `/photos/michelle-holding-laptops.jpg`, `/news/klein-pickup-3.jpg`
  - Batch rows: `/photos/alvin-pickup-loading.jpg`, `/news/klein-pickup-2.jpg`
  - Workshop summary: `/photos/joshua-working-laptop.jpg`
- **Workshop Guide (`/workshop-guide`):**
  - Capstone (`print:hidden`): `/photos/michelle-laughing.jpg`
- **About (`/about`):**
  - Header photo: `/news/klein-pickup-1.jpg`
  - Video: removed from `/about` on January 2, 2027 (`public/media/first-meeting.mp4`, `/media/first-meeting-poster.jpg`, and `VideoFeature.tsx` remain unused on disk)
  - Leads (4:5) + baby-photo toggle: `/team/michelle.jpg` (`/team/babymichelle.jpg`), `/team/joseph.jpg` (`/team/babyjoseph.jpg`), `/team/josh.jpg` (`/team/babyjoshua.jpg`)
  - Contributors (4:5): `/team/evelyn.jpg`, `/team/rico.webp`
  - District logos (`.logo-mark`): `/partners/alvin-isd.png`, `/partners/klein-isd.png`
- **Take Action (`/action`):**
  - Donate photo duet: `/photos/alvin-pickup-trunk.jpg`, `/news/klein-pickup-3.jpg`
  - Volunteer photo: `/photos/michelle-laughing.jpg`
- **Updates (`/updates` & `/updates/[slug]`):**
  - `winter-break-build-session.md`: cover `christmas-tree-team-front.jpg` + 2-column grid (`joshua-couch-laptops.jpg`, `joseph-at-table-laptop.jpg`)
  - `klein-isd-pickup.md`: `klein-pickup-1.jpg`, `klein-pickup-2.jpg`, `klein-pickup-3.jpg` (inline)
  - `second-build-session.md`: cover `michelle-holding-laptops.jpg` + 2-column grid (`joshua-coffee-break.jpg`, `asleep-on-laptops.jpg`, `michelle-laughing.jpg`, `joshua-working-laptop.jpg`)
  - `introducing-project-digital-divide.md`: cover `alvin-pickup-loading.jpg` + 2-column grid (`alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `laptop-stacks.jpg`, `alvin-pickup-hand-truck.jpg`)
  - `welcome.md`: cover `/bench-joshua.jpg`

Rules: real photos only, no stock/AI images, no visible photo captions, and keep descriptive `alt` text on every image. On December 29, 2026, the 13 LinkedIn 800px photos were replaced with the team's full-resolution originals (2304 × 1536; `klein-pickup-3.jpg` is 2223 × 1478). On January 1, 2027, 5 more full-resolution album photos (Canon EOS R, taken December 23, 2026, 2304 × 1536) were added to `public/photos/` and `src/data/photos.ts`: `christmas-tree-team-front.jpg`, `christmas-tree-team-back.jpg`, `joseph-at-table-laptop.jpg`, `joshua-couch-laptops.jpg`, and `michelle-three-laptops.jpg`. `christmas-tree-team-front.jpg` (cover and Home's Latest update), `joshua-couch-laptops.jpg`, and `joseph-at-table-laptop.jpg` are published in `winter-break-build-session.md`, with responsive WebP derivatives for all five in `public/optimized/photos/`.
