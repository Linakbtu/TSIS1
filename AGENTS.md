# AGENTS.md — instructions for AI coding agents

Personal website of **Lina Kaldanova**, a 3rd-year Information Systems student at KBTU.
It's built for the KBTU Software Engineering assignment **TSIS #01**, due **6 December 2026, 23:59**.
Every requirement, design choice, claim and line of code must be traceable and explainable. Lina owns all of it.

## Concept: "The Road", in the Editorial Motion style

Lina chose this visual direction on 2 Dec 2026 from three explored options (A Night Road, B Pixel Quest, C Editorial Motion).
**Visual reference:** `docs/design-reference/editorial-motion.dc.html`.
It's a design mockup, not production code. Its `{{ }}` holes, `<x-dc>`, `<sc-for>` and `DCLogic` belong to the mockup tool.
Match its look (layout, type, colours, borders, shadows, motion), but rebuild it with the site's own HTML, CSS, JS and `content/*.js` text.

**Look:** an Awwwards-style editorial page. Cream background, giant tight display type, 1.5 px ink outlines, hard offset shadows,
and burgundy / blue / lilac accents. The fonts are **Inter Tight 800** (display) and **Inter** (body), both self-hosted with Cyrillic Extended.

**Home page (`index.html`), in order:**

| # | Section id | What it looks like | Content |
|---|---|---|---|
| 1 | `start` | Hero: a kicker line "(01) — Information Systems · KBTU · Almaty". A giant two-line name (first name ink, surname burgundy) slides up out of masked lines. A slowly rotating circular-text badge has "LK" in the centre. Below are the intro and a round burgundy "Start the journey ↘" button. | `hero` |
| — | marquee band | A full-width blue band tilted −1.2° with an endless ticker: skills and completed course names separated by ✦ | `skills`, `courses.completed` |
| 2–7 | `school` `kbtu` `courses` `projects` `hobbies` `future` | **The road:** on desktop, vertical scroll moves a pinned horizontal track of 6 large chapter panels. Each panel has a huge outlined chapter number (02…07), a place label, a title, text and outlined cards with offset shadows. A thin progress "road" runs along the bottom, and the burgundy **LK coin** rolls along it to show progress. The courses panel has a "Courses collected 0 → 9 / 9" counter. | `education.school` + `activities`, `education.university`, `courses` + `skills`, `projects`, `hobbies`, `future` |
| 8 | `contact` | A big headline and the postcard form as an outlined card with a stamp; the submit button is magnetic | `contact` |

**Interactions** (all off under `prefers-reduced-motion`; pointer effects only for `(hover: hover) and (pointer: fine)`):
- A cursor follower: a lilac circle (`mix-blend-mode: multiply`) follows the pointer and grows over cards and links. **Keep the native cursor visible.**
- Magnetic buttons (the hero CTA and the form submit) pull slightly toward the pointer.
- Card tilt on hover, with the offset shadow turning lilac.
- Masked slide-up reveal for big headings as they enter the viewport.
- The rotating badge and the marquee run continuously, and both pause under reduced motion.
- Chapter nav: 8 buttons plus the arrow keys and PageUp/PageDown.

On mobile (< 900 px) there's no horizontal pinning. Chapters stack vertically, the road becomes a vertical line on the left with the coin moving down it, and the name size is fluid (`clamp()`), so «КАЛДАНОВА» never overflows.

The **LK terminal** (`` ` `` key or header button) prints site content in the current language.
The **classic view** (`cv.html`) uses the same visual language (type, outlines, cards) but has no motion and is printable.

## Read these first (context)

1. `docs/requirements.md`: FR-xx, NFR-xx, USxx and AC-xx IDs. **This is the source of truth.**
2. `docs/design.md`: sitemap, wireframes, architecture, diagrams and design decisions.
3. `docs/content-privacy.md`: what may be published (public / private / omitted).
4. `content/en.js`, `content/ru.js`, `content/kk.js`: **all visitor-facing text.**

## Hard constraints

- **Static site only.** Use HTML5, CSS and vanilla JavaScript loaded as classic `<script defer>` files, with no ES modules.
  The site must also work from a simple static server. There's no build step, no framework, no npm runtime dependencies, no PHP, no database and no login.
- **Hosting is InfinityFree.** Each `.html`/`.js` file must be **under 1 MB** or the host deletes it. Other files must be under 10 MB and `.htaccess` under 10 kB.
  Aim for a whole site under 2 MB.
- **Third-party code** is only GSAP core + ScrollTrigger, **self-hosted** in `assets/vendor/`. Record the version and license in `THIRD_PARTY.md`. Don't use a CDN at runtime.
- **Fonts** are self-hosted `.woff2` under the SIL Open Font License and must render the Kazakh letters
  `Ә ә Ғ ғ Қ қ Ң ң Ө ө Ұ ұ Ү ү Һ һ І і`. Check this visually. If a font fails, choose another one.
- **Languages are kk, ru and en.** All three content files have **identical keys**.
  Never hardcode visible text in HTML or JS. Use `data-i18n="path.to.key"` or render from `window.SITE_CONTENT`.
- **Never invent facts about Lina.** If something is missing, add `TODO(Lina): ...` in a comment and tell her.
  Don't use lorem ipsum, fake achievements, fake testimonials or fake stats.
- **No copyrighted characters, logos or brand art.** That means no Marvel imagery, no KBTU logo and no game sprites. All illustrations are original inline SVG or CSS.
- **Privacy:** don't add analytics, trackers, external embeds, the student ID, teammates' names, a phone number or an address.
- **Accessibility target is WCAG 2.1 AA.** The site must be fully usable by keyboard with a visible focus style.
  It must have a skip link, `alt` text or `aria-hidden` on decorative SVG, and text contrast of at least 4.5:1.
- **`prefers-reduced-motion: reduce`** turns off scroll pinning and scroll-linked animation. The journey then shows as stacked, readable sections.

## File structure (target)

```
/
├── index.html          # Journey (home)
├── cv.html             # Classic view: same content, plain layout, printable
├── privacy.html        # Privacy statement
├── 404.html            # Not-found page (ErrorDocument)
├── .htaccess           # HTTPS redirect, 404, charset, caching (< 10 kB)
├── assets/
│   ├── css/            # base.css (tokens, layout, header), journey.css, cv.css, terminal.css
│   ├── js/             # i18n.js, render.js, journey.js, terminal.js, contact.js, main.js
│   ├── img/            # favicon.svg, og image (optional)
│   ├── fonts/          # self-hosted woff2 + OFL license files
│   └── vendor/         # gsap.min.js, ScrollTrigger.min.js
├── content/            # en.js, ru.js, kk.js
├── tools/              # check-i18n.js, check-sizes.js (Node, dev only, not deployed)
├── docs/               # requirements, design, privacy, testing, deploy, AI log
├── prompts/            # prompts Lina sends to Claude Code (evidence)
├── README.md  AGENTS.md  CLAUDE.md  THIRD_PARTY.md  LICENSE
```

## Commands

- **Preview locally:** `python -m http.server 8000`, then open http://localhost:8000. `npx serve .` also works.
- **Check translations:** `node tools/check-i18n.js`. All three languages must have the same keys and no empty strings.
- **Check file sizes:** `node tools/check-sizes.js`. It fails if any HTML/JS file is ≥ 1 MB or another file is ≥ 10 MB.
- **Validate HTML:** use https://validator.w3.org/nu/ (by URL after deploy, or by file upload).
- **Audit:** in Chrome DevTools, run Lighthouse in mobile and desktop modes. Targets: Accessibility ≥ 90, Performance ≥ 85, Best Practices ≥ 90.

## Conventions

- **Language resolution order:** `?lang=` URL parameter, then `localStorage['lk-lang']`, then `navigator.language`, then `en`.
  The switcher uses real links (`?lang=kk`), so it works without JS and can be tested.
  On switch, update `<html lang>`, `<title>`, `<meta name="description">` and every `data-i18n` node, and keep the current chapter.
- **Rendering:** use `textContent` or DOM APIs. **Never put content into `innerHTML`.**
- **CSS:** design tokens live as custom properties in `base.css`. Build mobile-first, with BEM-like class names and no `!important` outside utility classes.
- **JS:** the only globals are `window.SITE_CONTENT` and `window.LK`. Use small functions and add a short comment on each file's purpose.
- **External links** use `target="_blank" rel="noopener noreferrer"` plus visually hidden text from `ui.externalLink`.
- **Commits** are small and use Conventional Commits that reference IDs, for example `feat(i18n): language switcher on all pages (FR-02, AC-02)`.

## Palette

| Token | Value | Use |
|---|---|---|
| `--burgundy` | `#7A1F3D` | primary, monogram, buttons |
| `--blue` | `#1E3A6E` | headings, night sky |
| `--lilac` | `#B9A6E0` | accents, evening sky (not for body text on light background) |
| `--cream` | `#FBF6F0` | page background |
| `--ink` | `#1F1A24` | body text, outlines, offset shadows |
| `--muted` | `#3A3342` | secondary text |

Verify contrast for every text/background pair you use.

## Definition of done (every task)

- The change meets the AC IDs listed in the prompt.
- It works in **kk, ru and en**, and `node tools/check-i18n.js` passes (once that script exists).
- It works at **360 px, 768 px and 1280 px** widths, with no horizontal page scroll except the journey track on desktop.
- It's keyboard reachable, has a visible focus style and gives no console errors.
- Reduced motion still shows all content.
- Report what you changed, which ACs you think are met, and what Lina should check by hand.

## Do not

- Add packages, frameworks, bundlers or TypeScript.
- Delete or rewrite `docs/` or `prompts/` unless asked.
- Commit secrets, `.env` files, passwords or InfinityFree credentials.
- Change facts in `content/*.js` without saying so explicitly in your summary.
