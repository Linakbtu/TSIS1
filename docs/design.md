# T3 — Software design

## 1. Sitemap

```mermaid
flowchart TD
    H["index.html<br/>Journey (home)"] --> C1["#start"]
    H --> C2["#school"]
    H --> C3["#kbtu"]
    H --> C4["#courses"]
    H --> C5["#projects"]
    H --> C6["#hobbies"]
    H --> C7["#future"]
    H --> C8["#contact"]
    H <--> CV["cv.html<br/>Classic view"]
    H <--> P["privacy.html<br/>Privacy statement"]
    CV <--> P
    X["404.html<br/>Not found"] --> H
    X --> CV
    T(["LK terminal<br/>(dialog on every page)"]) -.-> H
    T -.-> CV
    T -.-> P
```

Every page has the same header: the LK logo (link home), Journey, Classic view, Privacy, the language switcher (ҚАЗ · РУС · ENG), a pause button for the marquee (home only) and a terminal button.
The footer repeats the main links.

## 2. Low-fidelity wireframes

These match the released Editorial Motion design (v1.0.0). The first wireframes, drawn before the design direction was chosen (sky gradient, mountains, hamburger menu), were replaced on 4 Dec 2026; see DD-07.

### Desktop (≥ 900 px): hero, then a pinned horizontal road while you scroll vertically

```
┌──────────────────────────────────────────────────────────────────────────┐
│ (LK)  Journey  Classic view  Privacy        (ҚАЗ)(РУС)(ENG)  (❚❚)  (>_)  │ header (sticky, opaque)
├──────────────────────────────────────────────────────────────────────────┤
│ (01) — INFORMATION SYSTEMS · KBTU · ALMATY                 ╭─ rotating ─╮ │
│ LINA                                                       │  (LK) badge│ │
│ KALDANOVA            ← giant display type, burgundy        ╰────────────╯ │
│ 3rd-year Information Systems student at KBTU                             │
│ intro text …                                                ( Start the  │
│ Skip the journey — show the classic view                      journey ↘ )│
│ Tip: arrow keys to move, ` opens the terminal                            │
│▓▓ ✦ Python ✦ Java ✦ Django ✦ Algorithms … marquee band (blue, tilted) ▓▓▓│
├──────────── pinned: vertical scroll moves the track sideways ────────────┤
│  02 ┌────────────┐  03 ┌────────────┐  04 ┌──┐┌──┐┌──┐  courses 3 / 9  │
│     │ School     │     │ KBTU       │     │✓ ││✓ ││  │  (HUD counter)  │
│     └────────────┘     └────────────┘     └──┘└──┘└──┘                  │
│ ════(LK)═══════════════════════════════════════════════ road ══════════ │ coin rolls along
│        ╭ 01 Start  02 School  03 KBTU  04 Courses … 08 Contact ╮        │ chapter nav (fixed)
└──────────────────────────────────────────────────────────────────────────┘
```

### Mobile (< 900 px): vertical road, everything stacked

```
┌──────────────────────────┐
│ (LK) (ҚАЗ)(РУС)(ENG)(❚❚)(>_)│ row 1: controls (one row at ≥ 360 px, D-17)
│ Journey Classic view Privacy│ row 2: nav
├──────────────────────────┤
│ (01) — INFORMATION …      │
│ LINA                      │
│ KALDANOVA                 │
│ role · intro              │
│ (Start the journey ↘)     │
│ ▓ marquee ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ │ road                    │
│(LK) ┌──────────────────┐  │ coin moves down the road
│ │   │ 02 School        │  │
│ │   └──────────────────┘  │
│ │   courses 3 / 9 (pill)  │ not sticky (D-15)
│ │   ┌──────────────────┐  │
│ │   │ ✓ course card    │  │
│ ⋮   ⋮                     │
│ │   ┌──────────────────┐  │
│ │   │ ✉ postcard form  │  │
├──────────────────────────┤
│ 01 02 03 04 05 06 07 08 ›│ chapter nav (fixed, scrolls sideways)
└──────────────────────────┘
```

### Classic view (all widths)

```
┌──────────────────────────────┐
│ header                       │
│ LK · Lina Kaldanova · role   │
│ Education · Courses · Skills │  in-page links
│ Projects · Activities · …    │
│ ── 01 Education ──────────── │
│ ── 02 Courses (3 groups) ─── │
│ ── 03 Skills ─────────────── │
│ ── 04 Projects (2 cards) ─── │
│ ── 05 Achievements & activities │
│ ── 06 Hobbies ────────────── │
│ ── 07 Future ─────────────── │
│ ── 08 Contact (form + links) │
│ footer · [Print]             │
└──────────────────────────────┘
```

## 3. Architecture

It's a **static client-side site** with no server code.
The browser loads HTML, then CSS, then the content files, then the JS components.

| Layer | Files | Responsibility |
|---|---|---|
| Content | `content/en.js`, `ru.js`, `kk.js` | All text as plain objects under `window.SITE_CONTENT[lang]`, with identical keys |
| i18n | `assets/js/i18n.js` | Resolve language (URL → localStorage → browser → en), apply `data-i18n`, set `lang`, title and meta, update switcher links, emit `lk:langchange` |
| Rendering | `assets/js/render.js` | Build lists (courses, projects, hobbies…) from content with DOM APIs (`textContent`) for the journey and classic view |
| Journey | `assets/js/journey.js` + GSAP | Pinned horizontal timeline on desktop, vertical on mobile, coin movement, sky colour, course counter, chapter nav, keyboard; disabled under reduced motion |
| Terminal | `assets/js/terminal.js` | Accessible dialog, command parser, output from content, history (↑/↓), command chips |
| Contact | `assets/js/contact.js` | Validation, error messages, focus management, `mailto:` builder, copy email |
| Bootstrap | `assets/js/main.js` | Starts the components the current page needs |
| Hosting | `.htaccess` | HTTPS redirect, `ErrorDocument 404`, UTF-8 charset, cache headers |

**Navigation:** a shared header and footer on every page, and in-page anchors (`#courses`) for chapters and sections.
The chapter nav uses buttons that scroll to each chapter.

**Language switching:** described above in the i18n row, and shown in the sequence diagram below.

**Storage:** only `localStorage['lk-lang']`. There are no cookies set by the site, no server storage and no database.

### Sequence diagram: switching language

```mermaid
sequenceDiagram
    actor V as Visitor
    participant S as Language switcher (link)
    participant B as Browser
    participant I as i18n.js
    participant C as SITE_CONTENT
    participant L as localStorage
    participant R as render.js / journey.js / terminal.js

    V->>S: clicks "ҚАЗ"
    S->>B: navigate to ?lang=kk (keeps #chapter)
    B->>I: DOMContentLoaded
    I->>I: resolve language: URL param "kk"
    I->>L: setItem("lk-lang", "kk")
    I->>C: get SITE_CONTENT.kk
    I->>B: set html lang="kk", title, meta description
    I->>B: fill every [data-i18n] element (textContent)
    I->>R: dispatch "lk:langchange" {lang: "kk"}
    R->>C: read lists for kk
    R->>B: re-render lists, counters, terminal labels
    B-->>V: page shown in Kazakh at the same chapter
```

### Component / class diagram

```mermaid
classDiagram
    class SiteContent {
        +en: Content
        +ru: Content
        +kk: Content
    }
    class I18n {
        +current: string
        +supported: string[]
        +resolve() string
        +set(lang) void
        +t(path, vars) string
        +apply(root) void
    }
    class Renderer {
        +renderCourses(el, content)
        +renderProjects(el, content)
        +renderHobbies(el, content)
        +renderActivities(el, content)
        +renderFuture(el, content)
    }
    class Journey {
        +init()
        +goTo(chapterId)
        +updateCounter(n)
        +destroy()
        -reducedMotion: boolean
    }
    class Terminal {
        +open()
        +close()
        +run(command)
        -history: string[]
        -commands: Map
    }
    class ContactForm {
        +validate() Error[]
        +buildMailto() string
        +copyEmail()
    }
    class Main {
        +boot(pageType)
    }
    Main --> I18n
    Main --> Renderer
    Main --> Journey
    Main --> Terminal
    Main --> ContactForm
    I18n --> SiteContent : reads
    Renderer --> I18n : t()
    Terminal --> I18n : t(), set()
    ContactForm --> I18n : t()
    Journey ..> I18n : listens to langchange event
```

## 4. Design decisions and trade-offs

**DD-01: Vanilla HTML/CSS/JS instead of React, Vue or a static site generator.**
- *Why:* InfinityFree serves static files easily, there's no build step to break, every file stays under 1 MB, and Lina can explain every line.
- *Trade-off:* there's no component framework, so the header is repeated in 4 HTML files and some DOM code is more verbose.
  The repetition is limited to 4 pages and checked in review.

**DD-02: Content in `content/*.js` files (`window.SITE_CONTENT`) instead of JSON loaded with `fetch()`.**
- *Why:* it works from a simple server and from file://, needs no extra network request, and avoids problems with the host's bot protection on background requests.
  It also keeps content separate from presentation.
- *Trade-off:* the files are JavaScript rather than pure data, so a syntax error breaks a language.
  `tools/check-i18n.js` catches this, along with missing keys.

**DD-03: Client-side language switching with `?lang=` instead of separate `/kk/`, `/ru/` and `/en/` folders.**
- *Why:* there's one copy of each page, the language survives across pages through localStorage, and the URLs are shareable.
- *Trade-off:* search engines mostly see the default language, and without JS no content is shown (only a `noscript` message).
  That's acceptable for a personal student site.

**DD-04: Mailto contact form instead of a PHP/SMTP form.**
- *Why:* PHP mail is effectively blocked on InfinityFree. An SMTP form would need a password stored on the server.
  Mailto stores no secrets and no visitor data.
- *Trade-off:* the visitor needs an email app. The copy-email button and the visible address cover visitors who don't have one.

**DD-05: GSAP ScrollTrigger instead of CSS-only scroll animations.**
- *Why:* it gives reliable pinning and a scrubbed horizontal timeline across browsers, plus `matchMedia` for desktop, mobile and reduced-motion variants.
- *Trade-off:* it adds a third-party dependency (about 100 kB) under the GSAP Standard License instead of MIT. The license is documented in `THIRD_PARTY.md`.

**DD-06: LK monogram coin as the main character instead of a photo or illustrated avatar.**
- *Why:* it protects privacy (no photo), is original (not a copy of a game character) and matches the brand colours.
- *Trade-off:* it feels less personal than a portrait. The hobbies and future chapters carry the personality instead.

**DD-07: Editorial Motion as the visual direction, instead of Night Road (cinematic) or Pixel Quest (game).**
- *How it was chosen:* three interactive mockups of the home page were made (2 Dec 2026), and Lina picked option C.
  The reference is in `docs/design-reference/editorial-motion.dc.html`.
- *Why:* it stays readable at every width and in all three languages (pixel fonts often lack Kazakh letters such as ә, қ, ң).
  It needs no large illustrated scenes, so it's lighter and faster, and it still feels distinctive through type, motion and micro-interactions.
- *Trade-off:* it's less playful than a game-style site. The very large display type also needs fluid sizing so long Kazakh and Russian words don't overflow.
  Some effects (cursor follower, magnetic buttons, tilt) don't exist on touch devices, so mobile relies on reveals and the vertical road.

**DD-08: Terminal command names stay in English in all three languages, instead of translated commands.**
- *Why:* commands such as `help`, `courses` and `lang kk` are syntax the visitor types, like shell commands or code.
  One command set works in kk, ru and en. It's easy to document and test (TC-12), and switching language never changes what you type.
  Everything the terminal *says* comes from `content/*.js` in the current language: the `help` descriptions, all command output, the welcome and error messages, and the labels of the dialog, input and chip row.
- *Trade-off:* a visitor who doesn't read Latin script sees English words on the chips and in the `help` list.
  The translated description next to each command explains it, and the clickable chips mean nobody has to type or remember a command.
  The greeting easter egg also accepts `сәлем` and `привет`.
- *Contrast change:* the brief asked for a burgundy prompt on the dark-blue terminal. Burgundy `#7A1F3D` text on blue `#1E3A6E` measured **1.11:1** (WCAG relative-luminance formula), far below 4.5:1.
  So the prompt is now cream text on a burgundy pill, **9.35:1**. It keeps the burgundy accent and is readable.
  Other pairs in the terminal: cream text on blue **10.36:1**; echoed prompt, `help` command names and the focus ring in lilac on blue **5.09:1**.

**DD-09: Load order for speed: text first, GSAP on demand, no-JS shell hidden (A-04, 4 Dec 2026).**
- *What:* `main.js` renders all text before anything else. GSAP core + ScrollTrigger are no longer `<script>` tags: `journey.js` adds them after the first paint (gsap first, ScrollTrigger in its `onload`) and then builds the pinned or flow mode. With `prefers-reduced-motion: reduce` they're not loaded at all (static mode); if that setting is switched off later, they load then. `html.is-pinned` is set at once on desktop, so the layout doesn't jump while GSAP loads, and the static layout stays the fallback if loading fails. The contact form, the terminal (and its stylesheet) and the print button start in `requestIdleCallback` (with a `setTimeout` fallback). Header and nav are measured after the first paint, except for a `#hash` deep link, which still jumps before it. Until the text is rendered, the page shell is `visibility: hidden` (D-18), with a 3-second CSS safety net.
- *Why:* Lighthouse mobile showed that the first text waited for every deferred script, including 118 kB of GSAP that only animates (LCP 4.1 s), and that painting the empty shell caused a large layout shift. Median Performance went from 62 to 87–88 (A-04).
- *Not done, on purpose:*
  - **No font preload.** All five fonts use `font-display: swap`, so text never waits for them, and Lighthouse reported no font issue. Which file the intro needs (Latin, Cyrillic or Cyrillic Extended) depends on the language, which is only known in JS, so a static preload would often fetch the wrong file.
  - **No per-language content loading** (saves about 33 kB): it would make the terminal's `lang` command wait for a download (Lina, 4 Dec 2026).
  - **No GSAP-free flow mode yet** (step 1b): only if the score had stayed below 85.
- *Also:* gzip through `mod_deflate` in `.htaccess` (harmless if the host ignores it). Minification happens only in the release step (`node tools/build-release.js` → `release/site/`), with no dependencies; the source files stay readable and the GSAP and OFL license headers stay untouched.
- *Trade-off:* on desktop the pinned road starts a moment after the text appears instead of at the same time. The cursor follower and magnetic buttons also start once GSAP is in. Without any JS the page shows only the header and the message.

## 5. Reuse and licensing

| Reused component | License | Where |
|---|---|---|
| GSAP core + ScrollTrigger | GSAP Standard "No Charge" License | `assets/vendor/` |
| Web fonts (chosen during implementation) | SIL OFL 1.1 | `assets/fonts/` |

Everything else is written for this project. See `THIRD_PARTY.md`.
