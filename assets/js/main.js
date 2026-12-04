/* main.js — bootstrap. Reads <body data-page>, resolves the language, fills static text,
 * renders lists and starts the contact form, then (when the browser is idle) the terminal and the print button.
 * Runs last (all scripts are classic <script defer>, so the DOM is ready). */
(function () {
  "use strict";

  var LK = window.LK;
  if (!LK || !LK.i18n || !window.SITE_CONTENT) {
    document.documentElement.classList.remove("no-js"); // D-18: never leave the page hidden
    return;
  }

  /* Work the first paint doesn't need (terminal, print button) runs when the browser is idle (DD-09). */
  function whenIdle(fn) {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 1500 });
    else window.setTimeout(fn, 200);
  }

  /* D-18: the page stays invisible (html.no-js, base.css) until the text is in, so the empty shell is
   * never painted and nothing jumps. Shown in the same step as the text, and also if rendering throws. */
  function showPage() {
    document.documentElement.classList.remove("no-js");
  }

  function render() {
    document.documentElement.classList.add("js");
    LK.i18n.current = LK.i18n.resolve();
    LK.i18n.apply(document);
    if (LK.render) LK.render.all(document);

    /* Home page: journey.js sets html.is-pinned and handles an initial #hash before the first paint;
     * everything that measures the layout or needs GSAP runs after it. */
    var journey = LK.journey && document.querySelector("[data-journey]");
    if (journey) {
      LK.journey.init();
      if (LK.motion) LK.motion.init(); // after journey: it reads the pause state journey.js sets
    } else if (window.location.hash) {
      /* Content was rendered after load, so re-apply a #hash target (e.g. ?lang=kk#projects). */
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" }); // instant: CSS smooth scrolling would animate from the top
    }
  }

  function boot() {
    try {
      render();
    } finally {
      showPage();
    }

    /* R-06: the form is cheap to start, so it works from the first paint (validation, length limits);
     * the terminal is still built at idle time, but a click or ` before that is remembered. */
    if (LK.contact) LK.contact.initAll(document);
    if (LK.terminal) LK.terminal.listenEarly();

    whenIdle(function () {
      var printBtn = document.querySelector("[data-print]");
      if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
      /* LK terminal: header button + ` key (FR-11, AC-10). */
      if (LK.terminal) LK.terminal.init();
    });
  }

  boot();
})();
