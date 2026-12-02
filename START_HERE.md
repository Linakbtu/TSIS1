# START HERE — Lina's website kit

Concept: **"The Road"**. It's a scroll journey from Kaskelen to KBTU to Italy, with a hidden terminal and GSAP motion. There's also an animation-free classic view.

Work through the steps **in order, at your own pace**. Tick each box when it's done.
The only fixed date is the course deadline: **6 December 2026, 23:59**.

---

## What's in this kit

| File / folder | What it is | Assignment task |
|---|---|---|
| `AGENTS.md` + `CLAUDE.md` | Instructions Claude Code reads automatically: scope, rules, structure, commands, acceptance criteria | T4, T7 |
| `content/en.js`, `ru.js`, `kk.js` | **All site text in 3 languages**, built only from your facts | T5 |
| `docs/requirements.md` | Audience, scope, risks, requirements, user stories, acceptance criteria, backlog | T1 |
| `docs/content-privacy.md` | Content inventory, public/private/omitted table, ethics risks | T2 |
| `docs/design.md` | Sitemap, wireframes, architecture, diagrams, design decisions | T3 |
| `docs/testing.md` | 18 test cases, automated checks, traceability table | T6 |
| `docs/deploy.md` | InfinityFree step by step | T8 |
| `docs/ai-log.md` | Template for your AI exchanges and the agentic review | T7 |
| `prompts/detailed/01`–`10` | The prompts to paste into Claude Code, in order (used by this guide) | T4, T7 |
| `prompts/FAST-1-build.md` | An all-in-one alternative that builds everything in one session. **Not used in this step-by-step guide.** | — |

---

## Part A — Get ready

### Step 1 · Install the tools
- [ ] **Git**: git-scm.com, plus a **GitHub** account (you already have `Linakbtu`)
- [ ] **Python 3** (python.org) or **Node.js** (nodejs.org). Node is better because it also runs the check scripts later.
- [ ] **Claude Code**: install it using the official quickstart on docs.claude.com. Don't buy a new subscription just for this.
- [ ] **VS Code** (optional): code.visualstudio.com
- [ ] **Google Chrome**, for testing with DevTools

### Step 2 · Check your content (only you can do this)
Open `content/en.js`, `content/ru.js` and `content/kk.js` in VS Code or any text editor.
- [ ] **Course descriptions** match what you actually studied. They were written from the course titles.
- [ ] **Your name in Cyrillic** is right: RU «Лина Калданова», KK «Лина Калданова» (confirmed by Lina).
- [ ] **Course names in RU and KK** match the official KBTU names.
- [ ] **AlmaPass link:** ask the repo owner (`Noth1ngsnew`) for permission to link it. If they say no, set `link: ""` and write a `linkNote`.
- [ ] Read **every Kazakh and Russian sentence** and fix anything that sounds wrong.
- [ ] *(Optional)* Add personal details: music genres, dance style, what you bake, favourite K-drama or anime. Text only.

> Keep the same structure in all 3 files. Change only the text inside the quotes.

### Step 3 · Start the InfinityFree setup early
It can take a while to activate, so start it now and let it run in the background.
- [ ] Follow `docs/deploy.md` **§1** (account + free subdomain)
- [ ] Follow `docs/deploy.md` **§2** (request the free SSL certificate)

### Step 4 · Create the project and the GitHub repository
```bash
# Unzip the kit, rename the folder to lina-website, then open a terminal in it:
cd lina-website
git init
git add .
git commit -m "docs: requirements, design, privacy, content and agent instructions (T1-T3)"
```
- [ ] Create an **empty** repository on github.com named `lina-website` (no README).
```bash
git remote add origin https://github.com/Linakbtu/lina-website.git
git branch -M main
git push -u origin main
```
- [ ] The files are visible on GitHub.

---

## Part B — Build with Claude Code

**Do this for every prompt in Part B:**
1. Open the prompt file in `prompts/detailed/` and copy everything **below the `---` line**.
2. Paste it into Claude Code.
3. Read the plan it proposes, ask about anything unclear, then reply **OK**.
4. When it's done, test with `python -m http.server 8000` and open http://localhost:8000.
5. Commit with the message it suggests (`git add .` then `git commit -m "..."`).
6. Save the conversation with **`/export`** into `docs/ai-transcripts/NN-name.md`. This is your T7 evidence.
7. Fill in the matching row of `docs/ai-log.md`.

If something breaks at any point, use **`prompts/detailed/07-debug-template.md`**.

### Step 5 · First build (iteration 1)
- [ ] In the project folder, run `claude`, then type `/model` and write the model name in `docs/ai-log.md`
- [ ] Paste **prompt 01** (`prompts/detailed/01-initial-build.md`)
- [ ] All 3 languages work on all 4 pages and the contact form shows errors
- [ ] Commit + `/export` + log

### Step 6 · First upload (checks hosting early)
- [ ] Upload the files listed in `docs/deploy.md` **§3** to InfinityFree
- [ ] Open your public `https://` address and check that Kazakh letters display correctly

### Step 7 · The journey
- [ ] Paste **prompt 02** (`prompts/detailed/02-journey.md`)
- [ ] Check it at 3 widths (DevTools device toolbar) and with reduced motion turned on
- [ ] Commit + `/export` + log

### Step 8 · The terminal
- [ ] Paste **prompt 03**
- [ ] Try `help`, `courses`, `lang kk`, `bake` and Esc
- [ ] Commit + `/export` + log

### Step 9 · Visual polish
- [ ] Paste **prompt 04**
- [ ] Commit + `/export` + log

### Step 10 · Translation review
- [ ] Paste **prompt 05**, then approve or reject each suggestion yourself
- [ ] Commit + `/export` + log

---

## Part C — Quality

### Step 11 · Testing
- [ ] Paste **prompt 06**
- [ ] Run the manual checklist it gives you and fill in `docs/testing.md` (Result + Evidence screenshots)
- [ ] **User test:** ask a friend or classmate to do the 5 tasks in `docs/testing.md` §3 (≈10 min) and write down what happened

### Step 12 · Clean-up
- [ ] Paste **prompt 08**
- [ ] Commit + `/export` + log

### Step 13 · Agentic review
- [ ] Start a **fresh** Claude Code session (`/clear`) and paste **prompt 09**
- [ ] Check each finding yourself. Mark at least **3 accepted, 1 corrected and 1 rejected** in `docs/ai-log.md`, with reasons.
- [ ] Fix the accepted and corrected ones (use prompt 07 if needed), commit + `/export`

---

## Part D — Launch and submit

### Step 14 · Release
- [ ] Paste **prompt 10**
- [ ] Upload the release files to InfinityFree (`docs/deploy.md` §3–4)
- [ ] Test the public URL in all 3 languages, on a phone, http→https and the 404 page (`docs/deploy.md` §5)
- [ ] Run the commit, tag (`v1.0.0`) and push commands it gives you

### Step 15 · Submission package
- [ ] `01_Report.pdf`: assemble from `docs/` (requirements, privacy, design + diagrams exported from mermaid.live, testing + traceability, deploy evidence), plus a **400–600 word reflection**
- [ ] `02_Source or repository link`: your GitHub repo link
- [ ] `03_AI_Evidence.pdf`: built from `docs/ai-transcripts/` + `docs/ai-log.md`, including this planning chat
- [ ] `04_Demo.txt`: drafted by prompt 10
- [ ] `05_presentation.pptx`: development history, key features, challenges, report summary
- [ ] Submit before **6 Dec, 23:59**. Don't include any passwords.

---

## Habits that get you marks

- **Commit after every working step**, with clear messages like `feat(contact): postcard form with validation (FR-08, AC-08)`.
- **Export every Claude Code conversation.** No export means no evidence.
- **Never commit passwords** or FTP details.
- **Read what Claude Code generates.** At the demo you must be able to explain the code.
