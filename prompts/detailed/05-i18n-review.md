# Prompt 05 — Three-language review · Quality

---

Review the multilingual experience against FR-02, AC-02, AC-03, AC-13 and the TSIS rule that "untranslated or misleading text counts as an incomplete requirement".

1. Search every HTML and JS file for hardcoded visible text (including `aria-label`, `alt`, `title`, `placeholder` and validation messages) that bypasses `content/*.js`. List each one with file:line, then fix it.
2. Check that `<html lang>`, `<title>`, the meta description and any Open Graph text change on every page in all 3 languages.
3. Compare `en.js`, `ru.js` and `kk.js` **string by string**. Report:
   (a) meaning differences between languages, (b) awkward or unnatural Russian or Kazakh, (c) terminology that's inconsistent (for example the same course named two ways),
   (d) Kazakh-specific letters written with Russian look-alikes (ә→а, қ→к, ң→н, ө→о, ұ/ү→у, і→и).
   **Show me a table of suggestions. Don't change content files until I approve each change.** I'm the final reviewer of my own language versions.
4. Check that long Kazakh and Russian words don't overflow buttons or cards at 360 px (`hyphens: auto` with the right `lang`, wrapping and so on).
