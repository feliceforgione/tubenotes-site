# TubeNotes Marketing Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page marketing website for the TubeNotes Chrome extension that drives installs and hosts legal pages, deployed as a static export.

**Architecture:** Single Next.js App Router page (`app/page.tsx`) that stacks 8 focused section components. No backend — static export only. Each section is an isolated component in `app/components/`.

**Tech Stack:** Next.js 16.2.2 (App Router, static export), React 19, Tailwind CSS v4, `@heroicons/react` v2, Geist font (already configured).

---

## File Map

| Action | File | Purpose |
|--------|------|---------|
| Modify | `next.config.ts` | Add `output: 'export'` + `images.unoptimized` |
| Modify | `app/globals.css` | Add `--color-primary` theme token |
| Modify | `app/layout.tsx` | Update metadata, add `scroll-smooth` to `<html>` |
| Create | `app/lib/constants.ts` | CWS URL constant |
| Replace | `app/page.tsx` | Stack all section components |
| Create | `app/components/Navbar.tsx` | Fixed top nav with hamburger |
| Create | `app/components/Hero.tsx` | Gradient hero with screenshot |
| Create | `app/components/Features.tsx` | 6-card feature grid |
| Create | `app/components/Audience.tsx` | 3 audience callout blocks |
| Create | `app/components/HowItWorks.tsx` | 3-step numbered flow |
| Create | `app/components/CTABanner.tsx` | Full-width blue CTA |
| Create | `app/components/Terms.tsx` | ToS + Privacy Policy |
| Create | `app/components/Footer.tsx` | Dark footer with links |
| Modify | `.gitignore` | Add `.superpowers/` |

---

## Task 1: Project Setup

**Files:**
- Modify: `next.config.ts`
- Modify: `app/globals.css`
- Modify: `.gitignore`

- [ ] **Step 1: Install Heroicons**

```bash
npm install @heroicons/react
```

Expected: Installs without errors, `@heroicons/react` appears in `package.json` dependencies.

- [ ] **Step 2: Configure static export in `next.config.ts`**

Replace the full file contents with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

- [ ] **Step 3: Add primary color token to `app/globals.css`**

Replace the full file contents with:

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-primary: #1976d2;
  --color-primary-dark: #1565c0;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
}
```

- [ ] **Step 4: Add `.superpowers/` to `.gitignore`**

Append to `.gitignore`:

```
.superpowers/
```

- [ ] **Step 5: Commit**

```bash
git add next.config.ts app/globals.css .gitignore package.json package-lock.json
git commit -m "feat: project setup — static export, heroicons, primary color token"
```

---

## Task 2: Constants + Layout

**Files:**
- Create: `app/lib/constants.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create `app/lib/constants.ts`**

```ts
export const CWS_URL =
  "https://chromewebstore.google.com/detail/tubenotes-%E2%80%93-youtube-summa/fofnploipdanjioaflcdnfobgfdhecmo";
```

- [ ] **Step 2: Update `app/layout.tsx`**

Replace the full file contents with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TubeNotes – AI YouTube Summarizer",
  description:
    "TubeNotes uses AI to instantly summarize any YouTube video — giving you the key ideas, a full outline, and action items without sitting through the whole thing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts at `http://localhost:3000` with no errors.

- [ ] **Step 4: Commit**

```bash
git add app/lib/constants.ts app/layout.tsx
git commit -m "feat: constants and updated layout metadata"
```

---

## Task 3: Navbar Component

**Files:**
- Create: `app/components/Navbar.tsx`

- [ ] **Step 1: Create `app/components/Navbar.tsx`**

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { CWS_URL } from "@/app/lib/constants";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Get Started", href: "#get-started" },
  { label: "Terms", href: "#terms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#1976d2]/20 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + wordmark */}
          <a href="#" className="flex items-center gap-2">
            <Image src="/logo.png" alt="TubeNotes logo" width={32} height={32} />
            <span className="font-bold text-lg text-[#1976d2]">TubeNotes</span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#1976d2] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={CWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-[#1976d2] text-white text-sm font-semibold hover:bg-[#1565c0] transition-colors"
          >
            Add to Chrome
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#1976d2]"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-gray-600 hover:text-[#1976d2]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center px-4 py-2 rounded-full bg-[#1976d2] text-white text-sm font-semibold hover:bg-[#1565c0]"
          >
            Add to Chrome
          </a>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Add Navbar to `app/page.tsx` temporarily to verify**

Replace `app/page.tsx` with:

```tsx
import Navbar from "@/app/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="pt-16 p-8 text-gray-400">Sections coming soon…</div>
    </main>
  );
}
```

- [ ] **Step 3: Check in browser**

Open `http://localhost:3000`. Expected:
- Blue "TubeNotes" logo and wordmark fixed at top
- Nav links visible on desktop; hamburger on mobile (resize window to verify toggle works)

- [ ] **Step 4: Commit**

```bash
git add app/components/Navbar.tsx app/page.tsx
git commit -m "feat: Navbar component with mobile hamburger"
```

---

## Task 4: Hero Component

**Files:**
- Create: `app/components/Hero.tsx`

- [ ] **Step 1: Create `app/components/Hero.tsx`**

```tsx
import Image from "next/image";
import { CWS_URL } from "@/app/lib/constants";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#e8f4fd] to-[#f0f7ff] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Copy */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1976d2] leading-tight mb-6">
            Stop wasting hours watching videos you could read in minutes.
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
            TubeNotes uses AI to instantly summarize any YouTube video — giving
            you the key ideas, a full outline, and action items without sitting
            through the whole thing.
          </p>
          <a
            href={CWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-full bg-[#1976d2] text-white font-bold text-base hover:bg-[#1565c0] transition-colors shadow-md"
          >
            Add to Chrome — It&apos;s Free
          </a>
        </div>

        {/* Screenshot */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="rounded-xl shadow-xl overflow-hidden border border-[#1976d2]/10 max-w-md w-full">
            <Image
              src="/ToolbarScreenshot.png"
              alt="TubeNotes extension panel on a YouTube page"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Hero to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser**

Open `http://localhost:3000`. Expected:
- Light blue gradient section with large headline in blue
- Screenshot image rendered beside the copy (stacks below on mobile)
- "Add to Chrome — It's Free" pill button

- [ ] **Step 4: Commit**

```bash
git add app/components/Hero.tsx app/page.tsx
git commit -m "feat: Hero section with gradient and screenshot"
```

---

## Task 5: Features Component

**Files:**
- Create: `app/components/Features.tsx`

- [ ] **Step 1: Create `app/components/Features.tsx`**

```tsx
import {
  DocumentTextIcon,
  ListBulletIcon,
  CheckCircleIcon,
  QuestionMarkCircleIcon,
  BookmarkIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    icon: DocumentTextIcon,
    name: "Summary",
    description: "Get the core message of any video in seconds",
  },
  {
    icon: ListBulletIcon,
    name: "Outline",
    description: "A structured breakdown of every major point — copy it with one click",
  },
  {
    icon: CheckCircleIcon,
    name: "Action Items",
    description: "Extract the to-dos and takeaways automatically",
  },
  {
    icon: QuestionMarkCircleIcon,
    name: "Questions",
    description: "Thought-provoking questions generated from the video content",
  },
  {
    icon: BookmarkIcon,
    name: "Bookmarks",
    description: "Save key moments from the transcript to revisit later",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    name: "Chat",
    description: "Ask follow-up questions about the video",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Everything you need from a video, without watching it
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-[#f0f7ff] rounded-xl p-6 flex flex-col items-start gap-3"
            >
              <feature.icon className="w-8 h-8 text-[#1976d2]" />
              <h3 className="font-semibold text-gray-900">{feature.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Features to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser**

Open `http://localhost:3000`. Expected:
- White section with "Everything you need…" heading
- 6 cards in a 3-column grid (2 columns on mobile) with blue Heroicons and descriptions

- [ ] **Step 4: Commit**

```bash
git add app/components/Features.tsx app/page.tsx
git commit -m "feat: Features section with Heroicons grid"
```

---

## Task 6: Audience Component

**Files:**
- Create: `app/components/Audience.tsx`

- [ ] **Step 1: Create `app/components/Audience.tsx`**

```tsx
const audiences = [
  {
    title: "Researchers & Students",
    description: "Get the key points fast without skimming hours of content",
  },
  {
    title: "Professionals",
    description: "Screen videos before committing your time",
  },
  {
    title: "Curious Learners",
    description: "Learn more by watching less",
  },
];

export default function Audience() {
  return (
    <section id="audience" className="bg-[#f0f7ff] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Who uses TubeNotes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="bg-white rounded-xl p-6 border-l-4 border-[#1976d2] shadow-sm"
            >
              <h3 className="font-bold text-[#1976d2] mb-2">{audience.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Audience to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser** — 3 blue-accented cards visible below Features.

- [ ] **Step 4: Commit**

```bash
git add app/components/Audience.tsx app/page.tsx
git commit -m "feat: Audience section with 3 callout blocks"
```

---

## Task 7: How It Works Component

**Files:**
- Create: `app/components/HowItWorks.tsx`

- [ ] **Step 1: Create `app/components/HowItWorks.tsx`**

```tsx
const steps = [
  {
    number: 1,
    title: "Install the extension",
    description: "Add TubeNotes to Chrome from the Web Store",
  },
  {
    number: 2,
    title: "Add your API key",
    description: "Paste in your OpenAI or Google AI API key in extension settings",
  },
  {
    number: 3,
    title: "Open any YouTube video",
    description: "A summary panel appears automatically — no extra steps needed",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
          Get started in 3 steps
        </h2>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="flex md:flex-1 items-start md:flex-col md:items-center md:text-center gap-4 md:gap-0 md:px-6">
              {/* Step number circle */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#1976d2] text-white flex items-center justify-center font-bold text-lg md:mb-4">
                {step.number}
              </div>

              {/* Content */}
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector (desktop only, not after last step) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Connector line (desktop) */}
        <div className="hidden md:flex items-center justify-center mt-[-52px] mb-8 pointer-events-none" aria-hidden="true">
          <div className="w-full max-w-2xl border-t-2 border-dashed border-[#1976d2]/30 mx-16" />
        </div>

        {/* Note */}
        <p className="mt-8 text-center text-sm text-gray-500 italic bg-[#f0f7ff] rounded-lg py-3 px-6 max-w-2xl mx-auto">
          Bring your own API key. No subscriptions, no usage limits beyond your own plan.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add HowItWorks to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";
import HowItWorks from "@/app/components/HowItWorks";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser** — 3 numbered steps visible with italic note beneath.

- [ ] **Step 4: Commit**

```bash
git add app/components/HowItWorks.tsx app/page.tsx
git commit -m "feat: How It Works section with 3-step flow"
```

---

## Task 8: CTA Banner Component

**Files:**
- Create: `app/components/CTABanner.tsx`

- [ ] **Step 1: Create `app/components/CTABanner.tsx`**

```tsx
import { CWS_URL } from "@/app/lib/constants";

export default function CTABanner() {
  return (
    <section id="get-started" className="bg-[#1976d2] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          Ready to save time on YouTube?
        </h2>
        <a
          href={CWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-3 rounded-full bg-white text-[#1976d2] font-bold text-base hover:bg-blue-50 transition-colors shadow-md"
        >
          Add to Chrome — It&apos;s Free
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add CTABanner to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";
import HowItWorks from "@/app/components/HowItWorks";
import CTABanner from "@/app/components/CTABanner";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
      <CTABanner />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser** — solid blue section with white pill button.

- [ ] **Step 4: Commit**

```bash
git add app/components/CTABanner.tsx app/page.tsx
git commit -m "feat: CTA Banner section"
```

---

## Task 9: Terms Component

**Files:**
- Create: `app/components/Terms.tsx`

- [ ] **Step 1: Create `app/components/Terms.tsx`**

```tsx
export default function Terms() {
  return (
    <section id="terms" className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
          Terms of Service &amp; Privacy Policy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Terms of Service */}
          <div>
            <h3 className="text-lg font-bold text-[#1976d2] mb-4">Terms of Service</h3>
            <p className="text-xs text-gray-500 mb-4">Last Updated: December 7, 2024</p>
            <p className="text-sm text-gray-600 mb-4">
              Welcome to TubeNotes! By using our Chrome extension (the &quot;Extension&quot;), you agree to the following terms:
            </p>
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Use at Your Own Risk</h4>
                <p>TubeNotes provides AI-generated summaries and outlines of YouTube videos. We make no guarantees about the accuracy, reliability, or suitability of the summaries provided. Use of the Extension is entirely at your own risk.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Data Processing</h4>
                <p>TubeNotes processes YouTube video transcripts by sending them to AI services such as ChatGPT, Google Gemini, and others for generating summaries. While TubeNotes itself does not store or transmit personal data, these external AI services may process the provided transcript data. All data, including summaries and user preferences, is stored locally on your computer.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">No Warranty</h4>
                <p>The Extension is provided &quot;as is&quot; without any warranties, express or implied. We disclaim all liability for any issues that arise from the use of TubeNotes.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">No Responsibility for Third-Party Content</h4>
                <p>TubeNotes operates independently of YouTube and is not affiliated with or endorsed by YouTube. We are not responsible for any content on YouTube or any actions taken by YouTube.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Changes to Terms</h4>
                <p>We may update these terms at any time. Continued use of the Extension after changes means you accept the revised terms.</p>
              </div>
            </div>
          </div>

          {/* Privacy Policy */}
          <div>
            <h3 className="text-lg font-bold text-[#1976d2] mb-4">Privacy Policy</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Limited Data Processing</h4>
                <p>TubeNotes does not collect, store, or share personal data. However, it does send transcript data to AI services such as ChatGPT, Google Gemini, and others to generate summaries. All information, including AI-generated summaries, is stored locally on your device.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Policy Changes</h4>
                <p>We may update this Privacy Policy periodically. Any changes will be reflected in the Extension.</p>
              </div>
              <p className="pt-2 text-gray-500 italic">
                By using TubeNotes, you acknowledge and agree to these terms and policies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Terms to `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";
import HowItWorks from "@/app/components/HowItWorks";
import CTABanner from "@/app/components/CTABanner";
import Terms from "@/app/components/Terms";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
      <CTABanner />
      <Terms />
    </main>
  );
}
```

- [ ] **Step 3: Check in browser** — gray section with two-column legal text (stacks on mobile).

- [ ] **Step 4: Commit**

```bash
git add app/components/Terms.tsx app/page.tsx
git commit -m "feat: Terms of Service and Privacy Policy section"
```

---

## Task 10: Footer Component + Final Assembly

**Files:**
- Create: `app/components/Footer.tsx`
- Modify: `app/page.tsx` (final version)

- [ ] **Step 1: Create `app/components/Footer.tsx`**

```tsx
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a2332] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© {year} TubeNotes</p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#terms" className="hover:text-gray-300 transition-colors">
            Terms of Service
          </a>
          <a href="#terms" className="hover:text-gray-300 transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Write final `app/page.tsx`**

```tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import Audience from "@/app/components/Audience";
import HowItWorks from "@/app/components/HowItWorks";
import CTABanner from "@/app/components/CTABanner";
import Terms from "@/app/components/Terms";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
      <CTABanner />
      <Terms />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 3: Full visual check in browser**

Open `http://localhost:3000`. Verify:
- All 8 sections render top to bottom
- Navbar stays fixed while scrolling
- Clicking nav links scrolls smoothly to the correct section
- All "Add to Chrome" buttons link to the CWS URL
- Page looks correct at mobile width (375px)
- Dark footer with copyright and Terms/Privacy links

- [ ] **Step 4: Commit**

```bash
git add app/components/Footer.tsx app/page.tsx
git commit -m "feat: Footer and final page assembly"
```

---

## Task 11: Build Verification

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: Build completes successfully. Output shows pages exported to `out/`. No TypeScript or ESLint errors.

- [ ] **Step 2: Verify static output**

Open `out/index.html` in a browser (open as a file, no server needed). Expected: Full page renders with all sections, styles, and images intact.

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete TubeNotes marketing website"
```
