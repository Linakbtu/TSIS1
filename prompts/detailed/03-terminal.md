# Prompt 03 — LK terminal · Implementation

---

Iteration 2, task 2: implement the hidden "LK terminal" (FR-11, AC-10, AC-11) on all 4 pages. Re-read `AGENTS.md` and the `terminal` section of `content/en.js`.

**UI**
- A dialog using the native `<dialog>` element (`showModal()`), with `aria-labelledby` pointing to `terminal.title`.
- It looks like a retro terminal: dark blue background, cream monospace text, a burgundy prompt `terminal.prompt` and a blinking block cursor (no blinking under reduced motion).
- Open it with the header button or the `` ` `` key (ignored while typing in an input or textarea). Close it with Esc, the `exit` command or a close button.
  Focus goes into the input on open and back to the element that opened it on close.
- Below the input, show a row of **clickable command chips** (help, about, courses, projects, contact, lang …) so touch users don't need to type. Label the row with `terminal.chipsLabel`.
- Output area: `role="log"` with `aria-live="polite"`. New lines scroll into view.

**Commands** (case-insensitive, trimmed). Output always comes from `window.SITE_CONTENT[currentLang]`, never hardcoded text:
- `help`: list every command with its description from `terminal.help`
- `about`: hero name, role and intro
- `education`: school and university
- `courses`: completed, current and next groups
- `projects`: name, status, description, stack and link (as a real `<a>` with rel="noopener noreferrer") for each project
- `skills`, `hobbies`, `future`, `contact` (contact prints email, LinkedIn and GitHub as links)
- `lang kk|ru|en`: switch the site language through `i18n.set()`; prints `terminal.langChanged` in the new language; with no or a wrong argument prints `terminal.langUsage`
- `clear`, `exit`
- Easter eggs: `bake`, `dance` (also makes the LK coin do a short dance animation if it exists on the page and motion is allowed), `sudo …`, `hello` / `hi` / `сәлем` / `привет`
- Unknown input prints `terminal.unknown` with the command inserted as **text** (no HTML injection)
- ↑ and ↓ cycle through history (session only, not stored). Tab autocompletes the command names.

**Acceptance criteria:** AC-10, AC-11 and NFR-03 (keyboard, focus, screen-reader friendly). Use `textContent` and DOM nodes only.

Show the plan first and wait for my OK. Afterwards, give me a manual test script for TC-12 and TC-13.
