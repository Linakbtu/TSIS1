# T6 — Testing, security and quality

Fill in the **Result** and **Evidence** columns as you test.
Use screenshots named `evidence/TC-xx.png`, or Lighthouse reports.

## 1. Test cases (at least 12 required, 18 planned)

| ID | Area | Steps | Expected result | Result | Evidence |
|---|---|---|---|---|---|
| TC-01 | First screen | Open `/` at 1280 px and at 360 px | Name, role, intro and language switcher are visible without scrolling | | |
| TC-02 | Language switching | On each page (index, cv, privacy, 404) switch EN → ҚАЗ → RU | All visible text, `<title>`, meta description and `<html lang>` change; nothing is left untranslated | | |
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
| D-01 | | | | |

## 6. Security and dependability review

- [ ] HTTPS enforced by a 301 redirect in `.htaccess`
- [ ] Content-Security-Policy `<meta>` on every page (`default-src 'self'`; `mailto:` links still work)
- [ ] Form input validated (required fields, email format, length limits) and nothing sent to a server
- [ ] No `innerHTML` with content; all text is set with `textContent`
- [ ] No secrets in the repo (`git log -p | grep -i password` shows nothing)
- [ ] No third-party requests at runtime
- [ ] Graceful failure: `noscript` message, a 404 page, and the journey still readable if GSAP fails to load
- [ ] Backups: GitHub repo + release zip + a local copy
