# Prompt 06 — Testing · Testing phase

---

Help me execute the test plan in `docs/testing.md` (T6).

1. Write two dev-only Node scripts with no dependencies:
   - `tools/check-i18n.js`: loads the 3 content files, compares their key structure including array lengths, and reports missing or extra keys, empty strings and leftover `TODO`. It exits with code 1 on any problem.
   - `tools/check-sizes.js`: walks the deployable files (`*.html`, `.htaccess`, `assets/`, `content/`) and fails if any HTML/JS file is ≥ 1 MB, `.htaccess` ≥ 10 kB or any other file ≥ 10 MB. It also prints the total size.
2. Run both scripts and `grep -rn "innerHTML" assets/js`, and show me the output.
3. Review the code for each test case TC-01 to TC-18 and predict which might fail and why. Fix only real bugs, and log each one in the "Defects" table with an ID (D-01 …).
4. Produce a step-by-step checklist I can follow by hand for the tests that need a browser or another person
   (Lighthouse, WAVE, the W3C validator, a real phone, the user test). I'll run them and fill in Result and Evidence myself.

Don't mark any test as passed unless you actually ran it. Say which ones you could and couldn't run.
