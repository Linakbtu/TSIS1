/* terminal.js — the hidden "LK terminal" (FR-11, AC-10, AC-11, NFR-03).
 * A native <dialog> opened by the header button [data-terminal-open] or the ` key.
 * Commands print site content from window.SITE_CONTENT in the current language; command
 * names stay English on purpose (typed syntax, DD-08). All output is built with DOM nodes and
 * textContent only, so typed input can never inject HTML. Exposes window.LK.terminal. */
(function () {
  "use strict";

  var LK = (window.LK = window.LK || {});
  var MOTION_OK = "(prefers-reduced-motion: no-preference)";

  /* Order = order in `help` and in Tab completion. Eggs are hidden from help. */
  var COMMANDS = ["help", "about", "education", "courses", "projects", "skills", "hobbies",
    "future", "contact", "lang", "clear", "exit"];
  var EGGS = ["bake", "dance", "sudo", "hello", "hi", "сәлем", "привет"];
  var CHIPS = ["help", "about", "education", "courses", "projects", "skills", "hobbies",
    "future", "contact", "lang kk", "lang ru", "lang en", "clear"];

  var els = {};
  var history = [];      // session only, never stored (privacy)
  var histPos = 0;
  var opener = null;     // element that had focus before opening
  var welcomed = false;
  var submitted = null;  // last command text, until the field has been confirmed empty (D-16)

  function t(path, vars) { return LK.i18n.t(path, vars); }
  function c() { return LK.i18n.content(); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------- output helpers ---------- */

  function print(node) {
    els.log.appendChild(node);
    return node;
  }

  /* Scroll only the log (never the page): show the newest output, but if it is taller than
   * the log, stop with the typed command at the top so the answer is read from its start. */
  function reveal(fromNode) {
    var log = els.log;
    var bottom = log.scrollHeight - log.clientHeight;
    var top = fromNode ? fromNode.offsetTop - 8 : bottom; // log is position: relative (its offsetParent)
    log.scrollTop = Math.max(0, Math.min(top, bottom));
  }

  function line(text, cls) {
    return print(el("p", "terminal__line" + (cls ? " terminal__line--" + cls : ""), text));
  }

  function heading(text) { return line(text, "head"); }

  function list(items) {
    var ul = el("ul", "terminal__list");
    items.forEach(function (text) { ul.appendChild(el("li", null, text)); });
    return print(ul);
  }

  /* A line "label: <a>". mailto links open in place; others get a new tab + hidden notice. */
  function linkLine(label, href, text) {
    var p = el("p", "terminal__line");
    if (label) p.appendChild(document.createTextNode(label + ": "));
    var a = el("a", "terminal__link", text);
    a.href = href;
    if (href.indexOf("mailto:") !== 0) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", "visually-hidden", " " + t("ui.externalLink")));
    }
    p.appendChild(a);
    return print(p);
  }

  function echo(raw) {
    var p = el("p", "terminal__line terminal__line--echo");
    p.appendChild(el("span", "terminal__echo-prompt", t("terminal.prompt")));
    p.appendChild(document.createTextNode(" " + raw));
    return print(p);
  }

  /* ---------- commands ---------- */

  var run = {
    help: function () {
      var h = c().terminal.help;
      heading(h.title);
      var dl = el("dl", "terminal__help");
      Object.keys(h).forEach(function (name) {
        if (name === "title") return;
        dl.appendChild(el("dt", null, name)).setAttribute("lang", "en"); // command names are English (DD-08, WCAG 3.1.2)
        dl.appendChild(el("dd", null, h[name]));
      });
      print(dl);
    },
    about: function () {
      var hero = c().hero;
      heading(hero.name);
      line(hero.role);
      line(hero.intro);
    },
    education: function () {
      var e = c().education;
      heading(e.school.title);
      line(e.school.name + " · " + e.school.city + " · " + e.school.result);
      heading(e.university.title);
      list([
        e.labels.school + ": " + e.university.school,
        e.labels.programme + ": " + e.university.programme,
        e.labels.started + ": " + e.university.since,
        e.labels.year + ": " + e.university.year
      ]);
      var a = c().activities; // achievements belong to the school chapter on the journey
      heading(a.title);
      list(a.items.map(function (x) { return x.title + " — " + x.desc; }));
    },
    courses: function () {
      var co = c().courses;
      heading(co.completedTitle + " (" + co.completed.length + ")");
      list(co.completed.map(function (x) { return x.name; }));
      heading(co.currentTitle);
      list(co.current);
      heading(co.nextTitle);
      list(co.next);
    },
    projects: function () {
      var p = c().projects;
      p.items.forEach(function (item) {
        heading(item.name);
        line(p.labels.status + ": " + item.status);
        line(item.desc);
        line(p.labels.stack + ": " + item.stack.join(", "));
        line(p.labels.role + ": " + item.role); // same fields as the projects chapter (FR-05)
        if (item.link) linkLine("", item.link, p.labels.link);
        else if (item.linkNote) line(item.linkNote, "muted");
      });
    },
    skills: function () {
      var s = c().skills;
      heading(s.title);
      line(s.items.join(" · "));
    },
    hobbies: function () {
      var h = c().hobbies;
      heading(h.title);
      list(h.items.map(function (x) { return x.title + " — " + x.desc; }));
    },
    future: function () {
      var f = c().future;
      heading(f.title);
      line(f.text);
    },
    contact: function () {
      var ct = c().contact;
      heading(ct.title);
      linkLine(ct.links.email, "mailto:" + ct.emailAddress, ct.emailAddress);
      linkLine(ct.links.linkedin, ct.linkedinUrl, ct.linkedinUrl.replace(/^https:\/\/(www\.)?/, ""));
      linkLine(ct.links.github, ct.githubUrl, ct.githubUrl.replace(/^https:\/\//, ""));
    },
    lang: function (arg) {
      if (arg && LK.i18n.set(arg)) line(t("terminal.langChanged"));
      else line(t("terminal.langUsage"), "muted");
    },
    clear: function () { els.log.textContent = ""; },
    exit: function () { els.dialog.close(); },
    bake: function () { line(t("terminal.eggs.bake")); },
    dance: function () {
      line(t("terminal.eggs.dance"));
      var coin = document.querySelector("[data-coin]");
      if (!coin || !window.matchMedia(MOTION_OK).matches) return;
      coin.classList.remove("is-dancing");
      void coin.offsetWidth; // restart the animation if it is typed twice
      coin.classList.add("is-dancing");
      window.setTimeout(function () { coin.classList.remove("is-dancing"); }, 1300);
    },
    sudo: function () { line(t("terminal.eggs.sudo")); },
    hello: function () { line(t("terminal.eggs.hello")); }
  };
  run.hi = run["сәлем"] = run["привет"] = run.hello;

  function execute(raw) {
    var input = raw.trim();
    if (!input) return;
    var start = echo(input);
    history.push(input);
    histPos = history.length;
    var parts = input.toLowerCase().split(/\s+/);
    var cmd = parts[0];
    if (Object.prototype.hasOwnProperty.call(run, cmd)) run[cmd](parts[1]);
    else line(t("terminal.unknown", { cmd: input }), "muted"); // inserted as text by textContent
    if (start.parentNode) reveal(start); // `clear` removes the echo line
  }

  /* ---------- input keys: history and Tab completion ---------- */

  function complete() {
    var value = els.input.value.trim().toLowerCase();
    if (!value || value.indexOf(" ") !== -1) return false;
    var matches = COMMANDS.filter(function (name) { return name.indexOf(value) === 0; });
    if (matches.length === 1) {
      els.input.value = matches[0] + (matches[0] === "lang" ? " " : "");
    } else if (matches.length > 1) {
      line(matches.join("  "), "muted").setAttribute("lang", "en");
      reveal();
    } else {
      return false;
    }
    return true;
  }

  function onInputKey(e) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Tab") submitted = null; // field changed on purpose
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.stopPropagation();
      if (!history.length) return;
      e.preventDefault();
      histPos += e.key === "ArrowUp" ? -1 : 1;
      histPos = Math.max(0, Math.min(history.length, histPos));
      els.input.value = history[histPos] || "";
      syncCursor();
    } else if (e.key === "Tab" && !e.shiftKey) {
      if (complete()) { e.preventDefault(); syncCursor(); } // otherwise Tab moves focus as usual (no keyboard trap)
    }
  }

  /* ---------- submitting a line (D-16) ----------
   * The field is emptied after every command. On iPhone, the keyboard's predictive text can commit its
   * pending word just after the form is submitted and put the command back into the field, so the next
   * text was appended to it ("help. [name]"). So the field is cleared again after the keyboard has
   * finished (next task), and the first input event after a command drops the old command text if the
   * keyboard re-inserted it. */
  function clearInput() {
    els.input.value = "";
    syncCursor();
  }

  function submitLine() {
    var value = els.input.value;
    submitted = value.trim();
    clearInput();
    execute(value);
    window.setTimeout(function () {
      if (submitted !== null && els.input.value.trim() === submitted) clearInput();
    }, 0);
  }

  function onInput(e) {
    if (submitted && e.inputType !== "insertFromPaste") {
      var value = els.input.value;
      if (value.slice(0, submitted.length).toLowerCase() === submitted.toLowerCase()) {
        els.input.value = value.slice(submitted.length).replace(/^[\s.]+/, ""); // ". " = iOS double-space shortcut
      }
    }
    submitted = null;
    syncCursor();
  }

  /* The CSS block cursor shows only while the field is empty. */
  function syncCursor() {
    els.field.classList.toggle("has-text", els.input.value !== "");
  }

  /* ---------- open / close ---------- */

  function open() {
    if (els.dialog.open) return;
    opener = document.activeElement;
    els.dialog.showModal();
    setExpanded(true);
    if (!welcomed) { line(t("terminal.welcome")); welcomed = true; }
    els.input.focus();
  }

  function onClose() {
    setExpanded(false);
    var target = opener && document.contains(opener) ? opener : els.trigger;
    if (target && target.focus) target.focus();
    opener = null;
  }

  function setExpanded(isOpen) {
    if (els.trigger) els.trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  /* ` opens the terminal, except while typing somewhere or with a modifier held. The physical key is
   * checked (e.code), so it also works on Russian and Kazakh layouts, where that key types ё or another
   * letter (R-01); e.key covers layouts that put ` on a different key. */
  function isShortcut(e) {
    var isKey = e.key === "`" || (e.code === "Backquote" && !e.shiftKey);
    if (!isKey || e.ctrlKey || e.altKey || e.metaKey) return false;
    var tgt = e.target;
    return !(tgt && (tgt.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName)));
  }

  function onDocKey(e) {
    if (els.dialog.open || !isShortcut(e)) return;
    e.preventDefault();
    open();
  }

  /* ---------- before init (R-06) ----------
   * The terminal is built when the browser is idle (main.js). A click on the header button or the shortcut
   * before that is remembered, and init() opens the terminal as soon as it is ready. */
  var early = null;
  var pending = false;

  function listenEarly() {
    if (early) return;
    early = {
      trigger: document.querySelector("[data-terminal-open]"),
      click: function () { pending = true; },
      key: function (e) { if (isShortcut(e)) { e.preventDefault(); pending = true; } }
    };
    if (early.trigger) early.trigger.addEventListener("click", early.click);
    document.addEventListener("keydown", early.key);
  }

  function stopEarly() {
    if (!early) return;
    if (early.trigger) early.trigger.removeEventListener("click", early.click);
    document.removeEventListener("keydown", early.key);
    early = null;
  }

  /* ---------- build ---------- */

  function build() {
    var dialog = el("dialog", "terminal");
    dialog.id = "lk-terminal";
    dialog.setAttribute("aria-labelledby", "lk-term-title");

    var bar = el("div", "terminal__bar");
    var title = el("h2", "terminal__title");
    title.id = "lk-term-title";
    title.setAttribute("data-i18n", "terminal.title");
    var close = el("button", "terminal__close");
    close.type = "button";
    close.setAttribute("data-i18n-attr", "aria-label:ui.closeTerminal; title:ui.closeTerminal");
    close.appendChild(el("span", null, "×")).setAttribute("aria-hidden", "true");
    close.addEventListener("click", function () { dialog.close(); });
    bar.appendChild(title);
    bar.appendChild(close);

    var log = el("div", "terminal__log");
    log.setAttribute("role", "log");
    log.setAttribute("aria-live", "polite");

    var form = el("form", "terminal__form");
    form.setAttribute("autocomplete", "off");
    var prompt = el("span", "terminal__prompt");
    prompt.setAttribute("aria-hidden", "true");
    prompt.setAttribute("data-i18n", "terminal.prompt");
    var label = el("label", "visually-hidden");
    label.htmlFor = "lk-term-input";
    label.setAttribute("data-i18n", "terminal.inputLabel");
    var input = el("input", "terminal__input");
    input.id = "lk-term-input";
    input.type = "text";
    input.setAttribute("autocomplete", "off");
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("autocorrect", "off"); // Safari only; set here so the HTML stays valid (D-16)
    input.setAttribute("enterkeyhint", "send");
    var field = el("span", "terminal__field");
    field.appendChild(input);
    form.appendChild(prompt);
    form.appendChild(label);
    form.appendChild(field);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitLine();
    });
    input.addEventListener("keydown", onInputKey);
    input.addEventListener("input", onInput);
    els.field = field;

    var chips = el("div", "terminal__chips");
    chips.setAttribute("role", "group");
    chips.setAttribute("data-i18n-attr", "aria-label:terminal.chipsLabel");
    CHIPS.forEach(function (cmd) {
      var chip = el("button", "terminal__chip", cmd);
      chip.type = "button";
      chip.setAttribute("lang", "en"); // read with an English voice on kk/ru pages (WCAG 3.1.2)
      chip.addEventListener("click", function () {
        execute(cmd);
        if (dialog.open) input.focus();
      });
      chips.appendChild(chip);
    });

    dialog.appendChild(bar);
    dialog.appendChild(log);
    dialog.appendChild(form);
    dialog.appendChild(chips);
    dialog.addEventListener("close", onClose);
    /* Click on the backdrop (outside the box) closes it, like Esc. */
    dialog.addEventListener("click", function (e) {
      if (e.target !== dialog || e.detail === 0) return; // e.detail 0 = keyboard "click"
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
    document.body.appendChild(dialog);

    els.dialog = dialog;
    els.log = log;
    els.input = input;
    LK.i18n.apply(dialog);
  }

  /* terminal.css is not render-blocking (A-04): it is added here, when the terminal starts at idle time,
   * from the same folder as base.css (so the 404 page's absolute paths work too). The closed <dialog> is
   * not displayed, so nothing can show unstyled. */
  function loadStyles() {
    if (document.querySelector('link[href$="terminal.css"]')) return;
    var base = document.querySelector('link[rel="stylesheet"][href$="base.css"]');
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = base ? base.getAttribute("href").replace(/base\.css$/, "terminal.css") : "assets/css/terminal.css";
    document.head.appendChild(link);
  }

  function init() {
    stopEarly();
    if (!LK.i18n || typeof HTMLDialogElement !== "function") return; // very old browser: button stays inert
    loadStyles();
    build();
    els.trigger = document.querySelector("[data-terminal-open]");
    if (els.trigger) {
      els.trigger.setAttribute("aria-haspopup", "dialog");
      els.trigger.setAttribute("aria-controls", "lk-terminal");
      els.trigger.setAttribute("aria-expanded", "false");
      els.trigger.addEventListener("click", open);
    }
    document.addEventListener("keydown", onDocKey);
    document.addEventListener("lk:langchange", function () { LK.i18n.apply(els.dialog); });
    if (pending) { pending = false; open(); } // asked for before it was ready (R-06)
  }

  LK.terminal = { init: init, listenEarly: listenEarly, open: open, commands: COMMANDS.concat(EGGS) };
})();
