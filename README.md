# InteractUp — "The Stage Is Yours."

A mobile-first, zero-build redesign of [InteractUp](https://interactup.in), built with plain HTML, CSS, and JavaScript for instant deployment on GitHub Pages. All copy, stats, initiative descriptions, forms, links, logo, and immersion photography are sourced directly from `https://interactup.in` and `https://interactup.in/immersion.html`.

## Problems Solved

1. **Navigation and information overload** — The original home page mixes 12+ header items, login/admin portals, 3D views, and long stacked blocks before a visitor finds what applies to them. This redesign trims navigation to **5 items** (`Explore`, `Speak`, `For Colleges`, `Live Projects`, `Join`) and lets visitors pick **Student**, **College**, **Company**, or **Founder** to immediately reorder the page around their goal.
2. **Dead or misleading flows** — Every button links to a real InteractUp destination (WhatsApp communities, partner enquiry prefill, Google Forms, LinkedIn, Instagram) or triggers a real client-side tool. Portal-only features (**Member Login**, **Streak Arena**, **Certificate Check**, **Event Gallery**, **Core Committee**) link honestly to `https://interactup.in` rather than faking authentication or admin screens.
3. **Browser resilience in the Speaker Booth** — Older browsers and privacy-focused devices often block microphone access or lack the Web Speech API. The redesigned 30-Second Speaker Booth starts the countdown timer first, reports clearly when mic/transcription is unavailable, and keeps a manual text area so anyone can still estimate pace (WPM) and filler-word counts.
4. **Slow loading and maintenance friction** — Removing heavy client-side frameworks, bundlers, and duplicated HTML copy into a single `data.js` file makes the site fast on mobile networks and simple for InteractUp volunteers to update.

## Design Decisions

- **Stage concept ("The stage is yours.")**: Deep warm-obsidian canvas (`#0a0908`) with a soft tungsten-amber spotlight (`rgba(242, 184, 75, 0.14)`) following the cursor or finger. When `prefers-reduced-motion: reduce` is enabled, the spotlight settles into a calm static overhead pool.
- **Typography**: `Fraunces` for editorial stage headlines, `Plus Jakarta Sans` for crisp readable body copy, and `JetBrains Mono` with tabular numerals strictly for timers, cost estimates, and metrics.
- **Restraint and clarity**: Unboxed metadata with typographic separators (`·`), single-level bordered panels, high-contrast amber-on-black primary actions, and no decorative status dots or cluttered pill rows.
- **Honest branding**: Reuses the real InteractUp logo (`assets/logo.png`) and images taken from `interactup.in/immersion.html` (`assets/immersion_2.jpg`, `assets/immersion_3.jpg`, `assets/immersion_5.jpg`).
- **Accessibility & mobile-first ergonomics**: Built from `360px` upward, minimum `44px` touch targets, skip link, keyboard-navigable tabs (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`), native `<dialog>` focus management with `Escape` close, native `<details>` FAQ accordions, `aria-live` announcements, and full `prefers-reduced-motion` support.

## Features

1. **Adaptive Hero & Audience Switcher** — Displays the exact community quote, `6,000+` members and `45+` campuses stats, and four audience buttons (`Student`, `College`, `Company`, `Founder`) that dynamically bring matching sections to the top and swap the primary call to action.
2. **All 13 Initiatives (`#explore`)** — Live text search, 4 category filters (`Soft Skills & Stage`, `Hard Skills & Careers`, `Execution & Startups`, `Wellness & Global`) plus `All (13)`, and an accessible detail modal with benefits and real registration links.
3. **Find Your Circle (`#circle`)** — The site's 3-question flow returning up to 3 matched initiatives, each with an explicit explanation of **why** it fits the selected answers.
4. **30-Second Speaker Booth (`#speak`)** — Random impromptu topic picker, 30-second countdown timer, live Web Audio API microphone waveform, Web Speech API live transcript, clear fallback messaging when unsupported or denied, WPM and filler-word counts labeled as **estimates**, summary copy button, and WhatsApp share link.
5. **Live Projects (`#projects`)** — Keyboard-accessible showcase for all 6 tracks (`Mystery Audit`, `Fixed Asset Audit`, `Stock Audit`, `Market & Youth Research`, `Campus Activation`, `Corporate Collaborations`) with track-specific prefilled WhatsApp enquiry links.
6. **For Colleges & New Delhi Immersion (`#colleges`)** — All 7 official chapter benefits, 4-stage pedagogy summary, real immersion photos, live cost estimator (`students [min 20] × days [2–7] × ₹3,000`, shown as **starting from**), and a validated proposal form that constructs a prefilled WhatsApp enquiry.
7. **Streak Simulator & LinkedIn Post Generator (`#streak`)** — Win/lose/reset simulation across the 6-rung ladder (`Bronze 2` to `Gold 1`) where a loss **pauses** progress and never resets, plus a 5-template LinkedIn post builder with a working copy button.
8. **Startup Launchpad & Mind Nutrients (`#launchpad`)** — Real guidelines and direct links to the Pitch Deck form and Mind Nutrients invite-only form.
9. **FAQ & Footer (`#faq`, `#join`)** — Native keyboard-friendly FAQ accordions, all official community/social links, and honest links to `https://interactup.in` for Member Login, Streak Arena, Certificate Check, Event Gallery, and Core Committee.

## Approach

1. **Audit live sources first** — Read `https://interactup.in`, its client data script, and `https://interactup.in/immersion.html` to extract real wording, 13 initiatives, 3 quiz questions, 6 live projects, 7 chapter benefits, FAQs, filler-word list, and verified URLs.
2. **Separate content from logic** — Store all copy, arrays, and external URLs in `data.js` (`window.INTERACTUP_DATA`), keeping `index.html`, `styles.css`, and `app.js` clean and easy to maintain.
3. **Build with progressive enhancement** — Every interactive tool uses standard browser APIs with clean fallbacks (e.g., manual transcript input in the Speaker Booth, clipboard fallback for older browsers, visible confirmation anchor link alongside WhatsApp proposal generation so popup blockers never drop leads).
4. **Verify responsively** — Check markup, CSS overflow, contrast, keyboard interaction, and every button flow at both `360px` mobile and desktop (`1280px–1440px`) viewports.

## Technologies

- **HTML5** (semantic landmarks, `<dialog>`, `<details>`, `<canvas>`, ARIA attributes)
- **CSS3** (custom properties, Flexbox `order` reordering, Grid, responsive media queries, `prefers-reduced-motion`)
- **Vanilla JavaScript (ES6+)** (DOM APIs via safe `textContent` builders, Web Speech API, Web Audio API, Clipboard API)
- **Typography**: Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Hosting**: Static deployment on GitHub Pages (no build step, no backend, no database)

> **Note on local preview config:** The workspace also includes a lightweight `vite.config.ts` copy hook so this static site can be previewed cleanly in hosted Node/Vite sandboxes. On GitHub Pages, simply serve the root directory directly (`index.html`, `styles.css`, `data.js`, `app.js`, and `assets/`).

## AI Tools Used

- Claude (Anthropic) was used to read the live site, write the build prompt, and test the finished site.
- Built with an AI coding assistant in Google AI Studio to audit the live site markup, structure `data.js`, draft semantic HTML/CSS/JS, and verify compilation and accessibility.
- No AI API calls, chatbots, or runtime LLM dependencies are included in the deployed website. All speaking estimates are deterministic browser-side calculations (word count, elapsed seconds, and regex filler-word matching).

## Deploy on GitHub Pages

1. Push `index.html`, `styles.css`, `data.js`, `app.js`, `README.md`, and the `assets/` folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Set **Source** to `Deploy from a branch`, select `main` and `/ (root)`, and click **Save**.
4. Your site will be live with zero build step.
