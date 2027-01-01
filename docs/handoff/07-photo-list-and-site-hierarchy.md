# Chapter 7 - The 13 pickup and build photos, the 5 new album photos, and the site hierarchy

Part of [HANDOFF.md](../../HANDOFF.md). Quick handoff reference. It records the site as it stands on December 29, 2026, after the December 26 crop removal.

**Source of truth.** This chapter was checked against the code on December 29, 2026, after the December 28 Home redesign and follow-up: `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/Layout.jsx`, the page files in `src/pages/`, the post files in `src/content/posts/`, `src/data/photos.js`, `src/data/inventory.js`, `public/sitemap.xml`, and `public/photos/README.md`. Some body text in `HANDOFF.md` and chapters 1, 3, and 4 is older than its top update blocks (December 25 and December 28); when they disagree, trust the code and this chapter. Chapter 4 section 9.2 has the full photo table with `li_` numbers. `public/photos/README.md` shows the album.

## Part A - The 13 pickup and build photos and the 5 new album photos

All 13 photos were first posted in 3 public posts on the project's LinkedIn page. Since December 29, 2026, the site uses the team's full-resolution originals (2304x1536 each; `klein-pickup-3.jpg` is 2223x1478). The 3 Klein ISD photos live in `public/news/`. The 10 Alvin ISD and build-session photos live in `public/photos/`. Five more full-resolution album photos (taken December 23, 2026) were added to `public/photos/` on January 1, 2027 and are not placed on any page yet (see "New album photos added January 1, 2027" below). Twelve of the 13 earn a record in `src/data/photos.js`; `joshua-coffee-break.jpg` does not (it is used only through the story post Markdown). Alt text describes each frame. On every page other than Home, placements use the shared `Photo` component (3:2 unless noted) with `rounded-xl` and no frame, and there are no visible captions. Home is the exception since the December 28 redesign: `src/pages/Home.jsx` draws its own photos and does not import `photos.js`. Its `PhotoStack` prints have white frames, a slight tilt, and small uppercase caption strips; the batch, latest-update, and bench photos sit inside Home cards.

### Post 1 - Klein ISD pickup, December 20, 2026

Source: [We picked up our second batch of retired school devices this week](https://www.linkedin.com/posts/project-digital-divide_we-picked-up-our-second-batch-of-retired-activity-7540411862224424961-9Dzi). Three photos.

| Photo (li number) | File | What it shows | Where it is used on the site |
| --- | --- | --- | --- |
| li_01 | `public/news/klein-pickup-1.jpg` | Four people holding laptops outside the Klein ISD warehouse after the pickup. | Home `PhotoStack` print (lazy) and "Latest update" card cover (3:2); About header photo (eager, 3:2); Newsletter featured cover (linked, zoom, eager, 3:2); Klein post cover (`image` in frontmatter) and the first photo in the Klein post body. |
| li_02 | `public/news/klein-pickup-2.jpg` | The team with the loaded car after the Klein ISD pickup. | Home `BatchSwitcher` Klein ISD panel photo (lazy); Numbers "Where it came from" Klein ISD batch column (3:2); Klein post body (second photo). |
| li_03 | `public/news/klein-pickup-3.jpg` | Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk. | Numbers Lenovo 500e Gen 3 card (4:3); Get involved closing photo pair, right photo (3:2); Klein post body (third photo). |

### Post 2 - Second build session, November 14, 2026

Source: [At our second build session for Project Digital Divide](https://www.linkedin.com/posts/project-digital-divide_at-our-second-build-session-for-project-digital-activity-7527428411594682369-fTV0). Five photos. All are used in the Alvin ISD story post (`/newsletter/alvin-isd-100-laptops`).

| Photo (li number) | File | What it shows | Where it is used on the site |
| --- | --- | --- | --- |
| li_04 | `public/photos/michelle-holding-laptops.jpg` | Michelle holding two cleaned Dell Latitude 3130 laptops, with more stacked on a table behind her. | Alvin ISD story post, "Testing on 4 GB of RAM" section (one of two photos in that section). |
| li_05 | `public/photos/joshua-coffee-break.jpg` | Joshua holding a mug on a break at the build table. | Alvin ISD story post extras grid only. Not in `src/data/photos.js`. |
| li_06 | `public/photos/asleep-on-laptops.jpg` | A team member resting their head on a stack of laptops at the table. | Alvin ISD story post extras grid only. |
| li_07 | `public/photos/michelle-laughing.jpg` | Michelle laughing beside an open laptop during a build session. | Volunteer page, photo beside the form (3:2); Workshop capstone section (`#capstone`) photo, hidden in print (`print:hidden`); Alvin ISD story post extras grid. |
| li_08 | `public/photos/joshua-working-laptop.jpg` | Joshua working on a Dell laptop at a table during a build session. | Home bench proof card ("Checked at the bench before it goes out.", lazy); Alvin ISD story post, "What's next" section. |

### Post 3 - First batch and build sessions, November 14, 2026

Source: [Project Digital Divide is a student-run project in Pearland, Texas](https://www.linkedin.com/posts/project-digital-divide_project-digital-divide-is-a-student-run-project-activity-7527420321407283200-D2qz). Five photos. All are used in the Alvin ISD story post, and three also appear on other pages.

| Photo (li number) | File | What it shows | Where it is used on the site |
| --- | --- | --- | --- |
| li_09 | `public/photos/alvin-pickup-loading.jpg` | Three team members loading a box of Dell Latitude 3130 laptops into the back of a car. | Home `PhotoStack` first print (eager, `fetchPriority="high"`, Home-only preload); Alvin ISD story post cover/lead photo (eager, 3:2); Newsletter "Earlier posts" thumbnail (linked, zoom, 3:2). |
| li_10 | `public/photos/alvin-pickup-trunk.jpg` | A box of Dell Latitude 3130 laptops in the back of a car. | Get involved closing photo pair, left photo (3:2); Alvin ISD story post extras grid. |
| li_11 | `public/photos/joseph-with-stacks.jpg` | Joseph kneeling beside stacks of Dell Latitude 3130 laptops. | Alvin ISD story post extras grid only. |
| li_12 | `public/photos/laptop-stacks.jpg` | Stacks of Dell Latitude 3130 laptops on the floor, with one open and booting. | Home `PhotoStack` print and `BatchSwitcher` Alvin ISD panel photo (both lazy); Numbers Dell Latitude 3130 card (4:3); Workshop hero photo (3:2, `print:hidden`); Alvin ISD story post, "Testing on 4 GB of RAM" section (second of two photos). |
| li_13 | `public/photos/alvin-pickup-hand-truck.jpg` | A hand truck loaded with stacks of Dell Latitude 3130 laptops in a home entryway, while a team member carries one laptop to the open front door. | Numbers "Where it came from" Alvin ISD batch column (3:2); Alvin ISD story post, "The pickup" section. |

### New album photos added January 1, 2027

Five full-resolution photos (Canon EOS R, 2304 x 1536, taken December 23, 2026) from the team's Photos album. Each has an entry in `src/data/photos.ts`. None is placed on a site page yet.

| Key in `src/data/photos.ts` | File | What it shows |
| --- | --- | --- |
| `christmasTreeFront` | `public/photos/christmas-tree-team-front.jpg` | Joshua, Michelle, and Joseph in matching teal Project Digital Divide shirts posing in front of a Christmas tree. |
| `christmasTreeBack` | `public/photos/christmas-tree-team-back.jpg` | Three team members showing the Project Digital Divide shirts on their backs in front of a Christmas tree. |
| `josephTableLaptop` | `public/photos/joseph-at-table-laptop.jpg` | Joseph working on a laptop at the table. |
| `joshuaCouchLaptops` | `public/photos/joshua-couch-laptops.jpg` | Joshua working on two laptops on the couch. |
| `michelleThreeLaptops` | `public/photos/michelle-three-laptops.jpg` | Michelle working at a table with three open laptops. |

### Photo notes

- **Not a LinkedIn photo:** `/bench-joshua.jpg` (1600 px wide) is a repo asset and the 13th entry in the `photos` map of `src/data/photos.js`. No page imports it now: the old Home help block was removed in the December 28 redesign, and Home's bench card uses `/photos/joshua-working-laptop.jpg`.
- **Story post extra photos:** the Alvin ISD story post body holds 5 section photos plus 5 extras in its bottom grid: `alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `joshua-coffee-break.jpg`, `michelle-laughing.jpg`, and `asleep-on-laptops.jpg`.
- **`src/data/photos.js` keys:** `kleinWarehouse` (li_01), `kleinCar` (li_02), `kleinTrunk` (li_03), `michelleLaptops` (li_04), `michelleLaughing` (li_07), `joshuaWorking` (li_08), `alvinLoading` (li_09), `alvinTrunk` (li_10), `alvinHandTruck` (li_13), `laptopStacks` (li_12), `josephStacks` (li_11), `asleepOnLaptops` (li_06), and `benchJoshua` (`/bench-joshua.jpg`). The map holds `src` and `alt` only. Home no longer imports this map; its five photo paths are inline in `Home.jsx`.
- **Story post Markdown:** the Alvin ISD post places li_04 through li_13 by direct image lines. Numbers batch photos live in `batches` in `src/data/inventory.js` (Alvin ISD = li_13, Klein ISD = li_02). Numbers card photos live in `inventoryCards` (Dell = li_12, Lenovo = li_03, chargers = no photo).
- **Crops:** none remain. The three crop files from December 24 were deleted on December 26, 2026. About uses the originals `/team/evelyn.jpg` and `/team/rico.webp` in the 4:5 frame.
- **Resolution:** all 13 files are now the full-resolution originals, swapped in on December 29, 2026 (2304x1536; `klein-pickup-3.jpg` is 2223x1478). Home's first `PhotoStack` photo `/photos/alvin-pickup-loading.jpg` is 2304x1536.

## Part B - Site hierarchy

### Stack and shell

- **Stack:** React 18.3 + Vite 5.4 + Tailwind CSS 3.4, plain JavaScript/JSX (no TypeScript). React Router 6 for client-side routes, react-helmet-async for page head, react-markdown + remark-gfm for post bodies, lucide-react for icons, and `motion` 15.0.3 for the Home page only.
- **Fonts and motion:** Plus Jakarta Sans 800 for headings and numbers, Inter for body and UI, and JetBrains Mono for the small labels, captions, chips, and tabs on Home only. `motion` drives Home's photo stack, sliding tab pill, scroll reveals, and hover lifts. `src/lib/motionFeatures.js` loads those features in a separate async chunk after first paint. Reduced motion (or a failed chunk load) turns the motion off and keeps plain click and keyboard behavior.
- **Hosting:** Vercel. `vercel.json` rewrites every non-`/api` path to `/index.html` (single-page app). `api/submit.js` is the serverless function for the contact and volunteer forms (Resend email). Local dev mounts the same handler on `POST /api/submit` through `vite.config.js`.
- **Entry:** `src/main.jsx` mounts `HelmetProvider` + `BrowserRouter` + `App`. `src/App.jsx` wraps all routes in `ErrorBoundary` and one `Layout` route.
- **Global shell (`src/components/Layout.jsx`):** skip link -> `#main`, sticky `Navbar`, `<main id="main">` with the page outlet, `Footer`, and the fixed `.grain` overlay. The `curriculum-page` class is added only on `/workshop` so the print handout styles apply there. `ScrollToTop` scrolls to the top on route change, or to the hash target with the sticky header height plus 24 px offset when the URL has a hash.
- **Build:** `npm run build` runs `scripts/generate-sitemap.mjs` (writes `public/sitemap.xml`) and then `vite build` (output `dist/`).

### Header and footer links

**Header (`src/components/Navbar.jsx`):** logo -> `/`, then 5 links, theme toggle, and the "Request a laptop" button. On screens below `lg`, the 5 links and a full-width "Request a laptop" button sit in a menu; the menu closes on any location change.

| Slot | Label | Target |
| --- | --- | --- |
| Logo | Project Digital Divide (brand mark + wordmark) | `/` |
| Link | About | `/about` |
| Link | Numbers | `/numbers` |
| Link | Workshop | `/workshop` |
| Link | Newsletter | `/newsletter` |
| Link | Get involved | `/get-involved` |
| Button | Request a laptop | `/request` |

**Footer (`src/components/Footer.jsx`):** 7 links, plus the brand blurb, "Fiscally sponsored by HCB.", icon links for email, Instagram, and GitHub, the copyright line, and "Pearland, Texas · Houston area".

| Order | Label | Target |
| --- | --- | --- |
| 1 | Home | `/` |
| 2 | About | `/about` |
| 3 | Numbers | `/numbers` |
| 4 | Workshop | `/workshop` |
| 5 | Newsletter | `/newsletter` |
| 6 | Get involved | `/get-involved` |
| 7 | Request a laptop | `/request` |

Volunteer is not in the header or footer. It is reached from Get involved and Workshop.

### Routes

| Route | Page file | What it is |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Home |
| `/about` | `src/pages/About.jsx` | About the team |
| `/numbers` | `src/pages/Numbers.jsx` | Inventory and values |
| `/workshop` | `src/pages/Workshop.jsx` | Eight-week Arduino workshop |
| `/newsletter` | `src/pages/Newsletter.jsx` | Post list |
| `/newsletter/:slug` | `src/pages/NewsletterPost.jsx` | One post |
| `/get-involved` | `src/pages/GetInvolved.jsx` | Give, handover, contact |
| `/volunteer` | `src/pages/Volunteer.jsx` | Volunteer form |
| `/request` | `src/pages/RequestLaptop.jsx` | Request a laptop |
| `/curriculum` | redirect in `src/App.jsx` | Redirects to `/workshop` |
| `/donate` | redirect in `src/App.jsx` | Redirects to `/get-involved`; default hash `#give`, and an existing hash is kept, so `/donate#contact` lands on `/get-involved#contact` |
| `*` | `src/pages/NotFound.jsx` | 404 page (noindex) |

There is no `/hardware` route and no `/contact` route. Both show the 404 page.

### Pages and sections

#### `/` - Home (`Home.jsx` only; self-contained since the December 28, 2026 redesign)

One file holds the markup, photo paths and alt text, captions, stats, batch tabs, route cards, and latest-update copy. It does not import `photos.js`, `inventory.js`, or `lib/posts`. It has its own `.home-pdd` / `.dark .home-pdd` tokens (dot grid, cards with ink borders and hard shadows) and uses `motion` through `LazyMotion` + `m` with an async features chunk (`src/lib/motionFeatures.js`). If the chunk fails, Home gets `motion-off` and still works with static photos and tabs. Four sections, in order:

1. **Hero (`#hero-title`).** Kicker pill "PEARLAND, TX · STUDENT-LED · HCB 501(c)(3)", h1 "Free laptops for Houston students, fixed up by three high schoolers.", lead paragraph, and two buttons: "Request a laptop" -> `/request`, "Get involved / For districts" -> `/get-involved`. Right side: the three-photo `PhotoStack` (`/photos/alvin-pickup-loading.jpg` first, eager, `fetchPriority="high"`, Home-only preload; then `/photos/laptop-stacks.jpg` and `/news/klein-pickup-1.jpg`, lazy). Prints are tilted, framed, and captioned in small uppercase mono text. Click, drag sideways, or Enter/Space cycles the stack.
2. **"Where things stand" (`#stand-title`).** Three stat cards: 200 retired district laptops collected, 2 partner school districts (Alvin ISD & Klein ISD), 0 placed with students yet (first batch prepping now). Below: `BatchSwitcher` with two tabs — Alvin ISD (photo `/photos/laptop-stacks.jpg`, 5 spec chips) and Klein ISD (photo `/news/klein-pickup-2.jpg`, 3 spec chips). Keyboard: arrows, Home, End.
3. **"How a laptop gets to a student" (`#path-title`).** Three track cards: "Build it, keep it workshops" -> `/workshop`, "School counselor referrals" -> `/request`, "2-week lending libraries" (no link).
4. **"Latest update & bench proof" (`#latest-title` on the latest column).** One two-column card. Left: "Our Second Batch: Klein ISD" with `/news/klein-pickup-1.jpg`, a "Collected" badge, "Latest update · December 20, 2026", and "Read the update" -> `/newsletter/klein-isd-pickup`. Right: `/photos/joshua-working-laptop.jpg`, an "On the bench" badge, "Bench notes", "Checked at the bench before it goes out.", and links "See the numbers" -> `/numbers` and "Get involved" -> `/get-involved`.

#### `/about` - About (`About.jsx`, `TeamGrid.jsx`, `WiderCircle.jsx`, `Testimonials.jsx`)

1. **Header.** h1 "Three students, two districts.", two intro paragraphs, and the photo `/news/klein-pickup-1.jpg` (eager, 3:2).
2. **TeamGrid ("The three of us.").** The three active leads, once each: photo (4:5), name, focus line, bio.
3. **First-meeting video ("First meeting, 2026.").** Wash band. Left: heading, "Thirty-two seconds from our first meeting.", and "Read the newsletter" -> `/newsletter`. Right: `/media/first-meeting.mp4` with poster `/media/first-meeting-poster.jpg`, controls, and a centered play button overlay.
4. **WiderCircle.** "Partners" (Alvin ISD, Klein ISD logos and status; "Be our first sponsor" -> `/get-involved#contact`), then "Wider circle" (Evelyn Kamal, Rico de Leon; 4:5 photos `/team/evelyn.jpg` and `/team/rico.webp`), then the "Fiscal sponsor" block with links to HCB and `/get-involved#give`.
5. **Testimonials ("What school staff say").** One pull quote today.
6. **Closing.** "See the numbers behind the work." with the totals and a "See the numbers" button -> `/numbers`.

#### `/numbers` - Numbers (`Numbers.jsx`)

1. **Header.** h1 "Numbers", summary line, "Last updated December 23, 2026".
2. **Summary stats.** 200 laptops sourced, 200 chargers collected, 2 school districts, 0 laptops placed with students yet.
3. **"What we collected".** Three cards: Dell Latitude 3130 (photo `laptop-stacks.jpg`, 4:3), Lenovo 500e Gen 3 Chromebook (photo `klein-pickup-3.jpg`, 4:3), USB-C chargers (no photo). Each card shows specs, status, and used/retail values. Total line: $9,500 used value, $27,000 retail replacement.
4. **"OS notes from the bench".** Wash band. "Operating systems in testing" (Lubuntu, Linux Mint Xfce, ChromeOS Flex, Raspberry Pi Desktop) and "What we check" list plus the one-in-five note.
5. **"Where it came from".** Two batch columns with logos and 3:2 photos: Alvin ISD (`alvin-pickup-hand-truck.jpg`) and Klein ISD (`klein-pickup-2.jpg`). Link "Read the Klein ISD pickup story" -> `/newsletter/klein-isd-pickup`.
6. **Value accordion ("How we estimated these values").** Native `<details>` with the basis note, used vs retail totals, and three notes.
7. **"Where to go next".** Three cards linking to `/newsletter`, `/about`, and `/get-involved`.

#### `/workshop` - Workshop (`Workshop.jsx`, `src/components/curriculum/*`, `src/data/curriculum.js`)

1. **Hero.** h1 "Eight weeks, one Arduino, built in pairs.", intro paragraph, and photo `laptop-stacks.jpg` (3:2, `print:hidden`).
2. **`#safety` - "Four rules before you plug in".** Four safety rules with `SafetyIcon` icons.
3. **`#overview` - "Eight weeks at a glance".** Eight week rows (number, title, core concept, takeaway) that select a week in the explorer; closing line about Demo Day and link "See Demo Day" -> `#capstone`.
4. **`#weeks` - "Inside each workshop".** `WeekExplorer`: week tabs and full `WeekPanel` for the selected week (big idea, materials, agenda, build steps, code, notes). Selecting a week updates the URL hash to `#week-1` through `#week-8`.
5. **`#capstone` - Demo Day & Arcade Showcase.** Wash band. Big idea, materials, agenda, photo `michelle-laughing.jpg` (3:2, `print:hidden`), and `PitchFrame`.
6. **Closing - "Bring this workshop to your school."** Buttons: "Volunteer" -> `/volunteer`, "Talk to us" -> `/get-involved#contact`. Hidden in print.

The `curriculum-page` wrapper plus `src/components/curriculum/curriculum.css` print rules turn this page into a paper handout: chrome, tabs, and photos hide, and all eight week panels print.

#### `/newsletter` - Newsletter (`Newsletter.jsx`, data from `src/lib/posts.js`)

1. **Header.** h1 "Newsletter" and intro line.
2. **Featured post.** Newest post (today: "Our Second Batch: Klein ISD", status "Collected"), with its cover (`klein-pickup-1.jpg`, eager, 3:2, linked with zoom), date, status, title, excerpt, and "Read the article". The whole card links to `/newsletter/klein-isd-pickup`.
3. **"Earlier posts".** The second post ("100 laptops from Alvin ISD: what we've done so far.", status "In progress") with its cover (`alvin-pickup-loading.jpg`, linked with zoom) and a "Read" link. There are two posts today, newest first.

#### `/newsletter/:slug` - Post (`NewsletterPost.jsx`, `NewsletterStory.jsx`)

- **Source:** `src/content/posts/<slug>.md`. Frontmatter holds `title`, `date`, `status`, `excerpt`, `image`, `imageAlt`. `layout: story` switches rendering to `NewsletterStory.jsx`; story posts also use `askTitle`, `askBody`, `askButton`, `askHref`.
- **Shared frame:** "All posts" back link -> `/newsletter`, date and status, h1 title, excerpt, then the body. The footer has "Back to all posts" and a "Read next" link to the other post.
- **`/newsletter/klein-isd-pickup` ("Our Second Batch: Klein ISD", 2026-12-20, standard Markdown article):** body sections "From the warehouse to the bench" and "Three ways to reach students", with `klein-pickup-1.jpg`, `klein-pickup-2.jpg`, and `klein-pickup-3.jpg` inline as 3:2 photos.
- **`/newsletter/alvin-isd-100-laptops` ("100 laptops from Alvin ISD: what we've done so far.", 2026-11-14, `layout: story`):** cover/lead photo `alvin-pickup-loading.jpg` (eager), then sections "The pickup", "Testing on 4 GB of RAM", and "What's next", with text and photos side by side (two photos sit in a two-column grid). Then the ask card ("We need chargers and SSDs.", button "Donate parts" -> `/get-involved#give`), then "More photos from the pickup and build sessions" as a small extras grid (max 3 columns).
- **Unknown slug:** shows "Post not found" with `noindex` and an "All posts" button -> `/newsletter`.

#### `/get-involved` - Get involved (`GetInvolved.jsx`, `ContactForm.jsx`)

1. **Header.** h1 "Get involved" and intro line.
2. **`#give` - "Give".** Three stacked rows: Money ("Chip in through HCB" -> HCB donation page, new tab), Supplies ("Open the Amazon wishlist", new tab), Laptops ("Request a laptop" -> `/request`, "Donate laptops" -> `#contact`). Then a two-photo pair: `alvin-pickup-trunk.jpg` and `klein-pickup-3.jpg`.
3. **`#handover` - "What happens to donated laptops".** Four numbered steps: pickup and paperwork, bench check, clean install and testing, logged and handed off.
4. **Volunteer callout ("Want to help on the bench?").** Wash band. This section has no `id` (no `#volunteer` anchor). Button "Volunteer" -> `/volunteer`.
5. **`#contact` - "Contact".** Left: copy, HCB line, and email link. Right: `ContactForm` (posts to `/api/submit`, emails through Resend).

#### `/volunteer` - Volunteer (`Volunteer.jsx`)

1. **Header.** h1 "Volunteer" and intro line.
2. **Two-column body.** Left: photo `michelle-laughing.jpg` (3:2), "Where you can help" (four roles: Hardware Bench, Workshops, Outreach, Website), and "See Get involved" -> `/get-involved#give`. Right: the volunteer form (name, email, grade, school, parent email, availability, role radio, skills), posts to `/api/submit` with `form: 'volunteer'`; success state "Thanks — we got it."

#### `/request` - Request a laptop (`RequestLaptop.jsx`)

Open two-column page. Left: h1 "Request a laptop", the honest status lead (no laptop or date promised), and "What happens after you ask" with three numbered steps. Right: "Send a request" with `ContactForm defaultReason="Request a laptop for a student"`.

#### `*` - 404 (`NotFound.jsx`)

h1 "That page isn't here." with buttons: Home -> `/`, Numbers -> `/numbers`, Get involved -> `/get-involved`. Marked `noindex`.

### Redirects and sitemap

- **Redirects (`SectionRedirect` in `src/App.jsx`):** `/curriculum` -> `/workshop`; `/donate` -> `/get-involved`, default hash `#give`, existing hash kept. Redirects are not in the sitemap.
- **Sitemap (`public/sitemap.xml`, 10 URLs, generated at build by `scripts/generate-sitemap.mjs`):**

  | URL | Priority / change frequency |
  | --- | --- |
  | `https://www.projectdigitaldivide.org/` | 1.0 / weekly |
  | `https://www.projectdigitaldivide.org/about` | 0.8 / monthly |
  | `https://www.projectdigitaldivide.org/workshop` | 0.8 / monthly |
  | `https://www.projectdigitaldivide.org/newsletter` | 0.8 / weekly |
  | `https://www.projectdigitaldivide.org/numbers` | 0.8 / monthly |
  | `https://www.projectdigitaldivide.org/get-involved` | 0.8 / monthly |
  | `https://www.projectdigitaldivide.org/volunteer` | 0.8 / monthly |
  | `https://www.projectdigitaldivide.org/request` | 0.9 / monthly |
  | `https://www.projectdigitaldivide.org/newsletter/klein-isd-pickup` | 0.7 / monthly |
  | `https://www.projectdigitaldivide.org/newsletter/alvin-isd-100-laptops` | 0.7 / monthly |

### Internal links at a glance

| From | Links to |
| --- | --- |
| Navbar | `/`, `/about`, `/numbers`, `/workshop`, `/newsletter`, `/get-involved`, `/request` |
| Footer | `/`, `/about`, `/numbers`, `/workshop`, `/newsletter`, `/get-involved`, `/request`; email, Instagram, GitHub |
| Home | `/request`, `/get-involved`, `/workshop` (workshop track card), `/newsletter/klein-isd-pickup` (latest update card), `/numbers` (bench card) |
| About | `/newsletter`, `/get-involved#contact`, `/get-involved#give` (inside WiderCircle), `/numbers`, external HCB link |
| Numbers | `/newsletter/klein-isd-pickup`, `/newsletter`, `/about`, `/get-involved` |
| Workshop | `#capstone`, `/volunteer`, `/get-involved#contact` |
| Newsletter and posts | `/newsletter/klein-isd-pickup`, `/newsletter/alvin-isd-100-laptops`, `/newsletter`; story ask button -> `/get-involved#give` |
| Get involved | HCB donation page, Amazon wishlist, `/request`, `#contact`, `/volunteer`, email, HCB site |
| Volunteer | `/get-involved#give` |
| Request | none inside the page (form only) |
| 404 | `/`, `/numbers`, `/get-involved` |

### Code layout

```
index.html                  Head defaults, theme pre-paint script, Home first-photo preload, fonts, JSON-LD, Search Console token
src/main.jsx                HelmetProvider + BrowserRouter + App
src/App.jsx                 Routes, SectionRedirect, ErrorBoundary
src/pages/                  Home, About, Numbers, Workshop, Newsletter, NewsletterPost, GetInvolved, Volunteer, RequestLaptop, NotFound
src/components/             Layout, Navbar, Footer, BrandMark, ThemeToggle, Seo, StatGrid, TeamGrid, WiderCircle, Testimonials,
                            Photo, Reveal, ErrorBoundary, ContactForm, NewsletterStory, curriculum/ (Agenda, CodeBlock, CurriculumArt, PitchFrame,
                            WeekDot, WeekExplorer, WeekPanel, curriculum.css, curriculum-art.css)
src/data/                   curriculum.js, inventory.js, photos.js, team.js, contributors.js, testimonials.js
src/content/posts/          klein-isd-pickup.md, alvin-isd-100-laptops.md
src/lib/                    seo.js (titles, descriptions, paths), posts.js (Markdown loader and UTC date formatting),
                            motionFeatures.js (async motion feature chunk for Home)
src/hooks/                  useTheme.js, useInView.js
src/config.js               Email, socials, donate links (HCB URL, wishlist URL), submit endpoint
src/index.css               Tokens, shared classes, prose styles, grain, reduced-motion rules, .photo-zoom, .hero-scrim
api/submit.js               Contact and volunteer email handler (Resend)
scripts/generate-sitemap.mjs  Build-time sitemap generator
public/                     Logo files, news/ (3 Klein photos), photos/ (10 Alvin/build photos, 5 new album photos + album README), team/, partners/, media/,
                            bench-joshua.jpg, robots.txt, sitemap.xml
vercel.json                 SPA rewrites
vite.config.js              Vite + React plugin + dev /api/submit middleware
docs/handoff/               Handoff chapters 1-7 (chapter 4: photos and video; chapter 6: Hack Club research; this chapter)
```

`Home.jsx` is self-contained: it holds its own photo paths, alt text, captions, stats, batch data, route cards, and latest-update copy. `HomeHero.jsx`, `WhatWeDo.jsx`, and the `.hero-scrim` rule were removed on December 28, 2026.

### Page head (SEO entries)

`src/lib/seo.js` holds one entry for each route except the 404: `home`, `about`, `workshop`, `newsletter`, `numbers`, `getInvolved`, `volunteer`, `request`, plus `notFound` (noindex, no path). Each entry has a title (`<Page> | Project Digital Divide`; Home has its own full title), a two-sentence description, and a path. Post pages build their title, description, and path in `NewsletterPost.jsx` from the post frontmatter.
