# Third-party components and assets

Every item used on the site must be listed here with its source, version and license (TSIS T2 and T3).

| Item | Version | Source | License | Used for |
|---|---|---|---|---|
| GSAP (core) — `assets/vendor/gsap.min.js` | 3.15.1 | npm package `gsap@3.15.1`, file `dist/gsap.min.js` (downloaded 2 Dec 2026 via cdn.jsdelivr.net/npm/gsap@3.15.1, self-hosted; no CDN at runtime) | GSAP Standard "No Charge" License, https://gsap.com/standard-license (free, including commercial use; license header kept in the file) | animations (loaded on `index.html` only) |
| GSAP ScrollTrigger — `assets/vendor/ScrollTrigger.min.js` | 3.15.1 | same package, file `dist/ScrollTrigger.min.js` | same | pinned horizontal journey track, scroll-linked coin and course counter |
| Inter Tight — `assets/fonts/inter-tight-800-{latin,cyrillic,cyrillic-ext}.woff2` | Google Fonts `intertight/v9`, weight 800 only | Google Fonts (`fonts.googleapis.com/css2?family=Inter+Tight:wght@800`), woff2 subsets downloaded 4 Dec 2026 and self-hosted; no Google request at runtime. Upstream: https://github.com/rsms/inter-tight | SIL Open Font License 1.1 — `assets/fonts/OFL-InterTight.txt` | display type: hero name, chapter titles and numbers, marquee, headings |
| Inter — `assets/fonts/inter-var-{latin,cyrillic,cyrillic-ext}.woff2` | Google Fonts `inter/v20`, variable, weights 400–700 (one file per subset) | Google Fonts (`fonts.googleapis.com/css2?family=Inter:wght@400;600;700`), downloaded 4 Dec 2026 and self-hosted. Upstream: https://github.com/rsms/inter | SIL Open Font License 1.1 — `assets/fonts/OFL-Inter.txt` | body text |
| Monospace font | — | none: the terminal uses the system monospace stack (`--font-mono` in `base.css`) | — | terminal, e-mail address |

Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ are in the cyrillic-ext subset and І і, Ё, Щ in the cyrillic subset. Rendering of all of them in both fonts was checked visually in Chrome (headless screenshot) and by Lina in Safari and Chrome on 4 Dec 2026.

## Original assets

- All illustrations (LK monogram and coin, rotating badge, postcard stamp, 404 road scene) are original SVG/CSS made for this project with AI assistance and reviewed by Lina Kaldanova. Owner: Lina Kaldanova.
- There are no photographs, no third-party images, no logos of KBTU or other organisations, and no Marvel or other copyrighted characters.
