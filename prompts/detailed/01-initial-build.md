# Prompt 01 — Initial build (iteration 1) · paste into Claude Code exactly as written

> TSIS T4 asks you to "save the exact initial prompt and the first usable output". This file is that prompt.
> After Claude Code finishes, save the whole session (`/export`) as `docs/ai-transcripts/01-initial-build.md` and commit it.

---

You're helping me build iteration 1 of my personal website for a university Software Engineering assignment.

**Context. Read these files completely before writing any code:**
- `AGENTS.md`: project rules, constraints, structure and conventions (mandatory)
- `docs/requirements.md`: FR, NFR, user stories and acceptance criteria (AC) IDs
- `docs/design.md`: sitemap, wireframes, architecture, diagrams and design decisions
- `docs/content-privacy.md`: what may be published
- `content/en.js`, `content/ru.js`, `content/kk.js`: all site text (don't change the facts)

**Goal of iteration 1:** all content works in Kazakh, Russian and English, with no scroll animation yet, and is ready for a first deploy to InfinityFree.

**Build:**
1. `index.html`, `cv.html`, `privacy.html` and `404.html` with semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`) and UTF-8.
   Add a skip link, a meta viewport, a `noscript` message and a Content-Security-Policy `<meta>` (`default-src 'self'`, so no inline scripts and no inline `style` attributes).
   Each page has the same header: an "LK" monogram logo in a burgundy circle (inline SVG) linking home, nav links (Journey, Classic view, Privacy), a language switcher (ҚАЗ / RU / EN) made of real `?lang=` links, and a terminal button.
   The terminal button can be a placeholder that does nothing yet. Add the same footer to every page.
2. `assets/js/i18n.js` as described in design.md: language resolution order, `data-i18n`, `<html lang>`, title, meta description, switcher links that keep the current `#hash`, `aria-current` on the active language, and a `lk:langchange` event.
3. `assets/js/render.js`: render education, courses (3 groups), skills, projects, activities, hobbies, future path and privacy sections from `window.SITE_CONTENT` using DOM APIs and `textContent` only.
4. `cv.html` (classic view): every section from FR-03 to FR-08, in-page section links, and a print stylesheet.
5. `index.html` (journey): for now, the 8 chapters from AGENTS.md as stacked, full-height sections with ids `start` … `contact`.
   Include the hero (AC-01), a "Skip the journey" link to `cv.html` and a chapter nav. Leave clear hooks (classes, data attributes) for the GSAP animation that comes in iteration 2.
6. `assets/js/contact.js`: the postcard form (name, email, message) with an accessible error summary and per-field errors from `contact.form.errors`.
   Move focus to the first invalid field, apply length limits, and build a `mailto:` link with an encoded subject and body. Add a copy-email button. Use the form on both `index.html` (#contact) and `cv.html`.
7. `assets/css/base.css` (design tokens from AGENTS.md palette, typography, header, footer, focus styles, skip link, mobile-first responsive layout) and `cv.css`.
   For now, use a system font stack that renders Kazakh letters. Self-hosted fonts come later.
8. `.htaccess` exactly as in `docs/deploy.md`, and a `favicon.svg` with the LK monogram.

**Acceptance criteria for this iteration:** AC-01, AC-02, AC-03, AC-04, AC-06, AC-08, AC-09, AC-13 and AC-14. Also meet NFR-03, NFR-05 and NFR-07 where they apply.

**How to work:**
- First show me a short plan: the files in order, and anything in the docs you find unclear or contradictory. Wait for my OK.
- Then implement step by step. Don't add frameworks or packages and don't invent content.
- When done, tell me: the files created, how to run (`python -m http.server 8000`), which ACs you believe are met and how I can check each one by hand, any `TODO(Lina)` items, and a suggested commit message for each logical step.
