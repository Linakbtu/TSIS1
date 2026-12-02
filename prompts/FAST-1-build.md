# FAST 1 — Build the whole site (iteration 1) · paste into Claude Code exactly as written

> This is your **exact initial prompt** (TSIS T4). After it finishes, run `/export` and save the result as `docs/ai-transcripts/01-build.md`.

---

Build my complete personal website in one session, working in phases. I want to finish as fast as possible without cutting required quality.

**Read these completely first:** `AGENTS.md` (rules, mandatory), `docs/requirements.md` (FR, NFR, US and AC IDs), `docs/design.md`, `docs/content-privacy.md` and `content/en.js` / `ru.js` / `kk.js` (all text, don't change the facts).
The detailed specs for each phase are in `prompts/detailed/01-initial-build.md`, `02-journey.md`, `03-terminal.md` and `04-polish.md`. **Follow them.**

**Phases** (after each phase: make sure there are no console errors, then `git add` and `git commit` with a Conventional Commit message that references the IDs; never push):

1. **Foundation:** `index.html`, `cv.html`, `privacy.html` and `404.html` with the shared header and footer, the i18n engine, the renderer, the classic view with all sections, the contact postcard form (validation + mailto + copy email), `base.css`/`cv.css`, `.htaccess` and the favicon.
   ACs: AC-01, 02, 03, 04, 06, 08, 09, 13, 14.
2. **Journey:** self-host GSAP + ScrollTrigger and build the "Road" (scenes, LK coin, sky colours, course collection counter, chapter nav, keyboard).
   Use 3 `matchMedia` modes (desktop horizontal, mobile vertical, reduced motion static) and a fallback if GSAP fails. ACs: AC-05, 07, 12.
3. **Terminal:** the `<dialog>` terminal on all pages, with commands, chips, history, autocomplete and easter eggs. ACs: AC-10, 11.
4. **Polish:** self-hosted OFL fonts with Kazakh Cyrillic (verify the glyphs ӘәҒғҚқҢңӨөҰұҮүҺһІі), micro-interactions (off under reduced motion), a nice 404 and print styles. Fill in `THIRD_PARTY.md`.
5. **Self-check:** write `tools/check-i18n.js` and `tools/check-sizes.js` (spec in `prompts/detailed/06-testing.md`), run them and fix any failures.

**Rules for speed:**
- Show me **one** short plan for all 5 phases at the start, with any questions in one list. After my OK, work through all phases without stopping, unless something truly needs my decision.
- If you can't download GSAP or fonts, tell me exactly which files to put where and continue with the other phases.
- Don't invent content. Use `TODO(Lina)` comments and list them at the end.

**At the end, give me:**
(a) how to run it locally, (b) a table of every AC with "met / partly / not met" and how I can check it by hand in under a minute,
(c) the list of commits, (d) `TODO(Lina)` items, (e) anything you're unsure about.
