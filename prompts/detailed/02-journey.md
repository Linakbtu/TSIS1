# Prompt 02 — The journey in the Editorial Motion style (iteration 2) · Implementation

---

Iteration 2, task 1: turn `index.html` into the interactive "Road" journey in the **Editorial Motion** style Lina chose.

**Context. Read first:**
- `AGENTS.md`: the "Concept" section has the section table, look and interactions.
- `docs/design-reference/editorial-motion.dc.html`: the visual reference for the hero, marquee and cards.
  It's a mockup made in a design tool, so **don't copy its runtime syntax** (`{{ }}`, `<x-dc>`, `<sc-for>`, `DCLogic`).
  Reproduce its look with our own HTML, CSS and JS, and take every text from `content/*.js`.
- `docs/design.md` (DD-05, DD-07) and `docs/requirements.md` (FR-09, AC-05, AC-07, AC-12).

**Setup**
- Download GSAP 3 core and ScrollTrigger (minified UMD builds from the official `gsap` npm package or gsap.com) into `assets/vendor/`.
  If you can't download, tell me exactly which files to put where and continue. Fill in the version and license in `THIRD_PARTY.md`.
  Load them with `defer` on `index.html` only.

**Build**
1. **Hero (`#start`).** Copy the reference's look: the kicker line, the giant two-line name (first name ink, surname burgundy) and the circular-text badge with "LK" in the centre.
   Add the intro and the round burgundy "Start the journey ↘" button, which scrolls to `#school`.
   Use fluid type (`clamp()`) so the surname fits at 360 px in all three languages.
   The badge ring text comes from content: add the keys to **all three** content files with the same meaning, and tell me which keys you added.
2. **Marquee band.** Under the hero, add a blue band tilted −1.2° with an endless ticker of `skills.items` and the completed course names, separated by ✦.
   It's decorative, so use `aria-hidden="true"`. The same information must also exist as real text in the courses chapter.
3. **The road (`#school` … `#future`).**
   - **Desktop (≥ 900 px, motion allowed):** pin the section and scrub a horizontal track of 6 chapter panels with ScrollTrigger as the user scrolls vertically.
   - **Each panel:** a huge outlined chapter number (02…07, CSS text-stroke), a place label, a title, text and outlined cards with hard offset shadows, in the reference's style.
   - **Progress road:** a thin line along the bottom of the pinned area. The burgundy **LK coin** rolls (translate + rotate) along it in sync with the scroll.
   - **Courses panel (AC-07):** each completed course card animates into a small "collected" row as it comes into view. The counter uses `ui.coursesCollected` and goes 0 → 9 / 9.
     It's an `aria-live="polite"` region that announces only when the count reaches 9.
   - **Mobile (< 900 px):** no pinning and no horizontal scroll. Panels stack vertically, the road is a vertical line on the left, and the coin moves down it with scroll.
   - **Reduced motion:** no pinning, scrubbing or rolling. Show static stacked panels with all content visible, and show the counter as 9 / 9.
4. **Contact (`#contact`):** keep the existing postcard form and restyle it as an outlined card with an offset shadow and a "stamp".
5. **Chapter nav:** keep the 8 buttons with an active state and `aria-current="step"`. They scroll to the right chapter in all three modes, including the right position inside the pinned horizontal track.
   The arrow keys and PageUp/PageDown move between chapters when focus isn't in a form field.
6. **Robustness:** use `gsap.matchMedia()` for the 3 modes. Re-render on `lk:langchange`, then call `ScrollTrigger.refresh()`.
   If GSAP fails to load, use the reduced-motion layout so nothing is blank. Animate only `transform` and `opacity`, and keep every file well under 1 MB.

**Acceptance criteria:** AC-01 (still true), AC-05, AC-07, AC-12, FR-09, NFR-01 and NFR-03.
Leave the cursor follower, magnetic buttons, card tilt and fonts for a later task (prompt 04).

Show a short plan first and wait for my OK. When done, tell me how to test each AC at 360, 768 and 1280 px and with reduced motion emulated in DevTools.
Also suggest commit messages.
