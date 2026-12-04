#!/usr/bin/env node
/* check-sizes.js — dev-only file size check for InfinityFree (NFR-06, A-02). Not uploaded to the host.
 * Run: node tools/check-sizes.js            (the source)
 *      node tools/check-sizes.js release/site   (another folder, e.g. the minified release copy)
 * Walks the deployable files (root *.html, .htaccess, assets/, content/) and fails if:
 *   - an .html or .js file is >= 1 MB (the host deletes it)
 *   - .htaccess is >= 10 kB
 *   - any other file is >= 10 MB
 * Prints every file, the total size, and a warning if the total is over the 2 MB goal.
 * Exits with code 1 on any failure. No dependencies.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, "..");
const KB = 1024, MB = 1024 * 1024;
const TOTAL_GOAL = 2 * MB;
const SKIP = new Set([".DS_Store"]);

function limitFor(rel) {
  const base = path.basename(rel);
  const ext = path.extname(rel).toLowerCase();
  if (base === ".htaccess") return { bytes: 10 * KB, label: "10 kB" };
  if (ext === ".html" || ext === ".js") return { bytes: MB, label: "1 MB" };
  return { bytes: 10 * MB, label: "10 MB" };
}

function walk(dir, files, skipped) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    const full = path.join(dir, e.name);
    if (SKIP.has(e.name)) { skipped.push(path.relative(ROOT, full)); return; }
    if (e.isDirectory()) walk(full, files, skipped);
    else if (e.isFile()) files.push(full);
  });
}

function collect() {
  const files = [], skipped = [];
  fs.readdirSync(ROOT, { withFileTypes: true }).forEach(function (e) {
    if (e.isFile() && (e.name.endsWith(".html") || e.name === ".htaccess")) files.push(path.join(ROOT, e.name));
  });
  ["assets", "content"].forEach(function (d) {
    const full = path.join(ROOT, d);
    if (fs.existsSync(full)) walk(full, files, skipped);
  });
  return { files: files.sort(), skipped };
}

function fmt(bytes) {
  if (bytes >= MB) return (bytes / MB).toFixed(2) + " MB";
  return (bytes / KB).toFixed(1) + " kB";
}

function main() {
  const { files, skipped } = collect();
  let total = 0, failures = 0;
  files.forEach(function (f) {
    const rel = path.relative(ROOT, f);
    const size = fs.statSync(f).size;
    const limit = limitFor(rel);
    const ok = size < limit.bytes;
    total += size;
    if (!ok) failures++;
    console.log((ok ? "  ✓ " : "  ✗ ") + fmt(size).padStart(9) + "  " + rel + (ok ? "" : "  (limit " + limit.label + ")"));
  });
  if (skipped.length) console.log("Skipped (not deployed): " + skipped.join(", "));
  console.log("Files: " + files.length + ", total: " + fmt(total) + " (" + total + " bytes)");
  if (total > TOTAL_GOAL) console.log("Warning: total is over the 2 MB goal (not a host limit)");
  if (failures) { console.log("FAILED: " + failures + " file(s) over the limit"); process.exit(1); }
  console.log("PASSED: all HTML/JS < 1 MB, .htaccess < 10 kB, other files < 10 MB");
}

main();
