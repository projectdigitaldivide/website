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
  - Quiet `1px` hairlines (`border border-line` on light/dark, `border-white/15` on `#1E4959` / `#18181B` bands) with no hard offset shadows.
  - Interactive cards use a subtle border-color shift and soft `0 6px 20px -6px` shadow on hover; buttons are flat `rounded-md` with instant `100ms` active press feedback (`active:scale-[0.985]`).
  - `.logo-mark` adds a crisp white backing plate in dark mode so dark-navy district logos (Klein ISD, Alvin ISD) remain readable.
- **Motion & interaction (`src/components/MotionPrimitives.tsx`):**
  - Zero-overshoot critically damped spring: `SPRING_TACTILE = { type: 'spring', bounce: 0, duration: 0.35 }`.
  - Wrapped globally in `<MotionConfig reducedMotion="user">` (`src/components/Providers.tsx`). When `prefers-reduced-motion: reduce` is active, animations degrade to fast opacity-only fades; `@media (prefers-reduced-transparency: reduce)` disables header blur.
  - Interactive controls maintain `min-height: 44px` (`40px` in compact desktop header links) and `3px solid var(--focus)` focus-visible outlines.
- **Home visual rhythm & constraints:**
  - Zero stickers, zero dot-grid textures, zero rotated photo frames; clean `1px` rounded photo frames everywhere.
  - Zero repeated photos on Home (`alvin-pickup-loading.jpg`, `joseph-with-stacks.jpg`, `bench-joshua.jpg`, `michelle-holding-laptops.jpg`, `klein-pickup-1.jpg`).
  - Zero visible photo captions anywhere (`<figcaption>` is used only for quote attribution in About and code headers in `WorkshopExplorer`).
  - Arduino teaser removed from Home; full 8-week curriculum lives on `/workshop-guide` (linked from `/work#workshop`) with `@media print` paper handout styling.
