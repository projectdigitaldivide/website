# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md).

All 27 referenced media paths in `public/` remain untouched and verified:

- **Home (5 unique photos, zero repeats):**
  - Cover tilted print: `/photos/alvin-pickup-loading.jpg`
  - Ledger overlap: `/photos/joseph-with-stacks.jpg`
  - Cream Work Spread (`BenchPipeline`): `/bench-joshua.jpg`
  - Build It, Keep It feature card: `/photos/michelle-holding-laptops.jpg`
  - Latest update card: `/news/klein-pickup-1.jpg` (from `klein-isd-pickup.md`)
- **Our Work (`/work`):**
  - Inventory model row (4:3): `/photos/laptop-stacks.jpg`, `/news/klein-pickup-3.jpg` (chargers card renders without a photo after `chargers.jpg` crop removal)
  - Batch cards (3:2): `/photos/alvin-pickup-hand-truck.jpg`, `/news/klein-pickup-2.jpg`
  - Workshop header & capstone (`print:hidden`): `/photos/laptop-stacks.jpg`, `/photos/michelle-laughing.jpg`
- **About (`/about`):**
  - Header photo: `/news/klein-pickup-1.jpg`
  - First-meeting video: `/media/first-meeting.mp4` + `/media/first-meeting-poster.jpg` (32.2s, 1280×720)
  - Leads (4:5): `/team/michelle.jpg`, `/team/joseph.jpg`, `/team/josh.jpg`
  - Contributors (4:5): `/team/evelyn.jpg`, `/team/rico.webp`
  - District logos (`.logo-mark`): `/partners/alvin-isd.png`, `/partners/klein-isd.png`
- **Take Action (`/action`):**
  - Donate photo duet: `/photos/alvin-pickup-trunk.jpg`, `/news/klein-pickup-3.jpg`
  - Volunteer photo: `/photos/michelle-laughing.jpg`
- **Updates (`/updates` & `/updates/[slug]`):**
  - `klein-isd-pickup.md`: `klein-pickup-1.jpg`, `klein-pickup-2.jpg`, `klein-pickup-3.jpg` (inline)
  - `second-build-session.md`: cover `michelle-holding-laptops.jpg` + 2-column grid (`joshua-coffee-break.jpg`, `asleep-on-laptops.jpg`, `michelle-laughing.jpg`, `joshua-working-laptop.jpg`)
  - `introducing-project-digital-divide.md`: cover `alvin-pickup-loading.jpg` + 2-column grid (`alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `laptop-stacks.jpg`, `alvin-pickup-hand-truck.jpg`)
  - `welcome.md`: cover `/bench-joshua.jpg`

Rules: real photos only, no stock/AI images, no visible photo captions, and keep descriptive `alt` text on every image. On December 29, 2026, the 13 LinkedIn 800px photos were replaced with the team's full-resolution originals (2304 × 1536; `klein-pickup-3.jpg` is 2223 × 1478). On January 1, 2027, 5 more full-resolution album photos (Canon EOS R, taken December 23, 2026, 2304 × 1536) were added to `public/photos/` and `src/data/photos.ts`: `christmas-tree-team-front.jpg`, `christmas-tree-team-back.jpg`, `joseph-at-table-laptop.jpg`, `joshua-couch-laptops.jpg`, and `michelle-three-laptops.jpg`. They are not placed on any site page yet.
