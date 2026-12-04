# T8 — Deployment to InfinityFree

> Do steps 1–3 **today**. A new subdomain and its SSL certificate can take a while to become active.

## 1. Create the account and subdomain

1. Go to https://www.infinityfree.com and sign up. Use a unique password and save it in a password manager, **not in the repo**.
2. Create a hosting account and choose a **free subdomain** from the extensions InfinityFree offers.
   The brief's example is `YourStudentID.freedev.app`. A name-based subdomain avoids publishing your student ID.
3. Wait until the subdomain opens the InfinityFree default page.

## 2. Get HTTPS (free SSL)

1. In the InfinityFree client area, open your account and find the **free SSL certificate** section.
2. Request a certificate for your subdomain and follow the verification steps it shows.
3. When the certificate is installed, check that `https://<your-subdomain>` shows the padlock.
4. **Only then** upload `.htaccess` with the HTTPS redirect.
   If you redirect before SSL works, the site won't open.

## 3. What to upload

Upload these into the `lina-portfolio.freedev.app/htdocs/` folder (the domain's own folder in File Manager):

```
index.html  cv.html  privacy.html  404.html  .htaccess
assets/  content/
```

**Don't upload** `docs/`, `prompts/`, `tools/`, `.git/`, `README.md`, `AGENTS.md` or `CLAUDE.md`.

**Smaller upload (recommended):** run `node tools/build-release.js` first. It writes the same files, with CSS and our JS minified and checked, into `release/site/` and zips them into `release/site-<date>.zip`. Upload the **contents** of `release/site/` (A-04, DD-09). The source files in the repo stay readable.

Option A is the online **File Manager** in the InfinityFree control panel. Upload the files and keep the folder structure.
Option B is **FileZilla** (free FTP). Take the FTP host, user and port from the control panel's FTP details.
Connect, open `htdocs`, then drag the files in. Never commit FTP details.

## 4. `.htaccess` (under 10 kB)

```apache
# Force HTTPS (enable only after SSL is installed)
RewriteEngine On
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Custom 404
ErrorDocument 404 /404.html

# UTF-8 for text files
AddDefaultCharset UTF-8
AddCharset UTF-8 .html .css .js

# Cache static assets (CSS/JS 1 hour so re-uploads show quickly; fonts/SVG 30 days)
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 hour"
  ExpiresByType application/javascript "access plus 1 hour"
  ExpiresByType font/woff2 "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
</IfModule>
```

Claude Code generates this file in iteration 1. Check that it matches the version above.

## 5. After every upload, test the public URL

- Every page in **all three languages**, including Kazakh letters (TC-02, TC-04)
- Every navigation path, asset, the form and the terminal (TC-05, TC-10–12, TC-18)
- The mobile layout on a real phone (TC-14)
- HTTP → HTTPS redirect and the 404 page (TC-16, TC-17)

## 6. Release evidence (for `04_Demo.txt` and the report)

```
Public URL:        https://lina-portfolio.freedev.app
Final commit:      TODO (git rev-parse HEAD)
Release tag:       v1.0.0
Launch date:       TODO
Test credentials:  none (no login)
Known limitations: content needs JS (noscript fallback only); the contact form needs an email app; InfinityFree free-tier limits (speed, daily hits); TODO
```

Tag the release with `git tag -a v1.0.0 -m "TSIS #01 release"` and `git push origin v1.0.0`.
Also keep a zip of the uploaded files.
