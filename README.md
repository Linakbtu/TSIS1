# Lina Kaldanova — personal website

Personal website of Lina Kaldanova, a 3rd-year Information Systems student at Kazakh-British Technical University (KBTU).
It was built for the KBTU Software Engineering assignment TSIS #01 using a documented vibe-coding workflow with Claude Code.

- **Live site:** https://lina-portfolio.freedev.app
- **Languages:** Қазақша · Русский · English
- **Concept:** "The Road". The home page is a scroll-driven journey from school in Kaskelen to KBTU and on to a future master's degree in Italy.
  It has a hidden terminal (press `` ` ``) and a classic, animation-free view.

## Features

- An interactive journey page in 8 chapters, built with GSAP ScrollTrigger, with original SVG artwork (the LK monogram, the rolling LK coin, a rotating badge and the 404 page's road scene)
- A classic view (`cv.html`) with the same content: accessible and printable
- Full Kazakh, Russian and English versions, switchable on every page and remembered across pages
- The "LK terminal", which shows the site content as text commands
- A contact "postcard" form with validation that opens the visitor's email app (no server, no stored data)
- A reduced-motion mode, keyboard navigation and a responsive layout from 360 px wide

## Tech

HTML5, CSS and vanilla JavaScript, with no build step. GSAP 3 (core + ScrollTrigger) is self-hosted.
It's hosted on InfinityFree. See `docs/design.md` for the architecture and design decisions.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Checks

```bash
node tools/check-i18n.js    # same keys in kk/ru/en, no empty strings
node tools/check-sizes.js   # InfinityFree file size limits
```

Manual and automated test cases, with results, are in `docs/testing.md`.

## Project structure

See `AGENTS.md` → "File structure".

## Deploy

See `docs/deploy.md`. Upload only the public files (`index.html`, `cv.html`, `privacy.html`, `404.html`, `.htaccess`, `assets/`, `content/`) to `htdocs/`.

## AI use

This site was generated and refined with Claude Code from the requirements and design in `docs/`.
The exact prompts are in `prompts/`. The log of AI exchanges (tool, model, date, what was accepted or changed) is in `docs/ai-log.md`.
Every generated file was reviewed by the author.

## License

Code: MIT (see `LICENSE`). Personal text content in `content/` © 2026 Lina Kaldanova, all rights reserved.
Third-party components are listed in `THIRD_PARTY.md`.
