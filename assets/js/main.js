/* main.js — bootstrap. Reads <body data-page>, resolves the language, fills static text,
 * renders lists, starts the contact form and wires small page buttons (print).
 * Runs last (all scripts are classic <script defer>, so the DOM is ready). */
(function () {
  "use strict";

  var LK = window.LK;
  if (!LK || !LK.i18n || !window.SITE_CONTENT) return;

  function boot() {
    document.documentElement.classList.add("js");
    LK.i18n.current = LK.i18n.resolve();
    LK.i18n.apply(document);
    if (LK.render) LK.render.all(document);
    if (LK.contact) LK.contact.initAll(document);

    var printBtn = document.querySelector("[data-print]");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    /* LK terminal: header button + ` key (FR-11, AC-10). */
    if (LK.terminal) LK.terminal.init();

    /* Home page: journey.js sets up the road and handles the initial #hash itself (pinned track positions). */
    if (LK.journey && document.querySelector("[data-journey]")) {
      LK.journey.init();
      if (LK.motion) LK.motion.init(); // after journey: it reads the pause state journey.js sets
      return;
    }

    /* Content was rendered after load, so re-apply a #hash target (e.g. ?lang=kk#projects). */
    if (window.location.hash) {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" }); // instant: CSS smooth scrolling would animate from the top
    }
  }

  boot();
})();
