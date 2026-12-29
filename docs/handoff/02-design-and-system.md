# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Visual direction: "One issue: from pickup to desk"

The December 29, 2026 Next.js 15 rebuild and subsequent visual de-AI pass replaced the older cream-paper / `2px` neobrutalist aesthetic with a clean, grounded utility layout:

- **Typography (`next/font/google` in `src/app/layout.tsx`):**
  - Display (`font-display`): **Plus Jakarta Sans** (`700`, `800`, `letter-spacing: -0.03em`).
  - Body/UI (`font-sans`): **Inter** (`400`, `500`, `600`, `700`).
  - Hardware specs, packing slips, status tags, and code (`font-mono`): **JetBrains Mono** (`400`, `500`, `600`).
- **Color tokens (`src/app/globals.css`):**
  - **Light:** Pure white `--bg: #FFFFFF`, cool light gray `--bg-alt: #F4F6F8`, `--surface: #FFFFFF`, `--border: #E2E8F0`, `--border-soft: #E2E8F0`, `--text: #0F172A` (Ink), `--text-muted: #334155`, `--text-subtle: #475569`.
  - **Dark:** Deep ink `--bg: #0B1220`, `--bg-alt: #0F172A`, `--surface: #152033`, `--border: rgba(255, 255, 255, 0.14)`, `--border-soft: rgba(255, 255, 255, 0.10)`, `--text: #F8FAFC`, `--text-muted: #CBD5E1`, `--text-subtle: #94A3B8`.
  - **Accents:** Vibrant Teal `#46C0A9`, Deep Teal `#0D9488`, Pale Cyan `#A3E8DE`, Dark Ink `#0F172A`. Zero orange anywhere. Teal surfaces always use dark `#0F172A` ink for high contrast.
- **Surfaces, borders & shadows:**
  - Quiet `1px` borders (`border border-line` on light/dark, `border-white/15` on dark hero/stats/footer bands) with no hard offset shadows.
  - Interactive cards use a subtle border-color shift and soft `0 6px 20px -6px` shadow on hover; buttons are flat `rounded-md` with clean hover color transitions.
  - `.logo-mark` adds a crisp white backing plate in dark mode so dark-navy district logos (Klein ISD, Alvin ISD) remain readable.
- **Motion & interaction (`src/components/MotionPrimitives.tsx`):**
  - Zero-overshoot critically damped spring: `SPRING_TACTILE = { type: 'spring', bounce: 0, duration: 0.35 }`.
  - Wrapped globally in `<MotionConfig reducedMotion="user">` (`src/components/Providers.tsx`). When `prefers-reduced-motion: reduce` is active, animations degrade to fast opacity-only fades.
  - Interactive controls maintain `min-height: 44px` (`40px` in compact desktop header links) and `3px solid var(--focus)` focus-visible outlines.
- **Home visual rhythm & constraints:**
  - Zero stickers or rotated photo frames; clean `1px` rounded photo frames everywhere.
  - Zero repeated photos on Home (`alvin-pickup-loading.jpg`, `joseph-with-stacks.jpg`, `bench-joshua.jpg`, `michelle-holding-laptops.jpg`, `klein-pickup-1.jpg`).
  - Zero visible photo captions anywhere (`<figcaption>` is used only for quote attribution in About and code headers in `WorkshopExplorer`).
  - Arduino teaser removed from Home; full 8-week curriculum lives on `/work#workshop` with `@media print` paper handout styling.
