# T7 — AI workflow log (source for 03_AI_Evidence.pdf)

At least **6 meaningful exchanges** are required, covering planning, implementation, testing, debugging, refactoring and review.
For each one, keep the **exact prompt** and the **complete response**.
In Claude Code, use `/export` or copy the conversation into `docs/ai-transcripts/NN-name.md`.

| # | Date | Tool and model | Phase | Prompt (file) | Output used | Problems found | Changes made by me | Verified with |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-02 | Claude (claude.ai), model as shown in the app | Planning: concept research, requirements and design kit | this chat (export it) | Concept, AGENTS.md, docs, content files | Course descriptions drafted from titles; translations need review | Gave all facts myself (no photo: LK monogram; colours burgundy, blue, lilac); asked to work one confirmed step at a time instead of a 5-day plan; rejected the plain iteration-1 front page and chose design C (Editorial Motion) of 3; corrected the Kazakh surname spelling (Калданова); approved shorter Russian nav labels; added the DMU grant 2nd-round achievement; reviewed the kk/ru wording | Checked facts myself; the 9 course descriptions checked on the live site: correct (done, confirmed by Lina, 4 Dec 2026) |
| 1b | 2026-12-02 | Claude (claude.ai), Design canvas | Planning: 3 interactive design directions (Night Road, Pixel Quest, Editorial Motion); Lina chose C | this chat + https://claude.ai/artifact/4i3MZEMeUCLr1qvUmAVTMa | Editorial Motion reference, DD-07, updated AGENTS.md and prompts 02/04 | Pixel fonts may lack Kazakh letters (a reason against B) | Chose C | Compared the 3 mockups live in all 3 languages |
| 2 | 2026-12-02 | Claude Code (VS Code extension), Claude Opus 5.5 | Implementation: iteration 1 | prompts/detailed/01-initial-build.md → `docs/ai-transcripts/01-initial-build.txt` | Plan first, then the whole three-language static site: 4 pages, i18n engine, renderer, mailto form, privacy, 404, `.htaccess` (`f7384a0`) | The generated front page was plain; kk titles used «Калданова» but the body «Қалданова»; the AlmaPass link needed the owner's permission | Confirmed the surname spelling (к), got the repo owner's permission, rejected the plain front page and asked for 3 design directions (row 1b) | Opened every page locally in kk/ru/en; AC check list from the response |
| 3 | 2026-12-02 | Claude Code, Claude Opus 5.5 | Implementation + debugging: Editorial Motion journey | prompts/detailed/02-journey.md → `02-journey-and-debugging.txt` | Hero, marquee, pinned horizontal road with the LK coin and course counter, GSAP self-hosted (`3c57931`, `7c21d64`) | My tests in Safari/Chrome found D-01…D-06 (panels at the top, clipped pause button, a stray line, h4 margins, chapters 2 and 4 not scrollable so `›` skipped content, trackpad swipe ran Chrome's back gesture); the AI found D-07 | Sent a screen recording and a precise description of D-05; asked for native ↑/↓ scrolling and `overscroll-behavior-x: none` | Re-tested in Safari and Chrome at 1440 px; D-01…D-07 rows in testing.md |
| 4 | 2026-12-04 | Claude Code, Claude Opus 5.5 | Implementation: LK terminal | prompts/detailed/03-terminal.md → `03-terminal.txt` | Accessible `<dialog>`, 12 commands, chips, history, `lang` switch (`1be0624`) | The briefed burgundy prompt on blue measured 1.11:1 contrast; chip labels: translate or not? | Decided command names stay English in all languages (DD-08); accepted the cream-on-burgundy prompt (9.35:1) | Tried it in kk/ru/en; D-08, D-09 |
| 5 | 2026-12-04 | Claude Code, Claude Opus 5.5 | Testing + performance | prompts/detailed/06-testing.md → `06-testing-performance.txt` (also `05-i18n-review.txt` for the language review) | TC-01…TC-18 executed, check scripts, user-test write-up, D-13…D-18, Lighthouse series 62 → 87/88 (`082399a`…`b073fba`) | GSAP blocked the first text (LCP 4.1 s); hidden layout shift on slow loads (D-18, CLS 0.957) | Corrected the plan: GSAP after first paint, no rewrite of flow mode unless still < 85; asked for a same-method baseline (it showed 62, not my DevTools 76); asked for a safeguard so the page can never stay hidden | npx Lighthouse median of 3 per step; live median 86 (84/92/86) by me |
| 6 | 2026-12-04 | Claude Code, Claude Opus 5.5 | Debugging: header and WAVE contrast | prompts/detailed/07-debug-template.md → `07-d17-header.txt`, `08-d21-wave.txt` | D-17 fixed by measuring first (pause button made the row 348 px > 328 px); D-19, D-20 logged; D-21 outlined numbers | My suggestion to reserve the pause-button slot was disproved by measurement, so it was not applied; WAVE's 30 contrast flags could not all be identified | Chose option (a) at 320 px; accepted the rejection of my own suggestion; documented the WAVE limitation honestly instead of guessing | Headless Chrome at 320/360/390/768 px; live iPhone re-test (`4186aec`) |
| 7 | 2026-12-04 | Claude Code, Claude Opus 5.5 | Refactoring | prompts/detailed/08-refactor.md | Audit (unused code, claims, secrets in all 45 commits) and items 1–6, 2c, 2d applied, one commit each | No unused CSS classes, console.log, placeholder text or secrets found; small dead code (`--shadow`, 4 unused `data-*` hooks), stale comments, `contact.js` loaded on 2 pages without a form, "SVG scenes" overclaim in README/docs, privacy statement and content-privacy table incomplete | Item 5 corrected: only declare the 4 `state` fields with their current values, nothing else moved in journey.js. Chose to update the privacy text (2c) and the classification table (2d). Rejected 7–10 (below) | check-i18n, check-sizes and headless Chrome after every commit: D-18 CLS 0.0078 (3 runs; 0.957 with the fix removed), counter 0→9 / 9 and reveals at 1280 and 360 in en/kk/ru, reduced motion, 4 pages × 3 languages without console errors, rendered DOM compared with the previous commit |
| 8 | 2026-12-04 | Claude Code (fresh session), Claude Opus 5.5 | Agentic review | prompts/detailed/09-agentic-review.md | Review table R-01…R-19 and an AC-01…AC-14 status table; 13 items applied, one commit each (table below) | 0 high, 5 medium, 14 low findings. Partly met: AC-03 (terminal `lang` lost on reload), AC-10 (` key on ru/kk layouts, early clicks), AC-12 (15 px sentences). While applying: D-22 (ru/kk mailto limit ≈ 270 characters: won't fix, my decision), D-23 (R-04 reproduced, plus a counter over-count: fixed), D-24 (counter jumps to 9 / 9 when a language switch changes the layout, existing: fixed in `37c02c7` at my request) | Accepted 8, corrected 5 (R-03, R-04, R-05, R-06, R-09: my versions), rejected 5 (R-07, R-08, R-12, R-15, R-16); verified R-19 (secrets in git history) myself: none. Asked for reproduction before any R-04 fix | After every commit: check-i18n, check-sizes, headless Chrome suite (CLS 0.0000, counter 0 → 9 / 9 and reveals at 1280/360 in en/kk, reduced motion, 4 pages × 3 languages × 2 widths without console errors, no-JS on 4 pages, terminal with a ru-layout key, form); `.htaccess` tested in local Apache 2.4.58 (headers, 301, deep 404 in kk, framing blocked); new tests run against the old code first and failed there |

## Refactoring (prompt 08): suggestions not applied

Proposed by Claude Code during the refactoring audit on 4 Dec 2026, rejected by Lina because the risk is higher than the gain before the 6 Dec submission.

| # | Suggestion | Decision | Reason |
|---|---|---|---|
| 7 | Share one header/footer between the 4 pages instead of copying the markup | Rejected | Without a build step or PHP the only way is to insert them with JavaScript. That would bring back the D-18 layout shift and leave pages without a header when JS is off. |
| 8 | Move the small repeated helpers (`el()`, `clear()`, the "is the visitor typing?" check) into one shared `LK.dom` file | Rejected | Touches 4 scripts and the script order on 4 pages to save about 20 lines. |
| 9 | Remove the exported functions nothing calls (`LK.render.renderers`, `LK.contact.validate/buildMailto/LIMITS/init`, `LK.i18n.supported`) | Rejected | Harmless, and useful for testing in the browser console. |
| 10 | Move the decorative `(01) — ` kicker prefix into `content/*.js` | Rejected | It is `aria-hidden` and the same in every language; it would add 3 keys for no visible change. |

## Agentic review: decisions

Review by Claude Code in a fresh session on 4 Dec 2026 (prompt 09, ai-log row 8). Decisions and reasons by Lina; one commit per applied item.

| ID | Sev | Finding (short) | Decision | Reason | Commit / evidence |
|---|---|---|---|---|---|
| R-01 | medium | Terminal shortcut checked `e.key`, so it fails on ru/kk keyboard layouts (key types ё) | Accepted | Kazakh and Russian visitors are a target audience (AC-10) | `50c5d37`; headless key event `ё` + `Backquote` opens it, focus in input |
| R-02 | medium | Terminal `lang ru` lost on reload when the URL has `?lang=` | Accepted | AC-03 says a reload keeps the language | `aabd6ad`; `lang ru` → URL `?lang=ru#projects` → reload stays ru |
| R-03 | medium | Long Cyrillic message gives a mailto link longer than some mail apps accept | Corrected | Keep `messageMax` 1000; over ~1900 encoded characters show a translated error (kk/ru/en) suggesting a shorter message or copying the address, and don't open the mail client | `7ac47c6`; 400 Cyrillic letters → error, focus on message; consequence logged as D-22 |
| R-04 | medium | Pinned panels may clip text after resize / late fonts / text spacing | Corrected | Reproduce first, fix only if reproduced | Reproduced (resize, late fonts), not with text spacing; fixed in `634e45c`, D-23 |
| R-05 | medium | No security headers (meta CSP can't do `frame-ancestors`) | Corrected | Only `X-Content-Type-Options`, `Referrer-Policy` and `frame-ancestors 'none'`; full CSP stays in the meta tag (two copies would drift); no HSTS because `.app` is preloaded (TC-17) | `b7fe79f`; local Apache: headers on 200 and 404, iframe blocked |
| R-06 | low | Form and terminal start only at idle time | Corrected | Form starts immediately (cheap); terminal stays on idle but an early click or ` is remembered and opens it when ready | `2a74d8f`; with idle delayed to 3 s: form validates at 0.4 s, early key/click opens the terminal (both failed on the old code) |
| R-07 | low | Fixed chapter nav comes first in focus order | Rejected | Moving it in the DOM touches the layer and order tested in D-05/D-07; chapter index then content is a logical order | — |
| R-08 | low | PageUp/PageDown jump whole chapters in stacked mode | Rejected | Chapter jumps with keys are the documented behaviour (D-06); normal scrolling still works | — |
| R-09 | low | 15 px sentences (terminal output, project context) | Corrected | `.project__context` to 16 px; terminal output stays 15 px monospace and is named a UI element in D-13 / AC-12 | `69257f5` |
| R-10 | low | `help` doesn't list itself; terminal `projects` has no role | Accepted | FR-11 lists `help`; FR-05 needs the role | `1ff691b`; help shows 12 commands in en/ru/kk |
| R-11 | low | ru privacy text «с его разрешения» assumes the repo owner's gender | Accepted | en and kk are neutral | `f019da7`; now «разрешение на это получено» |
| R-12 | low | "private school" and AlmaPass features not backed by docs | Rejected | KursAnt is a private school (my own data); AlmaPass shows "In progress" next to the description, which describes what the platform is designed to do | — |
| R-13 | low | content-privacy.md still says the course descriptions must be checked | Accepted | I confirmed them on 4 Dec (row 1) | `1dc56e6` |
| R-14 | low | `--muted` differs from AGENTS.md; contrast comments inconsistent | Accepted | git log: AGENTS.md and the design reference say `#3A3342` (set 20 min after base.css got `#4A4352`), so the CSS was the drift | `835c9aa`; muted/cream 8.82 → 11.28:1 |
| R-15 | low | Duplicated render/terminal helpers | Rejected | Same reason as refactoring item 8: risk higher than gain before 6 Dec | — |
| R-16 | low | Email/URLs repeated in 3 content files and 4 noscript blocks | Rejected | Same reason as refactoring item 7: risk higher than gain before 6 Dec | — |
| R-17 | low | Stale `.htaccess` HTTPS comment | Accepted | | `916e31d` |
| R-18 | low | Email in the no-JS message is not a link | Accepted | | `4075988`; cream link on blue (~10.4:1), checked with JS off on 4 pages |
| R-19 | low | Secrets in git history not checked by the reviewer | Verified by Lina | No passwords, FTP data or InfinityFree accounts anywhere in git history | — |

## Agentic review outcome (at least 3 accepted, 1 corrected and 1 rejected)

| # | Suggestion from the agent | Decision | My reason | Evidence (commit / test) |
|---|---|---|---|---|
| 1 | R-01: open the terminal with the physical ` key (`e.code`) so it works on ru/kk layouts | Accepted | Kazakh and Russian visitors are a target audience | `50c5d37`; headless ru-layout key test |
| 2 | R-02: a terminal `lang` switch must survive a reload | Accepted | AC-03 | `aabd6ad`; reload test |
| 3 | R-14: `--muted` back to the palette value `#3A3342` | Accepted | git log shows the CSS drifted from AGENTS.md and the design reference | `835c9aa` |
| 4 | R-05: add security headers including the full CSP and HSTS | Corrected (accepted with changes) | Only nosniff, Referrer-Policy and `frame-ancestors 'none'`; the CSP stays in one place (meta) so it can't drift; HSTS not needed on the preloaded `.app` TLD | `b7fe79f`; local Apache test |
| 5 | R-12: "private school" and AlmaPass features are unbacked claims | Rejected | Both are my own data; "In progress" is shown next to the description | — |

All 19 decisions (8 accepted, 5 corrected, 5 rejected, 1 verified by me) are in "Agentic review: decisions" above.

## Vibe coding platform used

Claude Code (Anthropic) as a VS Code extension, model Claude Opus 5.5, 2–4 December 2026; planning and design exploration in Claude (claude.ai). Repository: https://github.com/Linakbtu/TSIS1 (release tag `v1.0.0`).

**Report texts:** the submission documents (report, AI evidence, presentation) and the first draft of the reflection were prepared with Claude (claude.ai) from this repository's documents and my decisions; I read, corrected and approved them.
