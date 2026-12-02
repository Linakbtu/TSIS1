# Prompt 07 — Debugging (template) · Debugging phase

Use this whenever something breaks. Fill in the brackets. Good context gives better fixes and is required evidence for T7.

---

I found a bug. Please find the root cause before changing anything.

- **Test / AC:** [e.g. TC-04 / AC-02]
- **Where:** [page, language, browser + version, screen width, local or deployed URL]
- **Steps to reproduce:** [1… 2… 3…]
- **Expected:** [...]
- **Actual:** [...]
- **Console errors / screenshot:** [paste the exact text]
- **Relevant files I suspect:** [e.g. assets/js/journey.js]

1. Explain the likely root cause and how you confirmed it.
2. Propose the smallest fix and any side effects on other ACs.
3. After my OK, apply it, tell me how to re-test, and add a row to the Defects table in `docs/testing.md`.
