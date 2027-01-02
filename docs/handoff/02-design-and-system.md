# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Visual direction: Logo-Matched Maritime Slate (`#1D5B79` / `#152834`) + Seafoam (`#2EBFA9`)

The January 2, 2027 logo-matched editorial redesign aligned every surface, button, link, and type token directly with the origami hummingbird mark (`PDD2048light.jpg` and `PDD2048dark.jpeg`) and lifted saturation for inviting contrast:

- **Typography (`next/font/google` in `src/app/layout.tsx`):**
  - Display (`font-display`): **Bricolage Grotesque** (variable, `font-optical-sizing: auto`, `letter-spacing: -0.025em`).
  - Body/UI (`font-sans`): **DM Sans** (variable) with `tabular-nums` for aligned metrics and calculator numbers, at `16px–17px` (`text-base sm:text-[17px]`) across prose sections.
  - Monospace (`font-mono`): system `ui-monospace` restricted strictly to Arduino code blocks (`WorkshopExplorer`) and `<code>pdd:theme</code>` (`/privacy`). Zero monospace UI labels, dates, or buttons.
- **Color tokens (`src/app/globals.css`):**
  - **Light:** `--bg: #FCFDFD`, `--tint: #E4F6F2` (soft seafoam mist), `--bg-alt: #F1F6F8`, `--surface: #FFFFFF`, `--border: #D4E2E7`, `--border-soft: #E5EEF1`, `--text: #12232E`, `--text-muted: #334B59`, `--text-subtle: #4E6877`.
  - **Dark:** `--bg: #111E26`, `--bg-alt: #172833`, `--tint: #143035`, `--surface: #1D323F`, `--border: rgba(208, 236, 242, 0.14)`, `--border-soft: rgba(208, 236, 242, 0.08)`, `--text: #F0F7FA`, `--text-muted: #C2D5DF`, `--text-subtle: #91ACBA`.
  - **Brand Accents:** Maritime Slate `--accent: #1D5B79` (hover `#15465E`; dark `#3CCBB6`) paired with Seafoam `--seafoam: #2EBFA9` (`--seafoam-text: #0F7A6D` on light for WCAG AA contrast; `#56DEC9` on dark) for underlines, ticks, and highlights. Dark `#152834` (`--band-bg`, `#0C161D` in dark mode) anchors `PartsCalculator` and `Footer`.
  - **Print (`@media print`):** `@page { size: letter; margin: 0; }`, `print-color-adjust: exact !important`, and internal `.print-page` padding (`0.45in 0.5in`) render color PDFs cleanly even when browser margins are turned off.
  - **Accessibility & contrast:** `@media (prefers-contrast: more)` strengthens borders and muted text; `@media (prefers-reduced-transparency: reduce)` disables header blur; `@media (prefers-reduced-motion: reduce)` collapses transitions.
- **Logo system (`src/components/BrandMark.tsx`):**
  - Transparent color-de-matted WebP cutouts (`public/brand-mark-light.webp` and `public/brand-mark-dark.webp`, `266×240`) replace the old square-cropped `brand-light.webp`/`brand-dark.webp` boxes.
  - `.logo-mark` adds a crisp white backing plate in dark mode so dark-navy district logos (Klein ISD, Alvin ISD) remain readable.
- **Surfaces, borders & motion (`src/components/MotionPrimitives.tsx`):**
  - Translucent sticky header (`bg-canvas/80 backdrop-blur-xl backdrop-saturate-150`) with 4 calm text links (`Our work`, `Updates`, `About`, `Get involved`) and no duplicate header CTA button.
  - Quiet `1px` hairlines (`border-line`), `rounded-2xl` photo/card corners, `rounded-lg` buttons with instant `100ms` active press feedback (`active:scale-[0.975]`), and critically damped `SPRING_TACTILE` (`bounce: 0`, `duration: 0.35`) wrapped in `<MotionConfig reducedMotion="user">`.
  - Interactive controls maintain `min-height: 44px` everywhere (including inline `HCB.` / `HCB, our fiscal sponsor` / sponsor email links and focused skip link), visible text stays `>= 14px`, and focus-visible outlines use `3px solid var(--focus)` with scoped `--focus` overrides on dark bands.
- **Home visual rhythm & constraints:**
  - Zero stickers, zero dot-grid textures, zero rotated photo frames, zero trailing redirect-button spam, and 5 unique photos (`alvin-pickup-loading.jpg`, `michelle-holding-laptops.jpg`, `joseph-with-stacks.jpg`, `bench-joshua.jpg`, `christmas-tree-team-front.jpg`) with zero repeats.
  - Only 2 primary buttons on Home: Hero `Request a laptop` and `PartsCalculator` `Donate $X via HCB`.

## 2. Design rubric (keep future edits aligned)

1. **Website success (dual audience + performance):**
   - Fast on phones and 4 GB RAM school laptops (compressed WebP assets in `public/optimized/`, zero SSR `opacity: 0`).
   - District CTOs and grant reviewers see immediate legitimacy: real numbers, Alvin/Klein precedent, Heather Brown's quote, plain-English `"Work at a school district?"` drawer, public HCB receipts link, and no AI-template fluff.
   - Parents and students see an approachable layout with **Request a laptop** unmistakably clickable above the fold.
2. **Logo-matched restraint (no cold gray docs, no neon/redirect slop):**
   - Every accent and dark band comes directly from the hummingbird mark (`#4CB7A9`, `#2C546C`, `#1D262D`).
   - Real student personality intact: candid bench and pickup photos, `"Show baby photos"` toggle on `/about`, and honest `"0 placed with students yet"` status.
3. **Animation guardrails:**
   - Critically damped `SPRING_TACTILE` (`bounce: 0`, `duration: 0.35`), `100ms` active press feedback (`active:scale-[0.975]`), instant tab switching (zero `mode="wait"` delay), and sliding underline (`layoutId`) on `/action`.
   - Never blocks above-the-fold CTAs, never hijacks scroll, strictly respects `prefers-reduced-motion`, and excludes 3D Three.js scenes, scroll-docking widgets, spotlight hover gimmicks, and decorative scroll rails.
