## Goal

Rebuild the icomat.co.uk experience as a reusable personal-site shell. Same structure, motion language, and pacing — but every brand mark, logo, image, name, and copy line replaced with clearly labeled `{{PLACEHOLDER}}` text or generic neutral imagery you can swap later.

## Visual & motion language to match

- **Theme**: near-white background (`#fafaf8`-ish), deep black ink, single subtle accent. Large, tight, almost-display serif/sans mix used by icomat (we'll use a close free pairing: Inter for UI + a tight grotesk like `Geist`/`Space Grotesk` for display).
- **Cursor**: custom minimal dot/ring cursor that scales on hover over interactive elements.
- **Page transitions**: full-bleed overlay wipe between routes (Framer Motion `AnimatePresence`).
- **Scroll storytelling** (all via Framer Motion `useScroll` / `useTransform`):
  - Hero word-by-word fade/translate-in on load.
  - Pinned "Before RTS / After RTS" before-after section with image crossfade tied to scroll progress.
  - Sticky feature column where left text swaps as right image cycles (the "At scale / Zero defects / 10× faster" section).
  - Horizontal timeline scroll for the `O1…O7` end-to-end production strip.
  - Parallax on full-bleed photos.
  - Testimonials horizontal drag/snap carousel.
  - Industries auto-advancing image stack with progress counter (`01 ≥ 04`).
  - Marquee/ticker for the tagline footer block.
- **Nav**: minimal top bar with logo placeholder + "MENU" button. Click opens a full-screen black overlay with large link list, contact details, and socials — staggered letter reveal on open.

## Routes (TanStack Start file-based)

```
src/routes/
  __root.tsx          shell, custom cursor, menu overlay, page-transition layer
  index.tsx           the long-form home page (all sections above)
  about.tsx           {{ABOUT_PLACEHOLDER}} long-form page
  work.tsx            equivalent of /solutions — project grid placeholders
  tech.tsx            equivalent of /tech — deep-dive placeholder
  writing.tsx         equivalent of /whitepapers — article list placeholder
  contact.tsx         contact form + details placeholders
```

Every route gets its own `head()` metadata with `{{TITLE}}` / `{{DESCRIPTION}}` placeholders.

## Components

```
src/components/
  cursor/CustomCursor.tsx
  nav/TopBar.tsx
  nav/MenuOverlay.tsx
  transitions/PageTransition.tsx
  hero/HeroBigType.tsx
  sections/BeforeAfterPinned.tsx
  sections/StickyFeatureSwap.tsx       // text col + image col
  sections/HorizontalTimeline.tsx      // O1..O7
  sections/AdvantageGrid.tsx
  sections/TestimonialsCarousel.tsx
  sections/IndustriesStack.tsx
  sections/SolutionCards.tsx
  sections/ManifestoCTA.tsx
  sections/Marquee.tsx
  footer/SiteFooter.tsx
  primitives/RevealText.tsx            // word/line stagger
  primitives/ParallaxImage.tsx
  primitives/Placeholder.tsx           // labeled grey block for images
```

## Placeholders strategy

- All copy uses bracketed tokens: `{{HERO_HEADLINE}}`, `{{HERO_SUB}}`, `{{SECTION_1_TITLE}}`, `{{TESTIMONIAL_1_QUOTE}}`, `{{CONTACT_EMAIL}}`, etc., so you can find/replace in one pass.
- All images use the `<Placeholder ratio="16/9" label="HERO_IMAGE" />` component — a neutral grey block with the token name centered, so you see exactly which asset goes where.
- Logo slot is a text placeholder `{{LOGO}}` styled like the icomat wordmark (you swap with an SVG later).
- No icomat marks, product names ("RTS", "ICOMAT", "Rapid Tow Shearing"), testimonials, addresses, or trademarks copied across.

## Tech details

- **Animation**: `framer-motion` (already common). Add `lenis` (`@studio-freight/lenis`) for the smooth scroll feel icomat uses.
- **Fonts**: Google Fonts `Inter` + `Space Grotesk` via `<link>` in `__root.tsx` head.
- **Styling**: keep Tailwind v4 tokens; add new semantic tokens in `src/styles.css` (`--ink`, `--paper`, `--accent`, `--muted-ink`) in oklch — no hardcoded colors in components.
- **Cursor & Lenis** are mounted in `__root.tsx` inside a client-only effect (guard against SSR `window`).
- **Page transitions** use `AnimatePresence mode="wait"` keyed on `useRouterState().location.pathname`.

## Out of scope (call out before building)

- Real 3D / WebGL hero. Icomat uses video/image sequences; we'll use stills + parallax to keep it static-asset friendly.
- Real CMS. Content lives inline as placeholder tokens.
- Auth, backend, forms submission. Contact form is UI-only and logs to console.

## Build order

1. Tokens, fonts, Lenis smooth-scroll, custom cursor, page-transition shell in `__root.tsx`.
2. Top bar + full-screen menu overlay.
3. Home page sections in scroll order (hero → before/after → sticky swap → timeline → advantage grid → testimonials → industries → solution cards → manifesto CTA → footer).
4. Secondary routes as lighter placeholder pages reusing the same components.
5. QA pass in preview at desktop + mobile.
