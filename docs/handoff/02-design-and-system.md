# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md).

## 1. Visual direction: "One issue: from pickup to desk"

The December 29, 2026 Next.js 15 rebuild and anti-slop upgrade replaced the older Newsreader editorial/slate-wash aesthetic with a sharper, student-built tactile workshop system:

- **Typography (`next/font/google` in `src/app/layout.tsx`):**
  - Display (`font-display`): **Plus Jakarta Sans** (`700`, `800`, `letter-spacing: -0.03em`).
  - Body/UI (`font-sans`): **Inter** (`400`, `500`, `600`, `700`).
  - Hardware specs, packing slips, status tags, and code (`font-mono`): **JetBrains Mono** (`400`, `500`, `600`).
- **Color tokens (`src/app/globals.css`):**
  - **Light:** Crisp cream dot-grid paper `--bg: #FAF8F3`, `--bg-alt: #F2EFE7`, `--surface: #FFFFFF`, `--border: #0F172A` (2px ink borders), `--border-soft: #D6D3C9`, `--text: #0F172A` (Ink), `--text-muted: #334155`, `--text-subtle: #475569`.
  - **Dark:** Deep ink `--bg: #0B1220`, `--bg-alt: #0F172A`, `--surface: #152033`, `--border: #334155`, `--border-soft: #1E293B`, `--text: #F8FAFC`, `--text-muted: #CBD5E1`, `--text-subtle: #94A3B8`.
  - **Accents:** Vibrant Teal `#46C0A9`, Deep Teal `#0D9488`, Pale Cyan `#A3E8DE`, Dark Ink `#0F172A`. Zero orange anywhere. Teal surfaces always use dark `#0F172A` ink for high contrast.
- **Surfaces, borders & shadows:**
  - `2px` solid borders (`border-2 border-line`) and solid offset shadows (`3px`–`6px`, e.g., `shadow-[4px_4px_0_0_var(--border)]`) instead of soft gray drop shadows.
  - `.workshop-grid` dot-grid texture (`radial-gradient`) on work spreads; `.workshop-blueprint` subtle line grid where appropriate.
  - `.logo-mark` adds a crisp white backing plate in dark mode so dark-navy district logos (Klein ISD, Alvin ISD) remain readable.
- **Motion & interaction (`src/components/MotionPrimitives.tsx`):**
  - Zero-overshoot critically damped spring: `SPRING_TACTILE = { type: 'spring', bounce: 0, duration: 0.35 }`.
  - Wrapped globally in `<MotionConfig reducedMotion="user">` (`src/components/Providers.tsx`). When `prefers-reduced-motion: reduce` is active, animations degrade to fast opacity-only fades and hover lifts disable.
  - Interactive cards and buttons: `min-height: 44px`, `-3px` hover lift (`@media (hover: hover)`), `active:scale-[0.98]`, and `3px solid var(--focus)` focus-visible outline.
- **Home visual rhythm & constraints:**
  - Max 1 sticker per band (only `"Bench proof"` on the Cream Work Spread).
  - Zero repeated photos on Home (`alvin-pickup-loading.jpg`, `joseph-with-stacks.jpg`, `bench-joshua.jpg`, `michelle-holding-laptops.jpg`, `klein-pickup-1.jpg`).
  - Zero visible photo captions anywhere (`<figcaption>` is used only for quote attribution in About and code headers in `WorkshopExplorer`).
  - Arduino teaser removed from Home; full 8-week curriculum lives on `/work#workshop` with `@media print` paper handout styling.
