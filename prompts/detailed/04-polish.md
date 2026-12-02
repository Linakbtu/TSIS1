# Prompt 04 — Editorial polish and micro-interactions · Implementation

---

Iteration 2, task 3: finish the Editorial Motion look across the whole site, without adding dependencies.
Re-read the "Concept" section in `AGENTS.md` and the reference `docs/design-reference/editorial-motion.dc.html` (match its look; don't copy its mockup syntax).

1. **Fonts.** Self-host **Inter Tight** (800, and 500 if used) and **Inter** (400, 600) as woff2 in `assets/fonts/`, from Google Fonts (SIL OFL).
   Include the Latin, Cyrillic and **Cyrillic Extended** subsets, add the OFL license files, and use `font-display: swap`.
   Make a temporary test page that renders `ӘәҒғҚқҢңӨөҰұҮүҺһІі Ёё Щщ` in both fonts so I can check it, then delete the page. Fill in `THIRD_PARTY.md`.
2. **Cursor follower:** a lilac circle (`mix-blend-mode: multiply`) that follows the pointer smoothly (GSAP `quickTo` or rAF) and grows over links, buttons and cards.
   Only enable it for `(hover: hover) and (pointer: fine)` and when motion is allowed. **Never hide the native cursor.** Use `pointer-events: none` and `aria-hidden`.
3. **Magnetic buttons:** the hero CTA and the form submit pull slightly toward the pointer (max about 12 px) and spring back on leave. Desktop pointer only.
4. **Card tilt:** outlined cards tilt slightly with perspective on hover, and the offset shadow turns lilac, as in the reference. They must also have a clear `:focus-visible` style for keyboard users.
5. **Reveals:** big headings slide up out of a masked line when they enter the viewport; body text fades in, staggered.
   Language switching cross-fades the text.
6. **Classic view (`cv.html`):** apply the same visual language (type, outlines, offset-shadow cards, kicker labels) but **no motion**. Keep it print-friendly.
7. **404:** "This road doesn't exist", in the editorial style, with the LK coin rolling off a broken line (static under reduced motion).
8. **Favicon and Open Graph:** the LK favicon. If you add Open Graph meta, the description must come from content in the current language.
9. List every text and background colour pair you used with its contrast ratio. Each must be at least 4.5:1, or 3:1 for text 24 px and up.

All motion must be off under `prefers-reduced-motion`. Don't change any facts in `content/*.js`.
Show a plan first. At the end, list what changed and the file sizes before and after.
