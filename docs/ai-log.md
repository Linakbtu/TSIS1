# T7 — AI workflow log (source for 03_AI_Evidence.pdf)

At least **6 meaningful exchanges** are required, covering planning, implementation, testing, debugging, refactoring and review.
For each one, keep the **exact prompt** and the **complete response**.
In Claude Code, use `/export` or copy the conversation into `docs/ai-transcripts/NN-name.md`.

| # | Date | Tool and model | Phase | Prompt (file) | Output used | Problems found | Changes made by me | Verified with |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-02 | Claude (claude.ai), model as shown in the app | Planning: concept research, requirements and design kit | this chat (export it) | Concept, AGENTS.md, docs, content files | Course descriptions drafted from titles; translations need review | TODO | Checked facts myself; the 9 course descriptions checked on the live site: correct (done, confirmed by Lina, 4 Dec 2026) |
| 1b | 2026-12-02 | Claude (claude.ai), Design canvas | Planning: 3 interactive design directions (Night Road, Pixel Quest, Editorial Motion); Lina chose C | this chat + https://claude.ai/artifact/4i3MZEMeUCLr1qvUmAVTMa | Editorial Motion reference, DD-07, updated AGENTS.md and prompts 02/04 | Pixel fonts may lack Kazakh letters (a reason against B) | Chose C | Compared the 3 mockups live in all 3 languages |
| 2 | | Claude Code, model from `/model` | Implementation: iteration 1 | prompts/detailed/01-initial-build.md | | | | |
| 3 | | Claude Code | Implementation: journey | prompts/detailed/02-journey.md | | | | |
| 4 | | Claude Code | Implementation: terminal | prompts/detailed/03-terminal.md | | | | |
| 5 | | Claude Code | Testing | prompts/detailed/06-testing.md | | | | |
| 6 | | Claude Code | Debugging | prompts/detailed/07-debug-template.md | | | | |
| 7 | | Claude Code | Refactoring | prompts/detailed/08-refactor.md | | | | |
| 8 | | Claude Code (fresh session) | Agentic review | prompts/detailed/09-agentic-review.md | | | | |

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
