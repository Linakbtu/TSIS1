#!/usr/bin/env node
/* check-i18n.js — dev-only translation check (NFR-07, A-01). Not uploaded to the host.
 * Run: node tools/check-i18n.js
 * Loads content/en.js, ru.js and kk.js, uses en as the reference and reports:
 *   - missing / extra keys, type mismatches and array length mismatches in ru and kk
 *   - empty strings (except the two intentional ones listed in ALLOWED_EMPTY)
 *   - any "TODO" left in a string value or in the file source (comments)
 * Exits with code 1 if anything is wrong. No dependencies.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const LANGS = ["en", "ru", "kk"];
const REFERENCE = "en";

// Intentionally empty strings, identified by project id (not array index).
const ALLOWED_EMPTY = [
  { list: "projects.items", id: "moodflix", key: "link" },     // repo is private, linkNote explains
  { list: "projects.items", id: "almapass", key: "linkNote" }  // has a public link, no note needed
];

function loadLang(lang) {
  const file = path.join(ROOT, "content", lang + ".js");
  const source = fs.readFileSync(file, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: file });
  const data = sandbox.window.SITE_CONTENT && sandbox.window.SITE_CONTENT[lang];
  if (!data) throw new Error(file + " does not define window.SITE_CONTENT." + lang);
  return { file, source, data };
}

function typeOf(v) {
  if (Array.isArray(v)) return "array";
  if (v === null) return "null";
  return typeof v;
}

// Is this empty string one of the allowed ones? parentPath is like "projects.items[0]".
function isAllowedEmpty(parentPath, parent, key) {
  return ALLOWED_EMPTY.some(function (a) {
    return parentPath.replace(/\[\d+\]$/, "") === a.list && parentPath !== a.list &&
      parent && parent.id === a.id && key === a.key;
  });
}

// Compares the structure of `other` against `ref`. Pushes problem strings into `out`.
function compare(ref, other, p, out) {
  const tr = typeOf(ref), to = typeOf(other);
  if (tr !== to) { out.push("type mismatch at " + p + ": " + tr + " vs " + to); return; }
  if (tr === "array") {
    if (ref.length !== other.length) out.push("array length at " + p + ": " + ref.length + " vs " + other.length);
    for (let i = 0; i < Math.min(ref.length, other.length); i++) compare(ref[i], other[i], p + "[" + i + "]", out);
  } else if (tr === "object") {
    Object.keys(ref).forEach(function (k) {
      if (!(k in other)) out.push("missing key " + join(p, k));
      else compare(ref[k], other[k], join(p, k), out);
    });
    Object.keys(other).forEach(function (k) {
      if (!(k in ref)) out.push("extra key " + join(p, k));
    });
  }
}

// Walks one language and checks string values: empty and TODO. Returns leaf count.
function checkValues(node, p, parent, key, parentPath, out) {
  const t = typeOf(node);
  if (t === "array") {
    let n = 0;
    node.forEach(function (v, i) { n += checkValues(v, p + "[" + i + "]", node, i, p, out); });
    return n;
  }
  if (t === "object") {
    let n = 0;
    Object.keys(node).forEach(function (k) { n += checkValues(node[k], join(p, k), node, k, p, out); });
    return n;
  }
  if (t === "string") {
    if (node.trim() === "" && !isAllowedEmpty(parentPath, parent, key)) out.push("empty string at " + p);
    if (/TODO/.test(node)) out.push("TODO in value at " + p + ": " + JSON.stringify(node));
  }
  return 1;
}

function join(p, k) { return p ? p + "." + k : k; }

function main() {
  let problems = 0;
  const loaded = {};
  LANGS.forEach(function (lang) {
    try { loaded[lang] = loadLang(lang); }
    catch (e) { console.error("✗ " + lang + ": " + e.message); problems++; }
  });
  if (problems) process.exit(1);

  LANGS.forEach(function (lang) {
    const out = [];
    const { source, data } = loaded[lang];
    if (lang !== REFERENCE) compare(loaded[REFERENCE].data, data, "", out);
    const leaves = checkValues(data, "", null, null, "", out);
    source.split("\n").forEach(function (line, i) {
      if (/TODO/.test(line)) out.push("TODO in source line " + (i + 1) + ": " + line.trim());
    });
    if (out.length) {
      console.log("✗ " + lang + ": " + leaves + " values, " + out.length + " problem(s)");
      out.forEach(function (m) { console.log("    - " + m); });
    } else {
      console.log("✓ " + lang + ": " + leaves + " values, OK" + (lang === REFERENCE ? " (reference)" : ", same structure as " + REFERENCE));
    }
    problems += out.length;
  });

  console.log("Allowed empty strings: " + ALLOWED_EMPTY.map(function (a) { return a.list + "[id=" + a.id + "]." + a.key; }).join(", "));
  if (problems) { console.log("FAILED: " + problems + " problem(s)"); process.exit(1); }
  console.log("PASSED: kk, ru and en have identical keys, no unexpected empty strings, no TODO");
}

main();
