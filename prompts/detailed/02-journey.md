# Prompt 02 — The journey (iteration 2) · Implementation

---

Iteration 2, task 1: turn `index.html` into the interactive "Road" journey. Re-read `AGENTS.md` (concept table, palette, constraints) and `docs/design.md` (wireframes, DD-05, DD-06).

**Setup**
- Download GSAP 3 core and ScrollTrigger (minified UMD builds from the official `gsap` npm package or gsap.com) into `assets/vendor/`.
  If you can't download, tell me exactly which files to put there and where to get them. Fill in the version and license in `THIRD_PARTY.md`.
- Load them with `defer` only on `index.html`.

**Scenes (original inline SVG and CSS only, no external images, no copyrighted characters or logos)**
- One continuous road crosses all 8 chapters. The **LK monogram coin** (burgundy circle, cream "LK") rolls along it. It rotates as it moves and squashes slightly on "landing" at each chapter.
- Draw simple layered, parallax-friendly scenes per chapter (background mountains, midground buildings or trees, foreground road):
  `start` morning sky and distant Almaty-style mountains · `school` steppe and a small school building · `kbtu` a city skyline and a large university building (generic, not the real KBTU logo) ·
  `courses` floating course cards above the road · `projects` a cinema screen showing mood emojis (MoodFlix) and event tickets with a QR pattern (AlmaPass) ·
  `hobbies` lilac evening with music notes, a small oven with a cake, a TV · `future` burgundy sunset with Italian cypress trees and a plane trail · `contact` a postcard with a stamp holding the contact form.
- The sky colour is interpolated across the journey: morning blue → day → lilac evening → burgundy sunset → night blue at the contact chapter.
- Text cards must stay readable on every sky colour, with contrast of at least 4.5:1.

**Behaviour**
- Use `gsap.matchMedia()` with 3 contexts:
  - **Desktop (≥ 900 px, motion OK):** pin the journey and scrub a horizontal timeline as the user scrolls vertically. Add parallax layers. Chapter cards reveal as they enter.
  - **Mobile (< 900 px, motion OK):** vertical layout. The road winds down the page and the coin follows it with ScrollTrigger. Use no horizontal scroll at all.
  - **Reduced motion:** no pinning, no scrub, no parallax. Show static stacked sections with the coin shown once in the hero.
- **Course collection (AC-07):** each completed course card "flies" into a small inventory when it comes into view. The counter uses `ui.coursesCollected` and goes 0 → 9 / 9.
  The counter is an `aria-live="polite"` region, but announce only at the end of the chapter so screen readers aren't spammed.
- **Chapter nav:** 8 buttons with `aria-label` from `ui.goToChapter`, an active state and `aria-current="step"`. Clicking one scrolls to the chapter (works in all 3 modes).
  The arrow keys and PageUp/PageDown move between chapters when focus isn't inside a form field.
- Switching language (`lk:langchange`) re-renders text without breaking ScrollTrigger. Call `ScrollTrigger.refresh()` after re-rendering.
- If GSAP fails to load, fall back to the reduced-motion layout. Nothing should be blank.
- Keep `index.html` and every JS file well under 1 MB, and aim for 60 fps. Animate only `transform` and `opacity`.

**Acceptance criteria:** AC-01 (still true), AC-05, AC-07, AC-12, FR-09, NFR-01 and NFR-03.

Show a short plan first and wait for my OK. When done, list how to test each AC at 360, 768 and 1280 px and with reduced motion emulated in DevTools.
Also suggest commit messages.
