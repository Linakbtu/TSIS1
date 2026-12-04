/* motion.js — home page pointer effects and reveals (FR-09, NFR-03; iteration 2, task 3).
 *   Cursor follower — a lilac circle (mix-blend-mode: multiply) that follows the pointer and grows over
 *                     links, buttons, fields and cards. Decorative: aria-hidden, pointer-events: none.
 *                     The native cursor is never hidden.
 *   Magnetic        — [data-magnetic] buttons (hero CTA, form submit) lean up to 12 px toward the pointer.
 *   Card tilt       — pure CSS under html.has-fx (journey.css).
 *   Reveals         — big headings slide up out of a masked line, body text fades in, staggered
 *                     (IntersectionObserver: it sees real on-screen positions inside the pinned track).
 *   Language switch — after an in-page switch (terminal `lang`) the new text fades in.
 * Pointer effects need (hover: hover) and (pointer: fine), allowed motion and the header pause button off:
 * then html.has-fx is set. Reveals need allowed motion: then html.has-reveal is set. Without either class
 * nothing is hidden and nothing moves. Exposes window.LK.motion. */
(function () {
  "use strict";

  var LK = (window.LK = window.LK || {});
  var root = document.documentElement;
  var mqMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  var mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var MAGNET_MAX = 12;   // px
  var STAGGER = 80;      // ms between items revealed together
  var BIG = "a, button, input, textarea, select, label, .card";
  var REVEAL_TEXT = ".panel__place, .panel__lead, .panel__subtitle, .card, .email-row, .postcard";

  var cursor = null;
  var moveX = null;
  var moveY = null;
  var observer = null;
  var magnets = [];

  function gsapOk() { return !!(window.gsap && window.gsap.quickTo); }
  function paused() { return root.classList.contains("is-motion-paused"); }
  function fxAllowed() { return mqPointer.matches && mqMotion.matches && !paused() && gsapOk(); }
  function revealAllowed() { return mqMotion.matches && !paused() && "IntersectionObserver" in window; }

  /* ---------- Cursor follower ---------- */
  function buildCursor() {
    cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");
    var blob = document.createElement("span");
    blob.className = "cursor__blob";
    cursor.appendChild(blob);
    document.body.appendChild(cursor);
    moveX = window.gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" });
    moveY = window.gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3.out" });
  }

  function onPointerMove(e) {
    if (!root.classList.contains("has-fx")) return;
    if (e.pointerType !== "mouse") { cursor.classList.remove("is-visible"); return; } // touch / pen: no follower
    if (!cursor.classList.contains("is-visible")) {
      window.gsap.set(cursor, { x: e.clientX, y: e.clientY }); // appear at the pointer, not fly in from 0,0
      cursor.classList.add("is-visible");
    }
    moveX(e.clientX);
    moveY(e.clientY);
  }

  function onPointerOver(e) {
    if (!cursor) return;
    var hit = e.target.closest && e.target.closest(BIG);
    cursor.classList.toggle("is-big", !!hit);
  }

  function hideCursor() { if (cursor) cursor.classList.remove("is-visible"); }

  /* ---------- Magnetic buttons ---------- */
  function magnetize(btn) {
    var toX = window.gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
    var toY = window.gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
    var grow = btn.classList.contains("hero__cta"); // the CTA also scales up slightly on hover

    function move(e) {
      if (!root.classList.contains("has-fx") || e.pointerType !== "mouse") return;
      var r = btn.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);   // -1 … 1
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      toX(Math.max(-1, Math.min(1, dx)) * MAGNET_MAX);
      toY(Math.max(-1, Math.min(1, dy)) * MAGNET_MAX);
    }
    function enter(e) {
      if (grow && root.classList.contains("has-fx") && e.pointerType === "mouse") window.gsap.to(btn, { scale: 1.06, duration: 0.3, ease: "power3.out" });
    }
    function leave() {
      window.gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: true });
    }
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    magnets.push({ btn: btn, reset: function () { window.gsap.killTweensOf(btn); window.gsap.set(btn, { clearProps: "transform" }); } });
  }

  /* ---------- Reveals ---------- */
  function reveal(el) { el.classList.add("is-in"); }

  /* Items that enter together appear one after another, in reading order. */
  function onIntersect(entries) {
    var ready = entries.filter(function (en) { return en.isIntersecting; }).map(function (en) { return en.target; });
    ready.sort(function (a, b) {
      var ra = a.getBoundingClientRect();
      var rb = b.getBoundingClientRect();
      return (ra.left - rb.left) || (ra.top - rb.top);
    });
    var n = 0;
    ready.forEach(function (el) {
      observer.unobserve(el);
      if (el.hasAttribute("data-reveal")) {
        var delay = n++ * STAGGER;
        if (delay) window.setTimeout(function () { reveal(el); }, delay);
        else reveal(el);
      } else {
        reveal(el); // headings: no delay
      }
    });
  }

  /* Mark and observe everything not yet revealed (called again after a language re-render). */
  function scan() {
    if (!observer) return;
    document.querySelectorAll("main .panel__title").forEach(function (h) {
      if (!h.classList.contains("is-in")) observer.observe(h);
    });
    document.querySelectorAll(REVEAL_TEXT).forEach(function (el) {
      if (!el.closest("main") || el.closest(".hero")) return;
      if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
      if (!el.classList.contains("is-in")) observer.observe(el);
    });
  }

  function revealAll() {
    document.querySelectorAll("main .panel__title, main [data-reveal]").forEach(reveal);
  }

  /* Keyboard users must never land on invisible content: focusing inside a chapter reveals all of it. */
  function onFocusIn(e) {
    if (!root.classList.contains("has-reveal")) return;
    var chapter = e.target.closest && e.target.closest("[data-chapter]");
    if (!chapter) return;
    chapter.querySelectorAll(".panel__title, [data-reveal]").forEach(reveal);
  }

  function startReveals() {
    if (observer) return;
    observer = new IntersectionObserver(onIntersect, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    root.classList.add("has-reveal");
    scan();
  }

  function stopReveals() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
    revealAll();
    root.classList.remove("has-reveal");
  }

  /* ---------- Language switch fade ---------- */
  function onLangChange() {
    scan(); // render.js has replaced the cards; observe the new ones
    if (!mqMotion.matches || paused()) return;
    root.classList.remove("is-lang-fade");
    root.classList.add("is-lang-fading");          // text is already swapped: hide it…
    void document.body.offsetWidth;                 // …commit that frame…
    root.classList.add("is-lang-fade");
    root.classList.remove("is-lang-fading");        // …and fade it back in
    window.setTimeout(function () { root.classList.remove("is-lang-fade"); }, 400);
  }

  /* ---------- State: called on start, media-query changes and the pause button ---------- */
  function update() {
    var fx = fxAllowed();
    root.classList.toggle("has-fx", fx);
    if (!fx) {
      hideCursor();
      magnets.forEach(function (m) { m.reset(); });
    }
    if (revealAllowed()) startReveals();
    else stopReveals();
  }

  function listen(mq) {
    if (mq.addEventListener) mq.addEventListener("change", update);
    else if (mq.addListener) mq.addListener(update); // Safari < 14
  }

  /* Cursor follower + magnetic buttons need GSAP, which journey.js loads after the first paint (DD-09):
   * set up now if it is already there, otherwise when "lk:gsapready" arrives. Reveals don't need it. */
  var fxReady = false;
  function initFx() {
    if (fxReady || !gsapOk()) return;
    fxReady = true;
    buildCursor();
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.querySelectorAll("[data-magnetic]").forEach(magnetize);
  }

  function init() {
    initFx();
    document.addEventListener("lk:gsapready", function () { initFx(); update(); });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("lk:langchange", onLangChange);
    document.addEventListener("lk:motionchange", update);
    listen(mqMotion);
    listen(mqPointer);
    update();
  }

  LK.motion = { init: init };
})();
