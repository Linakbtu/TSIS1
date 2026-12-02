# Prompt 10 — Release preparation · Launch phase

---

Prepare release v1.0.0 (T8).

1. Run `node tools/check-i18n.js` and `node tools/check-sizes.js`. Everything must pass.
2. Create `release/` (it's git-ignored) containing **only** the deployable files: `index.html`, `cv.html`, `privacy.html`, `404.html`, `.htaccess`, `assets/` and `content/`. Zip it as `release/lina-site-v1.0.0.zip`.
3. Update `README.md` (live URL placeholder, features, how to run) and check `THIRD_PARTY.md` is complete.
4. Give me the exact git commands to commit, tag `v1.0.0` and push. Don't run push yourself.
5. Draft `04_Demo.txt` from `docs/deploy.md` §6 with the TODOs I need to fill in (URL, commit hash, date, known limitations).
