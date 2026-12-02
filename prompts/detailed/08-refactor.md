# Prompt 08 — Refactoring and clean-up · Refactoring phase

---

Refactor for maintainability without changing behaviour (NFR-07, and the T4 rule to "remove unused code, placeholder text, fabricated claims, exposed secrets and unnecessary packages").

1. List: unused CSS selectors, unused JS functions or variables, duplicated code between pages (especially the header and footer), leftover `console.log`, commented-out code, placeholder text, and any visible text not in `content/*.js`.
2. Check every claim on the site against `content/*.js` and `docs/content-privacy.md`. Flag anything that isn't backed by them.
3. Check the repo for secrets, credentials, `.env` files and anything that shouldn't be public.
4. Propose the refactor as a numbered list. After my OK, apply it in small steps (one commit each).
   Re-run `node tools/check-i18n.js` and `node tools/check-sizes.js` and tell me which manual tests to repeat.
