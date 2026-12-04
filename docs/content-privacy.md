# T2 — Content, privacy and ethics

## 1. Content inventory (all three languages)

All text is in `content/en.js`, `content/ru.js` and `content/kk.js`, with identical keys.

| Content item | EN | RU | KK | Source / owner | Notes |
|---|---|---|---|---|---|
| Name, role, intro | ✓ | ✓ | ✓ | Lina | Check the Cyrillic spelling: RU «Лина Калданова», KK «Лина Калданова» |
| Education: KBTU, SITE, programme, years | ✓ | ✓ | ✓ | Lina | |
| School: KursAnt, Kaskelen, honours | ✓ | ✓ | ✓ | Lina | |
| Completed courses + descriptions | ✓ | ✓ | ✓ | Lina (descriptions drafted from course titles) | Each description checked against what was actually studied: correct (confirmed by Lina on the live site, 4 Dec 2026; ai-log row 1) |
| Current and next-semester courses | ✓ | ✓ | ✓ | Lina | Official RU/KK course names may differ, so compare with the KBTU portal |
| Skills | ✓ | ✓ | ✓ | Lina | |
| MoodFlix project | ✓ | ✓ | ✓ | Lina + team (3 people) | No link (README has student IDs). Teammates aren't named. |
| AlmaPass project + GitHub link | ✓ | ✓ | ✓ | Lina + team; repo owner `Noth1ngsnew` | Repo owner's permission confirmed by Lina, 4 Dec 2026 (§2). The privacy page says the link shows the owner's GitHub username. Check the repo for secrets or IDs. |
| Achievements and activities | ✓ | ✓ | ✓ | Lina | Math olympiads and competitions aren't named (names not remembered) and no placings are claimed. DMU Kazakhstan grant: only "advanced to the 2nd round" is claimed, no result |
| Hobbies | ✓ | ✓ | ✓ | Lina | Marvel is mentioned in text only, with no images or logos |
| Future plans | ✓ | ✓ | ✓ | Lina | |
| Contact: KBTU email, LinkedIn, GitHub | ✓ | ✓ | ✓ | Lina | |
| Privacy statement | ✓ | ✓ | ✓ | Lina | |
| Navigation, buttons, validation messages, metadata | ✓ | ✓ | ✓ | Lina | |
| LK monogram and coin, rotating badge, postcard stamp, 404 road scene | — | — | — | Original SVG/CSS made with AI assistance; owner Lina | No third-party images |
| Fonts | — | — | — | Third party | SIL OFL, listed in THIRD_PARTY.md |
| GSAP library | — | — | — | GreenSock | Standard No Charge License, listed in THIRD_PARTY.md |

There are no photographs, certificates or scanned documents on the site.

## 2. Classification of personal details

| Detail | Classification | Reason |
|---|---|---|
| First name and surname | Public | Needed to identify the site owner |
| Patronymic (Qairatqyzy) | Omitted | Not needed |
| Photo | Omitted | Replaced by the LK monogram |
| University, school (SITE), programme, year of study | Public | Required content |
| Previous school name and town | Public | Required content. The town is shown only as the school's location. |
| Hometown, home address | Omitted | Private |
| Phone number, Telegram | Omitted | Private (no Telegram anyway) |
| Student ID, grades, GPA, documents | Omitted | Forbidden by the brief |
| "Graduated with honours" | Public | An achievement, not a grade |
| KBTU email | Public | Contact method; a university address rather than a personal one |
| LinkedIn, GitHub | Public | Professional links |
| Course list and descriptions | Public | Required content |
| Team members' names, MoodFlix repository | Omitted | Other people's data; the repo contains student IDs |
| AlmaPass repository link | Public (permission confirmed) | Owned by another account; the URL shows the owner's GitHub username, as the privacy page states |
| DMU Kazakhstan grant competition: reached the 2nd round in 11th grade | Public | An achievement stated by Lina; no score, documents or result beyond the round are shown |
| Volunteering at school with the Almaty Volunteers League (named as it was called then) | Public | An activity stated by Lina; only the organisation is named, no other people |
| Planned course IT Project Management ("Next" step of the future path) | Public | A study plan stated by Lina; general level only, like the other plans |
| Hobbies, favourite colours | Public | Personal but harmless; chosen by Lina |
| Plans (master's in management, Italy) | Public | Required content; general level only |

**Permission from other people:** no other person is named or shown. The only external item is the AlmaPass repository link, which needs the repo owner's OK.
Permission from the AlmaPass repository owner: confirmed by Lina, 4 Dec 2026.

## 3. Privacy and ethical risk assessment

| Risk | Description | Mitigation |
|---|---|---|
| Oversharing | Personal sites tempt people to publish too much, such as a photo, hometown, phone number or detailed plans | The classification above. No photo, address, phone, IDs or grades. Plans are stated in general terms only. |
| Copyright | AI-generated art or code may imitate protected works (Marvel characters, game sprites, the KBTU logo) | Only original SVG/CSS artwork (monogram, coin, badge, stamp, 404 scene). Marvel is mentioned only as text. Libraries and fonts are listed with their licenses. |
| False claims | The AI may invent achievements, skill levels or project results | AGENTS.md forbids invented facts. Lina reviews every string. Course descriptions were checked by Lina (4 Dec 2026). Competitions aren't named. |
| Bias and errors in generated text | Machine-translated Kazakh or Russian may be wrong or sound unnatural. Generated text may sound generic or overstated. | Lina reviews all three languages herself. A native speaker reads the KK and RU versions during user testing. Wording is kept factual. |
| Account security | GitHub, InfinityFree, email and LinkedIn accounts could be compromised, or credentials could leak into the repo | Use 2FA on GitHub and email, and a unique password for InfinityFree. Never commit credentials (.gitignore). Don't submit passwords. FTP passwords are kept out of the repo. |
| Visitor privacy | Visitors could be tracked or their messages stored | No analytics or trackers. The form uses mailto, so nothing is stored. The privacy page explains the host's technical cookie. |

## 4. Contact method

The contact options are the KBTU email (also via the "postcard" mailto form), LinkedIn and GitHub.
No phone number, personal email or messenger is exposed.
