#!/usr/bin/env node
/* build-release.js — dev-only release step (A-04, DD-09). Not uploaded to the host. No dependencies.
 * Run: node tools/build-release.js
 * Copies the deployable files (root *.html, .htaccess, assets/, content/) into release/site/ and
 * minifies only there; the source files stay readable:
 *   - our CSS: comments and extra whitespace removed (strings untouched, /*! comments kept)
 *   - our JS and content/*.js: comments, indentation and blank lines removed; line breaks are kept,
 *     so automatic semicolon insertion cannot change meaning (strings, regex literals and /*! kept)
 *   - assets/vendor/ (GSAP, with its license headers), fonts, OFL licenses, images and HTML: copied as is
 * Then it checks the result: every JS file still compiles, each content file gives exactly the same
 * SITE_CONTENT as its source, and tools/check-sizes.js passes on release/site/. Zips it if `zip` exists.
 * Exits with code 1 on any problem.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "release", "site");
const SKIP = new Set([".DS_Store"]);
const COPY_AS_IS = /^assets\/vendor\//; // third-party files keep their exact bytes and license headers

/* ---------- file list (same deployable set as check-sizes.js) ---------- */
function walk(dir, list) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (SKIP.has(e.name)) return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else if (e.isFile()) list.push(full);
  });
}

function deployable() {
  const list = [];
  fs.readdirSync(ROOT, { withFileTypes: true }).forEach(function (e) {
    if (e.isFile() && (e.name.endsWith(".html") || e.name === ".htaccess")) list.push(path.join(ROOT, e.name));
  });
  ["assets", "content"].forEach(function (d) { walk(path.join(ROOT, d), list); });
  return list.map(function (f) { return path.relative(ROOT, f).split(path.sep).join("/"); }).sort();
}

/* ---------- CSS ---------- */
function minifyCss(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      const stop = end === -1 ? src.length : end + 2;
      if (src[i + 2] === "!") out += src.slice(i, stop); // keep license comments
      i = stop;
      continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (/\s/.test(c)) {
      while (i < src.length && /\s/.test(src[i])) i++;
      out += " ";
      continue;
    }
    out += c;
    i++;
  }
  /* Only around { } ; , is whitespace never meaningful. Spaces before ":" are kept (".a :focus" is a
   * descendant selector) and spaces inside calc() are kept (they are required around + and -). */
  return out
    .replace(/\s*([{};,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim() + "\n";
}

/* ---------- JS ---------- */
const REGEX_BEFORE = /[(,=:[!&|?{};+\-*%<>~^]$/;
const REGEX_KEYWORD = /(?:^|[^\w$])(?:return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else)$/;

/* Removes comments (except /*!), keeps everything else byte for byte, including line breaks. */
function stripJsComments(src) {
  let out = "";
  let i = 0;
  let last = ""; // output so far without trailing whitespace, for the regex-or-division decision
  const push = function (s) { out += s; const t = out.replace(/\s+$/, ""); last = t.slice(-12); };
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (c === "/" && n === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && n === "*") {
      const end = src.indexOf("*/", i + 2);
      const stop = end === -1 ? src.length : end + 2;
      const body = src.slice(i, stop);
      if (src[i + 2] === "!") push(body);
      else if (body.indexOf("\n") !== -1) out += "\n"; // keep a line break where one was
      else out += " ";
      i = stop;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      push(src.slice(i, j + 1));
      i = j + 1;
      continue;
    }
    if (c === "/" && (last === "" || REGEX_BEFORE.test(last) || REGEX_KEYWORD.test(last))) {
      let j = i + 1;
      let inClass = false;
      while (j < src.length) {
        const d = src[j];
        if (d === "\\") { j += 2; continue; }
        if (d === "[") inClass = true;
        else if (d === "]") inClass = false;
        else if (d === "/" && !inClass) break;
        else if (d === "\n") break; // not a regex after all: keep going as normal code
        j++;
      }
      if (src[j] === "/") {
        j++;
        while (j < src.length && /[a-z]/i.test(src[j])) j++; // flags
        push(src.slice(i, j));
        i = j;
        continue;
      }
    }
    push(c);
    i++;
  }
  return out;
}

function minifyJs(src) {
  return stripJsComments(src)
    .split("\n")
    .map(function (line) { return line.replace(/^\s+/, "").replace(/\s+$/, ""); })
    .filter(function (line) { return line !== ""; })
    .join("\n") + "\n";
}

/* ---------- checks ---------- */
function contentOf(code, lang, file) {
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: file });
  return JSON.stringify(sandbox.window.SITE_CONTENT[lang]);
}

function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const problems = [];
  let before = 0, after = 0;

  deployable().forEach(function (rel) {
    const src = path.join(ROOT, rel);
    const dst = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const ext = path.extname(rel).toLowerCase();
    const input = fs.readFileSync(src);
    let output = input;
    if (!COPY_AS_IS.test(rel) && (ext === ".css" || ext === ".js")) {
      const text = input.toString("utf8");
      const min = ext === ".css" ? minifyCss(text) : minifyJs(text);
      output = Buffer.from(min, "utf8");
      if (ext === ".js") {
        try { new vm.Script(min, { filename: rel }); }
        catch (e) { problems.push(rel + " does not compile after minifying: " + e.message); }
        const m = /^content\/(\w+)\.js$/.exec(rel);
        if (m) {
          try {
            if (contentOf(text, m[1], rel) !== contentOf(min, m[1], rel)) problems.push(rel + ": SITE_CONTENT differs after minifying");
          } catch (e) { problems.push(rel + ": " + e.message); }
        }
      }
      console.log("  min  " + rel.padEnd(42) + (input.length / 1024).toFixed(1).padStart(6) + " kB → " + (output.length / 1024).toFixed(1).padStart(6) + " kB");
    }
    fs.writeFileSync(dst, output);
    before += input.length;
    after += output.length;
  });

  console.log("Release in release/site/: " + (before / 1024).toFixed(1) + " kB → " + (after / 1024).toFixed(1) + " kB");
  if (problems.length) {
    problems.forEach(function (p) { console.log("✗ " + p); });
    process.exit(1);
  }

  /* Same host limits as the source (A-02). */
  try {
    execFileSync(process.execPath, [path.join(__dirname, "check-sizes.js"), OUT], { stdio: "inherit" });
  } catch (e) { process.exit(1); }

  const stamp = new Date().toISOString().slice(0, 10);
  const zipName = "site-" + stamp + ".zip";
  try {
    fs.rmSync(path.join(ROOT, "release", zipName), { force: true });
    execFileSync("zip", ["-qr", path.join("..", zipName), "."], { cwd: OUT });
    console.log("Zip: release/" + zipName);
  } catch (e) {
    console.log("zip not available: upload release/site/ as it is");
  }
  console.log("PASSED: minified copy built and checked");
}

main();
