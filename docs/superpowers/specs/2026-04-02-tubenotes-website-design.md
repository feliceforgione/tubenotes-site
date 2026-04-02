# TubeNotes Marketing Website — Design Spec

**Date:** 2026-04-02  
**Status:** Approved

---

## Context

A one-page marketing website for the TubeNotes Chrome extension. Goal: drive Chrome Web Store installs and host legal pages. Deployed as a static export (no backend). Built on an existing Next.js 16.2.2 + Tailwind CSS v4 project scaffold.

---

## Visual Style

- **Primary color:** `#1976d2` (MUI blue)
- **Background style:** Light blue gradient hero (`#e8f4fd → #f0f7ff`), white alternating sections, `#f0f7ff` tinted sections
- **Typography:** Geist Sans (already configured via `next/font`)
- **Smooth scroll:** `scroll-smooth` on `<html>`
- **Dark mode:** System preference via Tailwind `dark:` classes
- **Responsive:** Mobile-first; sections stack on small screens, hamburger nav on mobile

---

## Architecture

**Framework:** Next.js 16.2.2 App Router  
**Styling:** Tailwind CSS v4  
**Icons:** `@heroicons/react` v2  
**Deployment:** Static export (`output: 'export'` in `next.config.ts`)

### File Structure

```
app/
  layout.tsx          ← update metadata (title, description)
  page.tsx            ← imports all 8 section components in order
  globals.css         ← add scroll-smooth to html
  components/
    Navbar.tsx
    Hero.tsx
    Features.tsx
    Audience.tsx
    HowItWorks.tsx
    CTABanner.tsx
    Terms.tsx
    Footer.tsx
  lib/
    constants.ts      ← CWS_URL and other shared constants
next.config.ts        ← add output: 'export'
```

---

## Page Sections

All sections are stacked in `page.tsx` in this order.

### 1. Navbar (`Navbar.tsx`)
- Fixed to top, full-width, white background with bottom border
- Left: `public/logo.svg` + "TubeNotes" wordmark
- Center/right: anchor links → `#features`, `#how-it-works`, `#get-started`, `#terms`
- Right: "Add to Chrome" button → CWS link
- Mobile: collapses to hamburger menu (toggle state in component)

### 2. Hero (`Hero.tsx`)
- Light blue gradient background
- Two-column layout (desktop): left = copy, right = screenshot
- Headline: *"Stop wasting hours watching videos you could read in minutes."*
- Subheading: full text from spec
- CTA button: "Add to Chrome — It's Free" → CWS link
- Image: `public/ToolbarScreenshot.png` via Next.js `<Image>`
- Stacks to single column on mobile (image below copy)

### 3. Features (`Features.tsx`)
- Section ID: `features`
- Heading: *"Everything you need from a video, without watching it"*
- 6-card grid: 2 columns mobile, 3 columns desktop
- Each card: Heroicon + feature name + description
- Cards: Summary, Outline, Action Items, Questions, Bookmarks, Chat
- Light blue card background (`#f0f7ff`)

### 4. Audience (`Audience.tsx`)
- Section ID: `audience`
- White background with `#f0f7ff` tint
- Heading: *"Who uses TubeNotes"*
- 3 callout blocks (horizontal desktop, stacked mobile)
- Each block: left blue border accent, bold title, description
- Blocks: Researchers & Students, Professionals, Curious Learners

### 5. How It Works (`HowItWorks.tsx`)
- Section ID: `how-it-works`
- White background
- Heading: *"Get started in 3 steps"*
- 3 numbered steps with dashed connector lines between (desktop)
- Steps: Install → Add API key → Open YouTube video
- Note beneath: *"Bring your own API key. No subscriptions, no usage limits beyond your own plan."*

### 6. CTA Banner (`CTABanner.tsx`)
- Section ID: `get-started`
- Full-width solid `#1976d2` blue background
- Heading: *"Ready to save time on YouTube?"*
- White pill button: "Add to Chrome — It's Free" → CWS link

### 7. Terms (`Terms.tsx`)
- Section ID: `terms`
- Light gray background (`#f9fafb`)
- Heading: *"Terms of Service & Privacy Policy"*
- Two-column layout (desktop), stacked mobile
- Full verbatim text from SPEC.md — Terms of Service + Privacy Policy

### 8. Footer (`Footer.tsx`)
- Dark background (`#1a2332`)
- Left: "© 2026 TubeNotes"
- Right: anchor links to `#terms` (Terms of Service · Privacy Policy)

---

## Constants

```ts
// Shared across Navbar, Hero, CTABanner
export const CWS_URL =
  "https://chromewebstore.google.com/detail/tubenotes-%E2%80%93-youtube-summa/fofnploipdanjioaflcdnfobgfdhecmo";
```

Define in `app/lib/constants.ts` and import where needed.

---

## Configuration Changes

**`next.config.ts`** — add `output: 'export'`  
**`app/globals.css`** — add `html { scroll-behavior: smooth; }`  
**`app/layout.tsx`** — update `metadata` title and description  
**`.gitignore`** — add `.superpowers/`

---

## Dependencies to Install

- `@heroicons/react` (icons for feature cards)

---

## Verification

1. `npm run dev` — all 8 sections render, no console errors
2. Resize to mobile — navbar collapses to hamburger, all sections stack correctly
3. Click all anchor nav links — smooth scroll to correct sections
4. "Add to Chrome" buttons — all link to correct CWS URL
5. `npm run build` — static export succeeds with no errors
6. Open `out/index.html` in browser — page renders without a dev server
