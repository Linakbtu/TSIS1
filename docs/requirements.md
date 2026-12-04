# T1 — Requirements baseline and Agile plan

Project: personal website of Lina Kaldanova · Course: Software Engineering, TSIS #01 · Version 1.0 (2 Dec 2026)

## 1. Target audience and user goals

| Audience | Goal |
|---|---|
| Course teacher / assessor | Check required content, three languages, engineering evidence, and that the site works on desktop and mobile |
| Recruiters, internship and master's admissions staff | Quickly see education, courses, projects, skills and plans; find a way to make contact |
| Classmates and IT people | Enjoy the interactive journey and the terminal easter egg; see projects |
| Kazakh-, Russian- and English-speaking visitors | Read everything in their own language |

## 2. Scope

**In scope:** a static, three-language personal website. It has an interactive journey (home), a classic view, a privacy page, a 404 page, a hidden terminal and a validated mailto contact form, hosted on InfinityFree over HTTPS.

**Out of scope / exclusions:** authentication and private areas, a server-side contact form, a CMS or admin panel, a blog, analytics, photos of Lina or other people, and a paid domain or hosting.

## 3. Constraints

- The deadline is 6 Dec 2026, 23:59. That leaves about 4 working days.
- Free tools only. No paid hosting, domain or subscriptions.
- InfinityFree limits: HTML/JS files must be under 1 MB and other files under 10 MB. PHP `mail()` effectively doesn't work, so there's no server email.
- The site must be original. Identical or very similar student sites fail the course.
- Only truthful information that Lina agreed to publish (see `content-privacy.md`).

## 4. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | The scroll animation is too complex to finish in time | Medium | High | Iteration 1 delivers all content without animation. The journey animation is iteration 2. The classic view is always complete. |
| R-02 | Poor Kazakh or Russian translation | Medium | High | Lina reviews every string herself, and a native speaker checks it during user testing. |
| R-03 | The animation hurts mobile usability or accessibility | Medium | Medium | The mobile layout is vertical, reduced motion is respected, and there's a "skip the journey" link. |
| R-04 | InfinityFree DNS or SSL setup is slow | Medium | High | Create the account and subdomain on day 1, and request SSL early. |
| R-05 | The AI invents facts or adds unused code | Medium | Medium | AGENTS.md forbids invented facts. Generated files are reviewed and an agentic review runs. |
| R-06 | A font lacks Kazakh letters | Low | Medium | Test glyph coverage with the string ӘәҒғҚқҢңӨөҰұҮүҺһІі. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The home page shows Lina's name, role, a short introduction and a visible language selector without scrolling. | Must |
| FR-02 | Visitors can switch between Kazakh, Russian and English on every page. The choice is remembered across pages and reloads. | Must |
| FR-03 | An Education section shows KBTU, SITE, the Information Systems bachelor's programme (since 2024, currently 3rd year) and the previous school (KursAnt, Kaskelen, graduated with honours). | Must |
| FR-04 | A Courses section lists completed courses with short descriptions, current courses (autumn 2026) and next-semester courses (spring 2027). | Must |
| FR-05 | A Projects section shows MoodFlix and AlmaPass with status, description, stack, role and only links that are safe to publish. | Must |
| FR-06 | A section presents hobbies, achievements and extracurricular activities (volunteering, math competitions). | Must |
| FR-07 | A Future section presents study and career plans, including the IT-and-business course path. | Must |
| FR-08 | A Contact section offers a validated form that opens a pre-filled email, a copy-email button, and LinkedIn and GitHub links. A privacy statement page is linked from every page. | Must |
| FR-09 | The home page is an interactive scroll-driven journey of 8 chapters in the Editorial Motion style. It has an animated hero name, a skills marquee, a pinned horizontal chapter track on desktop (vertical on mobile), a progress road with the LK coin, a chapter navigation and a course counter. | Should |
| FR-10 | A classic view shows the same content without animation. It's reachable from every page's navigation and from a "skip the journey" link. | Must |
| FR-11 | A terminal opens from a header button or the `` ` `` key. It supports `help`, `about`, `education`, `courses`, `projects`, `skills`, `hobbies`, `future`, `contact`, `lang`, `clear` and `exit`, plus easter eggs, with output in the current language. Clickable command chips work on touch devices. | Should |
| FR-12 | A 404 page in the current language links back to the journey and the classic view. | Must |

## 6. Non-functional requirements

| ID | Category | Requirement | How it's measured |
|---|---|---|---|
| NFR-01 | Responsiveness | The layout works from 360 to 1920 px. There's no horizontal page scroll (except the desktop journey track), and touch targets are at least 44×44 px. | DevTools device mode at 360, 768 and 1280 px plus a real phone |
| NFR-02 | Usability | Any section can be reached in 2 actions or fewer from any page. The current language and the navigation are always visible. | Manual test with another person |
| NFR-03 | Accessibility | WCAG 2.1 AA target: keyboard operable, visible focus, skip link, text contrast ≥ 4.5:1, alt or aria-hidden on images, `prefers-reduced-motion` respected. | Lighthouse Accessibility ≥ 90, WAVE or axe with 0 errors, keyboard-only test |
| NFR-04 | Privacy | Only data marked public is published. There are no trackers or third-party requests at runtime. Only the language choice is stored (localStorage). | Code review, DevTools Network tab |
| NFR-05 | Security | HTTPS only (301 redirect). No secrets in the repository. Form input is validated and length-limited. No `innerHTML` with content. A Content-Security-Policy is set (`default-src 'self'`). | Review, securityheaders.com or DevTools, grep |
| NFR-06 | Performance | Each HTML/JS file is under 1 MB and total page weight under 1.5 MB. Lighthouse Performance ≥ 85 on mobile. | `tools/check-sizes.js`, Lighthouse |
| NFR-07 | Maintainability | All text is in `content/*.js` with identical keys. Adding a course takes one edit per language. README, AGENTS.md and an i18n checker exist. | `tools/check-i18n.js`, review |
| NFR-08 | Compatibility | Works in the current Chrome, Firefox, Edge and Safari (iOS). Without JS, a `noscript` message with a contact email is shown. | Manual browser test |

## 7. User stories and acceptance criteria

**US01:** As an assessor, I want to see who Lina is as soon as the site opens, so that I can judge the content quickly.
- **AC-01:** *Given* I open the home page at 360 px or 1280 px wide, *When* it has loaded, *Then* I see the name, role, intro and the language selector without scrolling.

**US02:** As a Kazakh- or Russian-speaking visitor, I want to read the site in my language, so that I understand everything.
- **AC-02:** *Given* I'm on any page in English, *When* I choose Қазақша, *Then* all visible text, the page title and the meta description are in Kazakh and `<html lang="kk">` is set.
- **AC-03:** *Given* I've chosen a language, *When* I open another page or reload, *Then* the same language is still used.

**US03:** As a visitor who prefers no animation or uses assistive technology, I want a simple view, so that I can read everything comfortably.
- **AC-04:** *Given* I'm on the journey page, *When* I activate "Skip the journey", *Then* the classic view opens with all sections (education, courses, projects, activities, hobbies, future, contact).
- **AC-05:** *Given* my system has reduced motion turned on, *When* I open the home page, *Then* there's no scroll pinning or scroll-linked animation and all content is readable as normal sections.

**US04:** As a recruiter, I want to see Lina's courses and projects, so that I understand her skills.
- **AC-06:** *Given* I reach the projects chapter, *Then* each project shows status, description, stack and role. The AlmaPass link opens GitHub in a new tab, and MoodFlix explains why there's no link.
- **AC-07:** *Given* I scroll through the courses chapter, *When* each course card comes into view, *Then* the "Courses collected" counter increases, ending at 9 / 9.

**US05:** As a visitor, I want to contact Lina easily, so that I can ask about studies or projects.
- **AC-08:** *Given* the contact form, *When* I submit with empty fields or an invalid email, *Then* I see an error message for each field in the current language and focus moves to the first invalid field.
- **AC-09:** *Given* I've filled in the form correctly, *When* I submit, *Then* my email app opens with a message to l_kaldanova@kbtu.kz with the subject and body filled in.

**US06:** As a developer visitor, I want a hidden terminal, so that I can explore the site in a playful, technical way.
- **AC-10:** *Given* any page, *When* I press `` ` `` or click the terminal button, *Then* a terminal dialog opens with focus in its input. `help` lists the commands in the current language. *When* I press Esc, *Then* it closes and focus goes back to where it was.
- **AC-11:** *Given* the terminal is open, *When* I type `lang ru`, *Then* the whole site switches to Russian.

**US07:** As a mobile visitor, I want the site to fit my phone, so that I can read it without zooming.
- **AC-12:** *Given* a phone 360 px wide, *When* I go through the journey, *Then* there's no horizontal scrolling, body text is at least 16 px, small UI labels are at least 14 px, and buttons are at least 44 px tall. *(Clarified 4 Dec 2026, D-13: small UI labels such as tags, chapter-nav labels and the footer may be 14–15 px. Updated 4 Dec 2026, R-09: the terminal output is a UI element (15 px monospace) and counts as a label; project context lines are body text, 16 px.)*

**US08:** As a careful visitor, I want to know what data the site uses, so that I can trust it.
- **AC-13:** *Given* the privacy page, *Then* it explains what's published and what's not, what's stored (language only), how the form works and how to ask for removal, in all three languages.
- **AC-14:** *Given* the deployed site, *When* I open a URL that doesn't exist, *Then* the 404 page appears in my saved language with links back.

## 8. Prioritized backlog and iterations

| Order | Item | IDs | Priority | Iteration |
|---|---|---|---|---|
| 1 | Repo, AGENTS.md, content files, docs | NFR-07 | Must | 1 |
| 2 | Page skeletons, header, language switcher, i18n engine | FR-01, FR-02, AC-01–03 | Must | 1 |
| 3 | Classic view with all sections | FR-03–07, FR-10, AC-04 | Must | 1 |
| 4 | Contact form with validation and mailto, privacy page, 404 | FR-08, FR-12, AC-08, AC-09, AC-13, AC-14 | Must | 1 |
| 5 | First deploy to InfinityFree (HTTPS) | NFR-05 | Must | 1 |
| 6 | Journey page: scenes, LK coin, chapters, counter, mobile layout, reduced motion | FR-09, AC-05, AC-07, AC-12 | Should | 2 |
| 7 | Terminal | FR-11, AC-10, AC-11 | Should | 2 |
| 8 | Motion polish and visual pass | FR-09 | Could | 2 |
| 9 | Tests, agentic review, fixes | all AC | Must | 2 |
| 10 | Final deploy, release tag, evidence | — | Must | 2 |

**Iteration 1 (2–3 Dec):** all content works in 3 languages without animation, and the first deploy is done.
**Iteration 2 (4–5 Dec):** journey, terminal, polish, testing and review.
**6 Dec:** final checks, report, presentation and submission.

## 9. Change log after teacher checkpoints

| Date | Checkpoint | Feedback | What changed | IDs affected |
|---|---|---|---|---|
| — | #01–#05 | No separate teacher checkpoint meetings were held before submission (Lina, 4 Dec 2026). | Changes were driven by my own reviews at the end of each iteration, listed below. | — |

**What changed after each iteration review (own reviews):**

| Date | Review | Finding | What changed | IDs affected |
|---|---|---|---|---|
| 2 Dec | End of iteration 1 (local) | All content worked in 3 languages, but the front page looked like a plain CV | 3 interactive design directions compared; Editorial Motion chosen (DD-07); prompts 02 and 04 rewritten | FR-09, DD-07 |
| 2–3 Dec | Journey test (Safari, Chrome) | D-01…D-07, e.g. chapters 2 and 4 could not be scrolled | Pinned rows got stops and internal scroll; native ↑/↓; no trackpad back gesture | FR-09, AC-07 |
| 4 Dec | Language review | Long Russian nav labels, Kazakh surname spelling, missing DMU achievement | Shorter ru labels, «Калданова», DMU row added, ҚАЗ · РУС · ENG switcher | FR-02, FR-06, AC-02 |
| 4 Dec | User test + Lighthouse | D-15, D-16 on iPhone; Performance 62 with a hidden layout shift (D-18) | Fixes, GSAP after first paint, live median 86 | AC-07, AC-10, NFR-06 |
| 4 Dec | Agentic review | 19 findings | 8 accepted, 5 corrected, 5 rejected; release v1.0.0 | AC-03, AC-09, AC-10, AC-12, NFR-05 |
