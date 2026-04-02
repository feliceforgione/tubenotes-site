# TubeNotes – Marketing Website

Marketing website for the [TubeNotes Chrome extension](https://chromewebstore.google.com/detail/tubenotes-%E2%80%93-youtube-summa/fofnploipdanjioaflcdnfobgfdhecmo) — an AI-powered YouTube summarizer.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Icons:** Heroicons v2
- **Font:** Geist
- **Output:** Static export (no server required)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Generates a fully static site in `out/`. Open `out/index.html` directly in a browser or serve from any static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

## Project Structure

```
app/
  components/
    Navbar.tsx        # Fixed top nav with mobile hamburger
    Hero.tsx          # Above-the-fold hero section
    Features.tsx      # 6-feature card grid
    Audience.tsx      # Who it's for
    HowItWorks.tsx    # 3-step setup guide
    CTABanner.tsx     # Full-width call to action
    Terms.tsx         # Terms of Service & Privacy Policy
    Footer.tsx        # Site footer
  lib/
    constants.ts      # Shared constants (Chrome Web Store URL)
  layout.tsx
  page.tsx
public/
  logo.png / logo.svg
  AppPromo.jpg
  ToolbarScreenshot.png
```

## License

© 2026 TubeNotes. All rights reserved.
