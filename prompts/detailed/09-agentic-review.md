# Prompt 09 — Agentic code review · Review phase

> Run this in a **fresh** Claude Code session (`/clear`, or a new terminal), so the reviewer hasn't seen the code being written.
> TSIS T7 needs at least 3 accepted, 1 corrected and 1 rejected suggestion. You decide which is which and why.

---

Act as a strict senior reviewer. Review this repository against:
1. **Requirements:** every FR, NFR and AC in `docs/requirements.md`. For each AC, say whether the code meets it, with file:line evidence.
2. **Security:** XSS (innerHTML, unescaped input), CSP, the mailto building, external links, HTTPS redirect, secrets in git history, and third-party code.
3. **Accessibility (WCAG 2.1 AA):** keyboard, focus order and traps, the dialog, ARIA misuse, contrast, reduced motion, language attributes, alt text.
4. **Maintainability:** structure, duplication, naming, comments, content separation, and AGENTS.md conformance.
5. **Privacy and honesty:** anything published that `docs/content-privacy.md` marks private or omitted, and any claim not backed by `content/*.js`.

Output **one table**: ID (R-01…), severity (high/medium/low), area, file:line, problem, suggested fix.
**Don't change any files.** I'll verify each finding myself and decide to accept, correct or reject it.
