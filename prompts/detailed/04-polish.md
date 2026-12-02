# Prompt 04 — Visual and motion polish · Implementation

---

Iteration 2, task 3: make the site look distinctive and finished, without adding dependencies. Work within `AGENTS.md`.

1. **Fonts:** choose 2–3 Google Fonts under the OFL that include **Kazakh Cyrillic**: a characterful display font for headings, a readable body font and a monospace font for the terminal.
   Self-host them as woff2 in `assets/fonts/` (subset to Latin + Cyrillic + Cyrillic Extended if possible) with their OFL license files. Add `font-display: swap`.
   Create a temporary test page that renders `ӘәҒғҚқҢңӨөҰұҮүҺһІі Ёё Щщ` in each font so I can check it, then delete the page. Fill in `THIRD_PARTY.md`.
2. **Typography and layout:** a clear type scale, generous spacing, comfortable line length and consistent card styles across the journey and the classic view.
3. **Micro-interactions with GSAP or CSS** (all disabled under reduced motion):
   the hero name reveals letter by letter on load, buttons and links pull slightly toward the cursor (desktop only), language switching cross-fades text, and the postcard "stamp" animates when the form is sent successfully.
4. **Page polish:** a nice-looking 404 ("This road doesn't exist", with the coin rolling off a broken road), a print-friendly `cv.html`, and a favicon. If you add Open Graph meta, make the description translated.
5. Check contrast for every text and background pair and list them in your summary.

Don't change any facts in `content/*.js`. Show a plan first. At the end, list the before/after changes and their performance impact (file sizes).
