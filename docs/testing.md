# T6 — Testing, security and quality

Fill in the **Result** and **Evidence** columns as you test.
Use screenshots named `evidence/TC-xx.png`, or Lighthouse reports.

## 1. Test cases (at least 12 required, 18 planned)

| ID | Area | Steps | Expected result | Result | Evidence |
|---|---|---|---|---|---|
| TC-01 | First screen | Open `/` at 1280 px and at 360 px | Name, role, intro and language switcher are visible without scrolling | | |
| TC-02 | Language switching | On each page (index, cv, privacy, 404) switch EN → ҚАЗ → RU | All visible text, `<title>`, meta description, `og:title`/`og:description` and `<html lang>` change; nothing is left untranslated. Known limit: OG tags are set by JS, so link previews (crawlers without JS) always show the English defaults | | |
| TC-03 | Language persistence | Choose RU, open cv.html, reload, open privacy.html | Russian stays | | |
| TC-04 | Kazakh characters | Look at text containing ӘҒҚҢӨҰҮҺІ on the deployed site | All letters render in the chosen font, with no boxes or fallback mix | | |
| TC-05 | Navigation | From every page, reach Journey, Classic view and Privacy; use the chapter nav | Every link works, with no 404s | | |
| TC-06 | Skip the journey | Click "Skip the journey" | cv.html opens with all sections | | |
| TC-07 | Reduced motion | Turn on reduced motion (DevTools → Rendering → Emulate prefers-reduced-motion) and open `/` | No pinning or scroll animation; all chapters are readable | | |
| TC-08 | Course counter | Scroll through the courses chapter | The counter rises to 9 / 9 | | |
| TC-09 | Projects | Open the projects chapter and click the AlmaPass link | Status, stack and role are shown; the link opens GitHub in a new tab; MoodFlix shows a "no link" note | | |
| TC-10 | Form validation | Submit an empty form, then `abc` as the email, then a 5-character message | Errors per field in the current language; focus goes to the first invalid field | | |
| TC-11 | Form success | Fill in valid data and submit | The email app opens with the address, subject and body filled in | | |
| TC-12 | Terminal | Press `` ` ``, type `help`, `courses`, `lang kk`, `exit`, then press Esc | The dialog opens with focus in the input; output is in the current language; `lang kk` switches the site; Esc closes and returns focus | | |
| TC-13 | Keyboard only | Tab through every page without a mouse | Visible focus everywhere; the skip link works; no keyboard traps | | |
| TC-14 | Responsive | Check at 360, 768, 1280 and 1920 px plus a real phone | No horizontal page scroll (except the desktop journey track); text ≥ 16 px; buttons ≥ 44 px | | |
| TC-15 | Browsers | Check Chrome, Firefox, Edge and Safari on iOS (or a friend's iPhone) | Works in all; note any differences | | |
| TC-16 | Error handling | Open `/does-not-exist` on the deployed site; disable JS and open `/` | The 404 page appears in the saved language; without JS a `noscript` message with the email is shown | | |
| TC-17 | HTTPS | Open `http://<subdomain>` | It redirects to `https://`; the padlock shows; no mixed-content warnings | | |
| TC-18 | Deployed assets | Open the deployed site with DevTools → Network | All files load with 200 status; no requests to third-party domains; total weight < 1.5 MB | | |

## 2. Automated checks

| Check | Tool | Target | Result | Evidence |
|---|---|---|---|---|
| A-01 | `node tools/check-i18n.js` | 0 missing keys, 0 empty strings | | |
| A-02 | `node tools/check-sizes.js` | All HTML/JS < 1 MB | | |
| A-03 | W3C Nu HTML Checker (validator.w3.org/nu) on 4 pages | 0 errors | | |
| A-04 | Lighthouse, mobile, on `/` and `/cv.html` | Perf ≥ 85, A11y ≥ 90, BP ≥ 90, SEO ≥ 90 | | |
| A-05 | WAVE (wave.webaim.org) or the axe DevTools extension | 0 errors | | |
| A-06 | W3C Link Checker (validator.w3.org/checklink) | 0 broken links | | |
| A-07 | `grep -rn "innerHTML" assets/js` | No content inserted with innerHTML | | |

## 3. Manual user test with another person

- **Tester** (first name only, or "Classmate A"): TODO · **Date:** TODO · **Device:** TODO
- **Tasks given:** (1) find which courses Lina takes now, (2) switch to Kazakh, (3) find AlmaPass on GitHub, (4) send Lina a message, (5) open the terminal and type help.
- **Observations, quotes and time per task:** TODO

## 4. Requirements traceability

| AC | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-01 | TC-01 | |
| AC-02 | FR-02 | TC-02, TC-04 | |
| AC-03 | FR-02 | TC-03 | |
| AC-04 | FR-10 | TC-06 | |
| AC-05 | FR-09, NFR-03 | TC-07 | |
| AC-06 | FR-05 | TC-09 | |
| AC-07 | FR-09, FR-04 | TC-08 | |
| AC-08 | FR-08, NFR-05 | TC-10 | |
| AC-09 | FR-08 | TC-11 | |
| AC-10 | FR-11, NFR-03 | TC-12, TC-13 | |
| AC-11 | FR-11, FR-02 | TC-12 | |
| AC-12 | NFR-01 | TC-14 | |
| AC-13 | FR-08, NFR-04 | TC-02 (privacy page), A-03 | |
| AC-14 | FR-12 | TC-16 | |
| — | NFR-05 | TC-17, A-07 | |
| — | NFR-06 | TC-18, A-02, A-04 | |
| — | NFR-07 | A-01 | |
| — | NFR-08 | TC-15, TC-16 | |

## 5. Defects found and fixed

| ID | Found by (test / person / AI review) | Description | Fix (commit) | Re-tested |
|---|---|---|---|---|
| D-01 | Manual test, Lina (Safari, 1440 px) | Journey panels 02–07: content sat at the top of the pinned area, bottom half empty. Cause: pinned panels used `align-items: flex-start` and filled the whole track height. | Panels are a one-row grid with `align-content: safe center` (centred between header and road, never pushed above the top on short screens; too-tall content still falls back to the stacked road). `journey.css` — commit: `fix(journey): centre pinned panels, header pause button, desktop road line, h4 spacing, nav clearance, courses layout (D-01…D-05)` | Chrome 1280×720 / 1440×790, kk/ru/en: equal space above and below content in all 6 panels. Safari: Lina to re-test |
| D-02 | Manual test, Lina (Safari, 1440 px) | "Pause animation" button cut off at the right edge ("Pause animat"). Cause: it was a full-width block button pushed right with `margin-left: auto` inside the full-bleed marquee band, which clips overflow (`overflow: clip`). Its position depended on how the engine sizes block-level buttons, and anything extra was clipped instead of wrapping. Not reproducible in Chrome (button ended 16 px from the edge). | Moved into the header next to the terminal button as a 44×44 icon button (accessible name and tooltip from `ui.pauseMotion` / `ui.playMotion`), laid out by the header's flexbox. `index.html`, `journey.css`, `journey.js` — same commit | Chrome 360 / 768 / 1440 px: fully inside the viewport, no overlap; hidden under reduced motion. Safari: Lina to re-test |
| D-03 | Manual test, Lina (Safari, 1440 px) | Thin black vertical line along the left edge of the pinned road (visible at chapter 07). Cause: pinned panels had a 1.5 px `border-left` separator; when a panel is scrolled into place its border sits exactly at the screen's left edge. Also, the mobile vertical road line was shown on desktop in the static (reduced-motion) layout. | Removed the pinned panel separators. The vertical road line + coin are hidden at ≥ 900 px except as the horizontal line in pinned mode. `journey.css` — same commit | Chrome 1440 px pinned (chapter 07) and 1440 px reduced motion: no vertical line; 360 / 768 px: vertical road still shown |
| D-04 | Manual test, Lina (Safari, 1440 px) | (a) Empty band above titles of the "Achievements and activities" cards. Cause: those titles are `h4` and `base.css` reset only h1–h3, so h4 kept the browser's default ~1.33em top margin. (b) Fixed chapter nav overlapped content. Cause: the space reserved for the nav was a guessed constant (`--road-foot: 8.5rem`, `--nav-h`), not the nav's real height, which varies by browser, font and zoom. | (a) `h4` reset in `base.css`. (b) `journey.js` measures the nav (`--nav-space`) on load/resize; the pinned track ends above the road line + nav, the page has matching bottom padding, and `scroll-padding` keeps focused/linked elements clear of the header and nav. Same commit | Chrome: h4 margin-top 0; card bottoms above the nav in all panels at 1280×720 and 1440×790 (kk/ru/en); body padding = measured nav height at 360 / 768 / 1440 px |
| D-05 | Manual test, Lina (Safari, 1440 px) | Chapter 04: completed-course cards 6–9 cut off and never visible; counter stopped at 5 / 9. Cause: the courses panel's width depended on the browser computing the max-content width of three nested flex rows whose middle items could shrink (`flex-shrink: 1` + `min-width: 0`), inside a panel that clips overflow. Chrome sized it correctly (4113 px), but Safari/WebKit produced a narrower panel, so cards 6–9 were clipped. The counter HUD hides once the panel has passed, so it looked stuck at 5. Safari diagnosis is from the code: WebKit automation was unavailable for this run. | Every pinned row (panel, body, row, card list) is now a one-row CSS grid of `max-content` columns with explicit card widths, so panel width is the plain sum of card widths in every engine. Safety net: when the visitor scrolls past the whole courses chapter, any card not yet counted is collected. Same commit | Chrome 1280×720 and 1440×790 in kk, ru, en: counter rises 0→9 within chapter 04 from the card triggers; all 9 cards plus "Studying now" and "Next semester" are fully visible above the nav at some point. Safari: Lina to re-test |
| D-06 | Manual test, Lina (Chrome, MacBook trackpad) | Pinned track: chapters wider than the screen (02 School, 04 Courses) could not be fully seen. → / PageDown (and ↓ in pinned mode) jumped from the start of 02 straight to the start of 03 (same 04 → 05), skipping the right part. A two-finger horizontal swipe did not move the track; Chrome ran its "swipe back" navigation instead. Cause: `onKey()` in `journey.js` sent ArrowRight/PageDown and pinned ArrowDown/ArrowUp to `step()`, which always goes to the next chapter's start. The track only reacts to vertical scroll and the road clips overflow, so nothing used a horizontal gesture and Chrome treated it as an overscroll, i.e. "go back". | ↑/↓ are no longer intercepted (native scrolling moves the track). In pinned mode, →/PageDown and ←/PageUp move by stops: inside a panel wider than the screen, about 80 % of the screen width at a time until its right edge is visible, then to the next chapter; backwards the same, entering the previous panel at its right end. A non-passive `wheel` listener on the road turns mostly-horizontal gestures (deltaX, Shift+wheel) into vertical page scroll 1:1 and calls `preventDefault` only for those. `overscroll-behavior-x: none` on html/body in pinned mode. Right-edge fade + "→" cue (aria-hidden, paused by the pause button, off under reduced motion) while the current panel has hidden content to the right. Chapter-nav buttons still jump to a chapter's start. `journey.js`, `journey.css`, `index.html` — commit: `fix(journey): keyboard stops, horizontal swipe and edge hint in the pinned track (D-06, D-07)` | Chrome 1280×720 (kk) and 1440×790 (en): → from 02 shows its right end (x 496 / 656) before 03; 04 moves in stops 3376→4528→5680→6048 before 05; PageUp reverses; ↓ not intercepted. Wheel: deltaX ±300/−120 over the road moves the page 1:1, deltaY stays native, Shift+wheel converts, gestures over the header are left alone. Stacked layouts: PageDown still changes chapter, no horizontal page scroll. Real trackpad back-swipe: Lina to re-test |
| D-07 | AI test run (Claude Code, Chrome headless) while re-testing D-06 | After a deep link such as `?lang=kk#courses`, the courses counter HUD stayed hidden, and "already passed" cards were not counted on refresh. Cause: the pinned-mode card and HUD triggers used ScrollTrigger `containerAnimation`, and the refresh code compared `window.scrollY` against those triggers' `start`/`end`, which read 0 for container-animation triggers. The re-sync after a refresh was therefore wrong. | Removed the container-animation triggers. The track tween's `onUpdate` (and every refresh) now uses the track's visible x in layout pixels to collect cards (left edge reaches 85 % of the screen), show the HUD while the courses panel is on screen, run the D-05 safety net and toggle the D-06 hint. Same commit as D-06 | Chrome: `#courses` deep link shows the HUD with 3 / 9 (cards on screen); `#projects` deep link shows 9 / 9; counter still rises 0→9 while scrolling in en/kk/ru |
| D-08 | AI test run, headless Chrome (360×740, kk) while building the terminal | Terminal: a reply taller than the output area (e.g. `projects` on a phone) was scrolled to its last line, so the visitor landed at the bottom of the answer and the command they typed was out of view. Also, `scrollIntoView()` on each line can scroll the page behind the dialog. | `reveal()` scrolls only the log: short replies go to the bottom, long ones stop with the typed command at the top. `terminal.js`, `terminal.css` (log is `position: relative`). Fixed before the first terminal commit: `feat(terminal): …` | Chrome 360×740 kk: after `help` + `projects` the echo line is 8 px from the log top; `skills` scrolls to the bottom; page `scrollY` unchanged |
| D-09 | AI test run, headless Chrome (1280×720, kk) while building iteration 2 task 3 | When the pinned road scrolled the marquee band under the sticky header, the tilted blue band and its words showed through the header as a grey strip. Cause: the header background was `rgba(251, 246, 240, 0.96)`, i.e. 4 % transparent, over a dark blue band. Present before this task (reproduced on commit `d9294fa`). | Header background is now opaque `var(--cream)`. `base.css` — commit: `feat(ui): Editorial Motion finish — fonts, cursor, magnetic buttons, tilt, reveals, classic view, 404 (FR-09, FR-10, FR-12, NFR-03)` | Chrome 1280×720 kk, chapter 02: header is solid cream; no marquee visible behind it |
| D-10 | AI test run, headless Chrome (360×740, kk) after switching to Inter | Header nav wrapped onto a second line in Kazakh at 360 px, so the sticky header grew from 109 to 153 px. Cause: Inter is wider than the system font the phone rule (`padding: 0 0.4rem`) was tuned for. Russian already wrapped before this task (labels are 440 px wide with the old font, 399 px now; only 328 px are available). | Phone nav links use `font-size: 0.875rem`, `padding: 0 0.3rem`, `letter-spacing: -0.01em`. `base.css` — same commit | Chrome 320 and 360 px: kk and en nav on one row (header 109 px); ru still two rows at 360 px (header 153 px), not fixed: it would need shorter labels in `content/ru.js` — Lina to decide |
| D-11 | AI multilingual review, headless Chrome (360×740 and 320×700, kk/ru/en) | Round hero button: ru «путешествие» measured 106 px in a 96 px text box (120 px circle), so it ran into the edge of the circle; the ↘ arrow took its own flex column. ru privacy `<h1>` «конфиденциальности» fit with only 3 px to spare at 360 px and broke mid-word with no hyphen at 320 px. The CSS had no `hyphens` anywhere. | Phones: `hyphens: auto` on headings, `.btn`, `.card` and the postcard legend (uses `<html lang>`; there's no kk dictionary in browsers, so kk keeps `overflow-wrap`). The name never hyphenates. The CTA uses one inline box for label + arrow (`.hero__cta-text`), `padding: 0.5rem` and `0.9375rem` type below 900 px. `base.css`, `journey.css`, `cv.css`, `index.html` | Chrome 360: CTA ru 100 px in a 104 px box, kk 74, en 63, no word split. Chrome 320 ru: «конфиденциаль-ности» with a hyphen. 4 pages × 3 langs × 360/768/1280: no horizontal page scroll |
| D-12 | AI multilingual review (code audit + headless Chrome) | (1) Terminal chips, `help` command names and the Tab-completion list are English (DD-08) but had no `lang="en"`, so screen readers read them with a kk/ru voice (WCAG 3.1.2). (2) AC-03 relied only on localStorage: with storage blocked, the language was lost on the next page. (3) The mailto body reuses the form labels ("Your name: …"), which is misleading in the email Lina receives: needs new content keys, waiting for Lina's approval. | (1) `lang="en"` on those elements, `terminal.js`. (2) `i18n.js` adds `?lang=<current>` to same-site page links (index, cv, privacy) on load and on every language switch. (3) open | Chrome 1280 with localStorage throwing: `index.html?lang=kk` → click Classic view → `cv.html?lang=kk`, `<html lang="kk">`. Terminal `lang ru` updates the links to `?lang=ru`. Chips and `<dt>` have `lang="en"` |

## 6. Security and dependability review

- [ ] HTTPS enforced by a 301 redirect in `.htaccess`
- [ ] Content-Security-Policy `<meta>` on every page (`default-src 'self'`; `mailto:` links still work)
- [ ] Form input validated (required fields, email format, length limits) and nothing sent to a server
- [ ] No `innerHTML` with content; all text is set with `textContent`
- [ ] No secrets in the repo (`git log -p | grep -i password` shows nothing)
- [ ] No third-party requests at runtime
- [ ] Graceful failure: `noscript` message, a 404 page, and the journey still readable if GSAP fails to load
- [ ] Backups: GitHub repo + release zip + a local copy
