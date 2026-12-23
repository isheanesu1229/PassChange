# PassChange

A clean, minimalist, zero-friction single-page directory that links directly to the official password-change and security settings pages of 32 popular online services.

## What It Does

Most platforms bury password settings several menus deep. **PassChange** skips the settings maze by putting verified, official links in one fast, distraction-free interface — completely client-side, with no login, no tracking cookies, and no backend.

### Features
- **32 Pre-loaded Services** across 4 categories:
  - **Social (9):** Instagram, Facebook, X (Twitter), TikTok, Snapchat, LinkedIn, Reddit, Pinterest, Discord
  - **Productivity (10):** Google (Gmail), Microsoft (Outlook), Apple ID, GitHub, Notion, Slack, Zoom, Dropbox, Trello, Adobe
  - **Entertainment (8):** Netflix, Spotify, YouTube, Twitch, Steam, PlayStation Network, Xbox, Epic Games
  - **Finance & Shopping (5):** PayPal, Amazon, eBay, Wise, Airbnb
- **Original Brand-Colored Logos:** Crisp inline SVGs using each service's authentic brand colors (with dark-mode-adaptive handling for naturally dark marks). Zero external CDN requests; works offline.
- **Direct Official Links:** Every card shows the destination domain for quick verification and opens the official security page in a new tab (`target="_blank" rel="noopener noreferrer"`), with a 1-line navigation hint when settings are nested.
- **Real-Time Search & Shortcuts:** Instant filtering by name, category, domain, instruction, or keywords. Press `/` to focus search, `G` to toggle the password generator, and `Esc` to close/clear.
- **Category Filter Pills:** Filter by `All`, `Social`, `Productivity`, `Entertainment`, or `Finance & Shopping` with live counts.
- **Session Rotation Tracker:** Lightweight `localStorage` checkboxes on each card to track updated accounts, live progress counter & bar, and a **Reset Progress** button.
- **Quick Password Generator:** Collapsible drawer powered by the Web Crypto API (`crypto.getRandomValues()` with unbiased rejection sampling), length slider (`8`–`64`), toggles for `A–Z`, `a–z`, `0–9`, `!@#$`, and `No ambiguous`, entropy/strength meter, and 1-click Copy.
- **High-Contrast Invert Toggle:** Strict monochrome UI (`#FFFFFF` / `#000000` with rounded edges) that cleanly inverts between light and dark modes.
- **Security Tips & Site Suggestions:** Dismissible best-practices banner and a client-side **Suggest a Missing Site** modal that generates a copyable JSON entry or email draft.

## Usage

No build step or server required. Open [`index.html`](index.html) directly in any modern browser, or host the three files on GitHub Pages, Netlify, Vercel, or any static web host.

## Adding a New Service

Append an object to the `<script id="services-data" type="application/json">` array inside [`index.html`](index.html):

```json
{
  "id": "protonmail",
  "name": "Proton Mail",
  "category": "Productivity",
  "url": "https://account.proton.me/u/0/mail/account-password",
  "instruction": "Account and password → Change password",
  "keywords": ["email", "privacy"]
}
```

Any service `id` without a built-in inline SVG automatically receives a clean monogram badge.

## Privacy

- Zero registration or login
- Zero cookies or analytics
- Password generation happens 100% locally in your browser
- Only your theme preference, dismissed banner state, and checked-account IDs are saved in `localStorage`

## Project Structure

- `index.html` — Page markup, generator drawer, modal, and JSON service data
- `styles.css` — Strict monochrome rounded design system and dark invert theme
- `app.js` — Inline brand-colored SVG logos, search/filter logic, session tracker, Web Crypto generator, and keyboard shortcuts
