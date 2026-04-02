# TubeNotes Marketing Website — Spec

## Overview

A one-page marketing website for the TubeNotes Chrome extension.

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Deployment:** Static export (`next export`) — no backend required
- **Purpose:** Drive Chrome Web Store installs and provide legal pages

---

## Page Sections

Sections appear in this order, top to bottom.

---

### 1. Navbar

Fixed to top. Contains:

- TubeNotes logo + wordmark (left)
- Anchor nav links (center or right): Features · How It Works · Get Started · Terms
- "Add to Chrome" button (right) — links to Chrome Web Store listing
- Collapses to hamburger menu on mobile

---

### 2. Hero

Full-width section above the fold.

**Content:**

- Headline: "Stop wasting hours watching videos you could read in minutes."
- Subheading: "TubeNotes uses AI to instantly summarize any YouTube video — giving you the key ideas, a full outline, and action items without sitting through the whole thing."
- Primary CTA button: "Add to Chrome — It's Free" → Chrome Web Store link
- Visual: screenshot or mockup of the TubeNotes panel as it appears on a YouTube page (use `public/ToolbarScreenshot.jpg` as placeholders)

---

### 3. Features

Section ID: `features`

**Heading:** "Everything you need from a video, without watching it"

Display 6 feature cards in a responsive grid (2 columns on mobile, 3 on desktop):

| Feature      | Description                                                          |
| ------------ | -------------------------------------------------------------------- |
| Summary      | Get the core message of any video in seconds                         |
| Outline      | A structured breakdown of every major point — copy it with one click |
| Action Items | Extract the to-dos and takeaways automatically                       |
| Questions    | Thought-provoking questions generated from the video content         |
| Bookmarks    | Save key moments from the transcript to revisit later                |
| Chat         | Ask follow-up questions about the video                              |

Each card: icon (use a relevant Heroicon or similar) + feature name + description.

---

### 4. Who It's For

Section ID: `audience`

**Heading:** "Who uses TubeNotes"

3 callout blocks (horizontal row on desktop, stacked on mobile):

1. **Researchers & Students** — Get the key points fast without skimming hours of content
2. **Professionals** — Screen videos before committing your time
3. **Curious Learners** — Learn more by watching less

---

### 5. How It Works

Section ID: `how-it-works`

**Heading:** "Get started in 3 steps"

3-step visual flow:

1. **Install the extension** — Add TubeNotes to Chrome from the Web Store
2. **Add your API key** — Paste in your OpenAI or Google AI API key in extension settings
3. **Open any YouTube video** — A summary panel appears automatically — no extra steps needed

Note beneath steps: "Bring your own API key. No subscriptions, no usage limits beyond your own plan."

---

### 6. Get Started (CTA Banner)

Full-width banner section.

**Content:**

- Heading: "Ready to save time on YouTube?"
- CTA button: "Add to Chrome — It's Free" → Chrome Web Store link

---

### 7. Terms of Service & Privacy Policy

Section ID: `terms`

**Heading:** "Terms of Service & Privacy Policy"

Display the full text below, verbatim. Split into two subsections with subheadings.

---

#### Terms of Service

Last Updated: December 7, 2024

Welcome to TubeNotes! By using our Chrome extension (the "Extension"), you agree to the following terms:

**Use at Your Own Risk**
TubeNotes provides AI-generated summaries and outlines of YouTube videos. We make no guarantees about the accuracy, reliability, or suitability of the summaries provided. Use of the Extension is entirely at your own risk.

**Data Processing**
TubeNotes processes YouTube video transcripts by sending them to AI services such as ChatGPT, Google Gemini, and others for generating summaries. While TubeNotes itself does not store or transmit personal data, these external AI services may process the provided transcript data. All data, including summaries and user preferences, is stored locally on your computer.

**No Warranty**
The Extension is provided "as is" without any warranties, express or implied. We disclaim all liability for any issues that arise from the use of TubeNotes.

**No Responsibility for Third-Party Content**
TubeNotes operates independently of YouTube and is not affiliated with or endorsed by YouTube. We are not responsible for any content on YouTube or any actions taken by YouTube.

**Changes to Terms**
We may update these terms at any time. Continued use of the Extension after changes means you accept the revised terms.

---

#### Privacy Policy

**Limited Data Processing**
TubeNotes does not collect, store, or share personal data. However, it does send transcript data to AI services such as ChatGPT, Google Gemini, and others to generate summaries. All information, including AI-generated summaries, is stored locally on your device.

**Policy Changes**
We may update this Privacy Policy periodically. Any changes will be reflected in the Extension.

By using TubeNotes, you acknowledge and agree to these terms and policies.

---

### 8. Footer

- Copyright: "© [year] TubeNotes"
- Links: Terms of Service · Privacy Policy (both anchor to `#terms`)

---

## Design Notes

- **Primary color:** Match the extension's MUI primary blue (`#1976d2` or equivalent)
- **Typography:** Clean sans-serif (Inter or system font stack)
- **Responsive:** Mobile-first, all sections stack gracefully on small screens
- **Scroll behavior:** Smooth scroll to all anchor links
- **Dark mode:** Optional — match user system preference

---

## Assets

- `logo.png` / `logo.svg` — extension icon and logo
