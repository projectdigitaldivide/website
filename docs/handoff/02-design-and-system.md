# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Visual direction: Unified `#1E4959` Deep Petrol Slate + Crisp White

The December 29–30, 2026 Next.js 15 rebuild and visual overhaul unified every page under a single editorial system pulled from the real hummingbird mark (`PDD2048light.jpg`):

- **Typography (`next/font/google` in `src/app/layout.tsx`):**
  - Display (`font-display`): **Plus Jakarta Sans** (`700`, `800`, `letter-spacing: -0.025em`).
  - Body/UI (`font-sans`): **Inter** (`400`, `500`, `600`, `700`).
  - Dates, code blocks, and calculator/status labels (`font-mono`): **JetBrains Mono** (`400`, `500`, `600`).
- **Color tokens (`src/app/globals.css`):**
  - **Light:** Pure white `--bg: #FFFFFF`, soft hummingbird petrol tint `--tint: #EEF4F6`, cool stone `--bg-alt: #F6F7F8`, `--surface: #FFFFFF`, `--border: #E4E7EC`, `--text: #18181B` (Charcoal Ink), `--text-muted: #52525B`, `--text-subtle: #57575F`.
  - **Dark:** `--bg: #0D1117`, `--bg-alt: #131922`, `--tint: #111C24`, `--surface: #1A222E`, `--border: rgba(255, 255, 255, 0.12)`, `--text: #F4F4F5`, `--text-muted: #D4D4D8`, `--text-subtle: #A1A1AA`.
  - **Brand Accents:** Deep Petrol Slate `#1E4959` (`--accent`, hover `#153642`, dark `#7AB8CA`) paired with mid-teal `#2A7286` (`--teal-mid`, dark `#7AB8CA`) for `.link-more` action links, `$0` figure, and step numbers. Dark `#18181B` is reserved strictly for the Footer (and dark mode).
  - **Accessibility & contrast:** `@media (prefers-contrast: more)` strengthens borders and muted text; `@media (prefers-reduced-transparency: reduce)` disables header blur; `@media (prefers-reduced-motion: reduce)` collapses transitions.
- **Surfaces, borders & shadows:**
  - Quiet `1px` hairlines (`border border-line` on light/dark, `border-white/15` on `#1E4959` / `#18181B` bands) with no hard offset shadows and open layouts instead of generic bordered card shells.
  - Buttons are flat `rounded-md` with instant `100ms` active press feedback (`active:scale-[0.985]`).
  - `.logo-mark` adds a crisp white backing plate in dark mode so dark-navy district logos (Klein ISD, Alvin ISD) remain readable.
- **Motion & interaction (`src/components/MotionPrimitives.tsx`):**
  - Zero-overshoot critically damped spring: `SPRING_TACTILE = { type: 'spring', bounce: 0, duration: 0.35 }`.
  - Wrapped globally in `<MotionConfig reducedMotion="user">` (`src/components/Providers.tsx`). When `prefers-reduced-motion: reduce` is active, animations degrade to fast opacity-only fades; `@media (prefers-reduced-transparency: reduce)` disables header blur.
  - Interactive controls maintain `min-height: 44px` everywhere (including the focused skip link, inline `HCB.` links wrapped in `whitespace-nowrap` with zero kerning gap before the period, and `privacy note` links via vertical padding / `::after` hit area), visible text stays at `14px` or larger (including workshop code blocks), and focus-visible outlines use `3px solid var(--focus)` with scoped `--focus` overrides on dark bands (`[--focus:var(--petrol-tint)]` on `PartsCalculator`, `[--focus:var(--accent)]` on its inset card, and `[--focus:var(--band-accent)]` on `Footer`).
- **Home visual rhythm & constraints:**
  - Zero stickers, zero dot-grid textures, zero rotated photo frames, and consistent `rounded-xl` corners on photos/cards (`rounded-md` on buttons/controls).
  - Zero repeated photos on Home (`alvin-pickup-loading.jpg`, `joseph-with-stacks.jpg`, `bench-joshua.jpg`, `christmas-tree-team-front.jpg`).
  - Zero visible photo captions anywhere (`<figcaption>` is used only for quote attribution and code headers in `WorkshopExplorer`).
  - Arduino teaser removed from Home; full 8-week curriculum lives on `/workshop-guide` (linked from `/work#workshop`) with `@media print` paper handout styling.

## 2. Design rubric (keep future edits aligned)

1. **Website success (dual audience + performance):**
   - Fast on phones and 4 GB RAM school laptops (compressed WebP assets in `public/optimized/`, `preload="none"` on video, zero SSR `opacity: 0`).
   - District CTOs and grant reviewers see immediate legitimacy: real numbers, Alvin/Klein precedent, Heather Brown's quote, plain-English `"Work at a school district?"` drawer, public HCB receipts link, and no AI-template fluff.
   - Parents and students see an approachable layout with **Request a laptop** unmistakably clickable above the fold.
2. **Inviting warmth (no cold gray docs, no neon slop):**
   - `#1E4959` primary accent paired with `#EEF4F6` petrol-tinted bands and `#2A7286` mid-teal links, `$0` callout, and step numbers.
   - Real student personality intact: candid bench and pickup photos, `"Show baby photos"` toggle on `/about`, and honest `"0 placed with students yet"` status.
3. **Animation guardrails:**
   - Critically damped `SPRING_TACTILE` (`bounce: 0`, `duration: 0.35`), `100ms` active press feedback (`active:scale-[0.985]`), instant tab switching (zero `mode="wait"` delay), and sliding underline (`layoutId`) on `/action`.
   - Never blocks above-the-fold CTAs, never hijacks scroll, strictly respects `prefers-reduced-motion`, and excludes 3D Three.js scenes, scroll-docking widgets, spotlight hover gimmicks, and decorative scroll rails.
