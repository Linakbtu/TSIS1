# T7 — AI workflow log (source for 03_AI_Evidence.pdf)

At least **6 meaningful exchanges** are required, covering planning, implementation, testing, debugging, refactoring and review.
For each one, keep the **exact prompt** and the **complete response**.
In Claude Code, use `/export` or copy the conversation into `docs/ai-transcripts/NN-name.md`.

| # | Date | Tool and model | Phase | Prompt (file) | Output used | Problems found | Changes made by me | Verified with |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-02 | Claude (claude.ai), model as shown in the app | Planning: concept research, requirements and design kit | this chat (export it) | Concept, AGENTS.md, docs, content files | Course descriptions drafted from titles; translations need review | Gave all facts myself (no photo: LK monogram; colours burgundy, blue, lilac); asked to work one confirmed step at a time instead of a 5-day plan; rejected the plain iteration-1 front page and chose design C (Editorial Motion) of 3; corrected the Kazakh surname spelling (Калданова); approved shorter Russian nav labels; added the DMU grant 2nd-round achievement; reviewed the kk/ru wording | Checked facts myself; the 9 course descriptions checked on the live site: correct (done, confirmed by Lina, 4 Dec 2026) |
| 1b | 2026-12-02 | Claude (claude.ai), Design canvas | Planning: 3 interactive design directions (Night Road, Pixel Quest, Editorial Motion); Lina chose C | this chat + https://claude.ai/artifact/4i3MZEMeUCLr1qvUmAVTMa | Editorial Motion reference, DD-07, updated AGENTS.md and prompts 02/04 | Pixel fonts may lack Kazakh letters (a reason against B) | Chose C | Compared the 3 mockups live in all 3 languages |
| 2 | | Claude Code, model from `/model` | Implementation: iteration 1 | prompts/detailed/01-initial-build.md | | | | |
| 3 | | Claude Code | Implementation: journey | prompts/detailed/02-journey.md | | | | |
| 4 | | Claude Code | Implementation: terminal | prompts/detailed/03-terminal.md | | | | |
| 5 | | Claude Code | Testing | prompts/detailed/06-testing.md | | | | |
| 6 | | Claude Code | Debugging | prompts/detailed/07-debug-template.md | | | | |
| 7 | 2026-12-04 | Claude Code, Claude Opus 5.5 | Refactoring | prompts/detailed/08-refactor.md | Audit (unused code, claims, secrets in all 45 commits) and items 1–6, 2c, 2d applied, one commit each | No unused CSS classes, console.log, placeholder text or secrets found; small dead code (`--shadow`, 4 unused `data-*` hooks), stale comments, `contact.js` loaded on 2 pages without a form, "SVG scenes" overclaim in README/docs, privacy statement and content-privacy table incomplete | Item 5 corrected: only declare the 4 `state` fields with their current values, nothing else moved in journey.js. Chose to update the privacy text (2c) and the classification table (2d). Rejected 7–10 (below) | check-i18n, check-sizes and headless Chrome after every commit: D-18 CLS 0.0078 (3 runs; 0.957 with the fix removed), counter 0→9 / 9 and reveals at 1280 and 360 in en/kk/ru, reduced motion, 4 pages × 3 languages without console errors, rendered DOM compared with the previous commit |
| 8 | | Claude Code (fresh session) | Agentic review | prompts/detailed/09-agentic-review.md | | | | |

## Refactoring (prompt 08): suggestions not applied

Proposed by Claude Code during the refactoring audit on 4 Dec 2026, rejected by Lina because the risk is higher than the gain before the 6 Dec submission.

| # | Suggestion | Decision | Reason |
|---|---|---|---|
| 7 | Share one header/footer between the 4 pages instead of copying the markup | Rejected | Without a build step or PHP the only way is to insert them with JavaScript. That would bring back the D-18 layout shift and leave pages without a header when JS is off. |
| 8 | Move the small repeated helpers (`el()`, `clear()`, the "is the visitor typing?" check) into one shared `LK.dom` file | Rejected | Touches 4 scripts and the script order on 4 pages to save about 20 lines. |
| 9 | Remove the exported functions nothing calls (`LK.render.renderers`, `LK.contact.validate/buildMailto/LIMITS/init`, `LK.i18n.supported`) | Rejected | Harmless, and useful for testing in the browser console. |
| 10 | Move the decorative `(01) — ` kicker prefix into `content/*.js` | Rejected | It is `aria-hidden` and the same in every language; it would add 3 keys for no visible change. |

## Agentic review outcome (at least 3 accepted, 1 corrected and 1 rejected)

| # | Suggestion from the agent | Decision | My reason | Evidence (commit / test) |
|---|---|---|---|---|
| 1 | | Accepted | | |
| 2 | | Accepted | | |
| 3 | | Accepted | | |
| 4 | | Corrected (accepted with changes) | | |
| 5 | | Rejected | | |

## Vibe coding platform used

Claude Code (Anthropic), date range TODO. The repository is on GitHub: TODO link.
