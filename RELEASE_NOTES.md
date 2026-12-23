# PassChange v1.0.0 — Release Notes

## Overview

Initial release of **PassChange**, a minimalist, zero-tracking, single-page directory linking directly to the official password-change pages of 32 popular online services.

## Highlights

- **32 Verified Official Services:** Covers Social (9), Productivity (10), Entertainment (8), and Finance & Shopping (5), with destination domains shown on every card and short navigation hints for nested settings.
- **Authentic Brand-Colored Inline SVGs:** Every logo renders offline with original brand colors (multi-color gradients for Instagram, Google, Microsoft, Slack, TikTok, PayPal, Amazon, eBay, and Netflix; high-contrast badges for Snapchat and Wise) and adapts automatically for dark mode.
- **Rounded Monochrome UI:** Clean black-and-white interface (`#FFFFFF` / `#000000` with `#F5F5F5` / `#1A1A1A` hover states), rounded card and control edges, `Inter` + `JetBrains Mono` typography, and an instant high-contrast dark invert toggle.
- **Zero-Friction Client-Side Tools:**
  - Real-time search bar (`/` shortcut) and category filter pills with live counts
  - `localStorage` session rotation tracker with progress bar and **Reset Progress** button
  - Built-in Web Crypto API password generator (`G` shortcut) with length slider (`8`–`64`), character set toggles, ambiguity filter, entropy meter, and 1-click Copy
  - Dismissible security tips banner and a **Suggest a Missing Site** modal with live JSON preview and email draft support

## Privacy & Security

- No backend, no login, no analytics, and no tracking cookies
- All external links open safely in a new tab with `rel="noopener noreferrer"`
- All generated passwords are created locally using `crypto.getRandomValues()` with unbiased rejection sampling
