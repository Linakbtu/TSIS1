/* i18n.js — language engine (FR-02, AC-02, AC-03).
 * Resolves the language (?lang= → localStorage['lk-lang'] → navigator.language → en),
 * fills every [data-i18n] node with textContent, sets <html lang>, <title>, the page's meta description and Open Graph tags,
 * marks the active switcher link, adds ?lang= to same-site page links and dispatches "lk:langchange" on document.
 * Exposes window.LK.i18n. Text is set with textContent only (no HTML strings). */
(function () {
  "use strict";

  var STORAGE_KEY = "lk-lang";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var LK = (window.LK = window.LK || {});

  function isSupported(lang) {
    return SUPPORTED.indexOf(lang) !== -1 && !!(window.SITE_CONTENT && window.SITE_CONTENT[lang]);
  }

  function readStorage() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function writeStorage(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: language still works for this page */ }
  }

  /* Order: URL parameter, saved choice, browser language, English. */
  function resolve() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && isSupported(fromUrl.toLowerCase())) {
      writeStorage(fromUrl.toLowerCase());
      return fromUrl.toLowerCase();
    }
    var saved = readStorage();
    if (saved && isSupported(saved)) return saved;
    var browserLangs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < browserLangs.length; i++) {
      var prefix = String(browserLangs[i]).slice(0, 2).toLowerCase();
      if (isSupported(prefix)) return prefix;
    }
    return DEFAULT_LANG;
  }

  /* Reads a dotted path such as "contact.form.errors.nameRequired" or "journey.chapters.2.navLabel". */
  function lookup(obj, path) {
    var parts = path.split(".");
    for (var i = 0; i < parts.length; i++) {
      if (obj == null) return undefined;
      obj = obj[parts[i]];
    }
    return obj;
  }

  function fill(template, vars) {
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
    });
  }

  /* Translate a key in the current (or given) language. Falls back to English, then to the key itself. */
  function t(path, vars, lang) {
    var content = window.SITE_CONTENT || {};
    var value = lookup(content[lang || i18n.current], path);
    if (value === undefined) value = lookup(content[DEFAULT_LANG], path);
    if (value === undefined) {
      if (window.console) console.warn("[i18n] missing key:", path);
      return path;
    }
    return typeof value === "string" ? fill(value, vars) : value;
  }

  function content() {
    return window.SITE_CONTENT[i18n.current];
  }

  /* data-i18n-attr="aria-label:ui.openTerminal; title:ui.openTerminal" */
  function applyAttrs(el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var idx = pair.indexOf(":");
      if (idx < 1) return;
      var attr = pair.slice(0, idx).trim();
      var key = pair.slice(idx + 1).trim();
      el.setAttribute(attr, t(key));
    });
  }

  /* Switcher links: real ?lang= links that keep the current #hash; the active one gets aria-current. */
  function updateSwitcher() {
    var links = document.querySelectorAll("[data-lang-link]");
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var lang = link.getAttribute("data-lang-link");
      link.textContent = t("meta.langShort", null, lang);
      link.setAttribute("lang", lang);
      link.setAttribute("title", t("meta.langName", null, lang)); // title, not aria-label: keeps the visible text as the accessible name (WCAG 2.5.3)
      link.setAttribute("href", "?lang=" + lang + window.location.hash);
      if (lang === i18n.current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }

  /* Same-site page links (index, cv, privacy) carry ?lang= too, so the language survives a page change
   * even when localStorage is blocked (AC-03). Idempotent: an existing ?lang= is replaced. */
  var PAGE_LINK = /^(\/?(?:index|cv|privacy)\.html)(?:\?lang=[a-z]+)?(#.*)?$/;
  function updatePageLinks() {
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var m = PAGE_LINK.exec(links[i].getAttribute("href"));
      if (m) links[i].setAttribute("href", m[1] + "?lang=" + i18n.current + (m[2] || ""));
    }
  }

  function applyMeta() {
    var page = document.body.getAttribute("data-page") || "journey";
    document.documentElement.setAttribute("lang", t("meta.htmlLang"));
    document.title = t("meta.titles." + page);
    var desc = document.querySelector('meta[name="description"]');
    var description = t("meta.descriptions." + page); // one description per page (K4)
    if (desc) desc.setAttribute("content", description);
    /* Open Graph: same title and description in the current language (static HTML holds the English
     * defaults, which is what crawlers that don't run JS will read). */
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", t("meta.ogLocale"));
  }

  /* Fill static nodes under root (default: whole document). */
  function apply(root) {
    root = root || document;
    var nodes = root.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    var attrNodes = root.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) applyAttrs(attrNodes[j]);
    if (root === document) {
      applyMeta();
      updateSwitcher();
      updatePageLinks();
    }
  }

  /* A ?lang= in the address wins over the saved choice on reload, so an in-page switch rewrites it
   * (R-02, AC-03). The #hash and any other parameter are kept; no new history entry. */
  function updateUrl(lang) {
    var params = new URLSearchParams(window.location.search);
    if (!params.has("lang")) return; // nothing to override: localStorage is enough
    params.set("lang", lang);
    try { history.replaceState(history.state, "", window.location.pathname + "?" + params.toString() + window.location.hash); }
    catch (e) { /* file:// or sandboxed: the saved choice still applies */ }
  }

  /* Switch language without reloading (used by the terminal's `lang` command, AC-11). */
  function set(lang) {
    if (!isSupported(lang)) return false;
    i18n.current = lang;
    writeStorage(lang);
    updateUrl(lang);
    apply(document);
    document.dispatchEvent(new CustomEvent("lk:langchange", { detail: { lang: lang } }));
    return true;
  }

  var i18n = {
    current: DEFAULT_LANG,
    supported: SUPPORTED.slice(),
    resolve: resolve,
    set: set,
    t: t,
    content: content,
    apply: apply,
    updateSwitcher: updateSwitcher // journey.js calls it after replacing the #hash with the current chapter
  };

  /* Keep switcher hrefs in sync with the current chapter/section. */
  window.addEventListener("hashchange", updateSwitcher);

  LK.i18n = i18n;
})();
