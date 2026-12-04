/* journey.js — home page "The Road" (FR-09, AC-05, AC-07, AC-12, NFR-03).
 * Three modes via gsap.matchMedia():
 *   pinned  — desktop with motion: #school…#future become a pinned horizontal track scrubbed by vertical
 *             scroll; the LK coin rolls along the road line (html.is-pinned switches on that CSS).
 *   flow    — narrow or short screens with motion: stacked panels, the coin moves down a vertical road.
 *   static  — prefers-reduced-motion, or GSAP failed to load: stacked panels, nothing moves, counter 9 / 9.
 * GSAP + ScrollTrigger are loaded on demand (DD-09): text is rendered and painted first, then this file
 * adds the two scripts (gsap first, ScrollTrigger in its onload) and builds pinned/flow mode when both are
 * in. With reduced motion they are not loaded at all (static mode; loaded later if that setting changes).
 * Also: chapter nav (aria-current="step"), arrow/PageUp/PageDown keys, the "courses collected" counter,
 * the pause-animation toggle, and keeping focused elements visible inside the moving track.
 * Exposes window.LK.journey. Text is set with textContent only. */
(function () {
  "use strict";

  var LK = (window.LK = window.LK || {});
  var MOTION = "(prefers-reduced-motion: no-preference)";
  var QUERIES = {
    pinned: "(min-width: 900px) and (min-height: 620px) and " + MOTION,
    flow: "(max-width: 899px) and " + MOTION + ", (max-height: 619px) and " + MOTION,
    reduced: "(prefers-reduced-motion: reduce)"
  };

  var root = document.documentElement;
  var els = {};
  var state = {
    mode: "static",
    mm: null,
    trackTween: null,   // the scrubbed horizontal tween (pinned mode only)
    current: null,      // set by the first updateActive()/goTo()
    collected: [],      // one-way: a collected course stays collected
    announced: false,
    headerH: 0,
    headerVar: undefined, // last --header-h written to <html> (measureHeader writes only on change)
    navVar: undefined,    // last --nav-space written to <html>
    lockUntil: 0,       // pause active-chapter tracking while a nav jump scrolls
    targetY: null,      // where the last key/nav jump is heading (so fast repeated keys add up)
    extents: [],        // pinned: [{el, start, end}] of each panel inside the track (layout px)
    viewW: 0,           // pinned: visible width of the road
    cardX: undefined,   // pinned: x of each course card inside the track (set by measureExtents)
    coursesX: undefined, // pinned: {start, end} of the courses panel inside the track (set by measureExtents)
    ignoreFocus: false,
    paused: false,
    loading: false      // GSAP is being loaded; pinned/flow mode is built when it arrives
  };

  var GSAP_FILES = ["assets/vendor/gsap.min.js", "assets/vendor/ScrollTrigger.min.js"];

  function hasGsap() { return !!(window.gsap && window.ScrollTrigger && window.gsap.matchMedia); }
  function t(key, vars) { return LK.i18n.t(key, vars); }
  function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }

  /* ---------- DOM lookups (repeated after every re-render) ---------- */
  function query() {
    els.road = document.querySelector("[data-road]");
    els.track = document.querySelector("[data-track]");
    els.coin = document.querySelector("[data-coin]");
    els.hud = document.querySelector("[data-hud]");
    els.collected = document.querySelector("[data-collected]");
    els.counter = document.querySelector("[data-course-counter]");
    els.slots = document.querySelector("[data-course-slots]");
    els.live = document.querySelector("[data-course-live]");
    els.coursesPanel = document.getElementById("courses");
    els.chapters = Array.prototype.slice.call(document.querySelectorAll("main [data-chapter]"));
    els.panels = Array.prototype.slice.call(els.track.querySelectorAll("[data-chapter]"));
    els.cards = Array.prototype.slice.call(document.querySelectorAll("[data-course-item]"));
    els.navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-chapter-link]"));
    els.toggle = document.querySelector("[data-motion-toggle]");
    els.more = document.querySelector("[data-more]");
  }

  /* The sticky header covers the top of the page and the fixed chapter nav covers the bottom.
   * Both are measured (not guessed) so panels, the road line and page padding keep clear of them in
   * every browser and at any zoom (D-04). Measured on init, resize and mode changes.
   * Both sizes are read before anything is written (one layout, not two), and a custom property on <html>
   * is only written when it changes: each write restyles the whole page (A-04, forced reflow). */
  function measureHeader() {
    var header = document.querySelector(".site-header");
    var nav = document.querySelector(".chapter-nav");
    var headerH = header ? header.offsetHeight : 0;
    var navSpace = nav ? Math.max(0, Math.ceil(window.innerHeight - nav.getBoundingClientRect().top)) : null;
    state.headerH = headerH;
    if (state.headerVar !== headerH) {
      state.headerVar = headerH;
      root.style.setProperty("--header-h", headerH + "px");
    }
    if (navSpace !== null && state.navVar !== navSpace) {
      state.navVar = navSpace;
      root.style.setProperty("--nav-space", navSpace + "px");
    }
    return state.headerH;
  }

  /* ---------- Courses collected (AC-07) ---------- */
  function renderSlots() {
    while (els.slots.firstChild) els.slots.removeChild(els.slots.firstChild);
    els.cards.forEach(function () {
      var li = document.createElement("li");
      li.className = "collected__slot";
      els.slots.appendChild(li);
    });
  }

  function updateCounter() {
    var total = els.cards.length;
    var n = 0;
    els.cards.forEach(function (card, i) {
      var on = !!state.collected[i];
      if (on) n++;
      card.classList.toggle("is-collected", on);
      if (els.slots.children[i]) els.slots.children[i].classList.toggle("is-filled", on);
    });
    var text = t("ui.coursesCollected", { n: n, total: total });
    els.counter.textContent = text;
    /* The live region speaks once, at the end — not on every step. */
    if (n === total && total > 0 && !state.announced) {
      state.announced = true;
      els.live.textContent = text;
    }
  }

  function collect(i) {
    if (state.collected[i]) return;
    state.collected[i] = true;
    updateCounter();
  }

  function collectAll() {
    els.cards.forEach(function (card, i) { state.collected[i] = true; });
    updateCounter();
  }

  /* Safety net (D-05): once the visitor has scrolled past the whole courses chapter, every card has
   * passed the screen, so the count is complete even if a single card trigger was missed. */
  function coursesPassed() {
    var missing = els.cards.some(function (card, i) { return !state.collected[i]; });
    if (missing) collectAll(); // called per frame in pinned mode, so only write when something changes
  }

  /* ---------- Scroll positions ---------- */
  function maxX() { return Math.max(0, els.track.scrollWidth - els.road.clientWidth); }

  /* Horizontal layout offset of el inside the track (both rects share the track's transform). */
  function trackX(el) { return el.getBoundingClientRect().left - els.track.getBoundingClientRect().left; }

  function scrollForX(x) {
    var st = state.trackTween.scrollTrigger;
    var m = maxX();
    return st.start + (m ? clamp(x, 0, m) / m : 0) * (st.end - st.start);
  }

  /* Window scroll position that shows el: works in all three modes. */
  function scrollFor(el) {
    if (el.id === "start") return 0;
    if (state.mode === "pinned" && state.trackTween && els.track.contains(el)) return scrollForX(trackX(el));
    return Math.max(0, Math.round(el.getBoundingClientRect().top + window.pageYOffset - state.headerH));
  }

  function scrollToY(y, smooth) {
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "instant" });
  }

  /* ---------- Chapter nav ---------- */
  function setActive(id) {
    state.current = id;
    els.navLinks.forEach(function (a) {
      if (a.getAttribute("data-chapter-link") === id) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });
    /* Keep the chapter in the URL so the ?lang= links return here (no new history entries). */
    var url = window.location.pathname + window.location.search + (id === "start" ? "" : "#" + id);
    if (url !== window.location.pathname + window.location.search + window.location.hash) {
      try { history.replaceState(null, "", url); } catch (e) { /* file:// or sandboxed: skip */ }
      if (LK.i18n.updateSwitcher) LK.i18n.updateSwitcher();
    }
  }

  /* The active chapter is the last one whose position is above 35 % of the screen. */
  function updateActive() {
    if (Date.now() < state.lockUntil) return;
    var y = window.pageYOffset + window.innerHeight * 0.35;
    var id = els.chapters[0].id;
    for (var i = 0; i < els.chapters.length; i++) {
      if (scrollFor(els.chapters[i]) <= y) id = els.chapters[i].id;
    }
    if (id !== state.current) setActive(id);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; updateActive(); });
  }

  /* Scroll to a chapter (or any element), mark it active and optionally move focus to its heading. */
  function goTo(target, opts) {
    opts = opts || {};
    var el = typeof target === "string" ? document.getElementById(target) : target;
    if (!el) return false;
    var smooth = !opts.instant && state.mode !== "static";
    var chapter = el.closest("[data-chapter]");
    if (chapter) {
      setActive(chapter.id);
      state.lockUntil = Date.now() + (smooth ? 1200 : 100);
    }
    state.targetY = scrollFor(el);
    scrollToY(state.targetY, smooth);
    if (opts.focus) {
      var heading = el.querySelector("h1, h2") || el;
      state.ignoreFocus = true;
      heading.focus({ preventScroll: true });
      state.ignoreFocus = false;
    }
    return true;
  }

  function step(dir) {
    var i = -1;
    els.chapters.forEach(function (ch, k) { if (ch.id === state.current) i = k; });
    var next = els.chapters[i + dir];
    if (next) goTo(next, { focus: true });
    return !!next;
  }

  /* Same-page links to a chapter (nav, hero CTA, "back to the start") use goTo, so they land on the
   * right spot inside the pinned track too. */
  function onClick(e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target || !target.hasAttribute("data-chapter")) return;
    e.preventDefault();
    goTo(target, { focus: true });
  }

  /* ---------- Stops inside the pinned track (D-06) ---------- */
  /* Panel positions inside the track, from offsetLeft/offsetWidth (layout values, not affected by the
   * track's transform). Cached on setup and every ScrollTrigger refresh. */
  function measureExtents() {
    state.viewW = els.road.clientWidth;
    state.extents = els.panels.map(function (p) {
      return { el: p, start: p.offsetLeft, end: p.offsetLeft + p.offsetWidth };
    });
    state.cardX = els.cards.map(trackX);
    state.coursesX = { start: els.coursesPanel.offsetLeft, end: els.coursesPanel.offsetLeft + els.coursesPanel.offsetWidth };
  }

  /* Everything in the pinned track that depends on how far it has moved, driven by the track's
   * visible x on every frame (and after every refresh), in plain layout pixels:
   * - a course card is collected when its left edge reaches 85 % of the screen (AC-07)
   * - the counter HUD shows while the courses panel is on screen
   * - past the courses panel, any missed card is collected (D-05 safety net)
   * - the right-edge "more" hint (D-06). */
  function updatePinned(x) {
    var vw = state.viewW;
    state.cardX.forEach(function (cx, i) { if (cx <= x + vw * 0.85) collect(i); });
    var c = state.coursesX;
    els.hud.classList.toggle("is-visible", x + vw * 0.75 >= c.start && x + vw * 0.25 <= c.end);
    if (x + vw * 0.25 > c.end) coursesPassed();
    updateMore(x);
  }

  function visibleX() { return -window.gsap.getProperty(els.track, "x") || 0; }

  /* Horizontal track position (px) that a given window scroll position shows. */
  function xForScroll(y) {
    var st = state.trackTween.scrollTrigger;
    var range = st.end - st.start;
    return range > 0 ? clamp((y - st.start) / range, 0, 1) * maxX() : 0;
  }

  /* One key press in the pinned track. Inside a panel wider than the screen it moves ~80 % of the
   * screen at a time until the panel's right edge is visible; only then to the next chapter.
   * Backwards it does the same in reverse, entering the previous panel at its right end. */
  function stopStep(dir) {
    var st = state.trackTween && state.trackTween.scrollTrigger;
    if (!st) return step(dir);
    var y = (Date.now() < state.lockUntil && state.targetY !== null) ? state.targetY : window.pageYOffset;
    if (y < st.start - 2 || y > st.end + 2) return step(dir); // hero or contact: whole chapters

    var vw = state.viewW;
    var x = xForScroll(y);
    var ex = state.extents;
    var i = 0;
    ex.forEach(function (p, k) { if (p.start <= x + 2) i = k; });
    var p = ex[i];

    if (dir > 0) {
      var lastX = p.end - vw;                                     // right edge of this panel visible
      if (x < lastX - 2) return moveToX(Math.min(x + vw * 0.8, lastX));
      return ex[i + 1] ? goTo(ex[i + 1].el, { focus: true }) : step(1);
    }
    if (x > p.start + 2) return moveToX(Math.max(x - vw * 0.8, p.start));
    var prev = ex[i - 1];
    if (!prev) return step(-1);
    setActive(prev.el.id);                                        // heading is off screen: no focus move
    return moveToX(Math.max(prev.start, prev.end - vw));
  }

  function moveToX(x) {
    state.targetY = Math.round(scrollForX(x));
    state.lockUntil = Date.now() + 700;
    scrollToY(state.targetY, true);
    return true;
  }

  /* →/PageDown and ←/PageUp: stops in the pinned track, whole chapters in the stacked layouts.
   * ↑/↓ are never taken over: the browser scrolls normally (and so moves the track smoothly). */
  function onKey(e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var tgt = e.target;
    if (tgt && (tgt.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName))) return;
    if (tgt && tgt.closest && tgt.closest('dialog, [role="dialog"]')) return;
    var dir = 0;
    if (e.key === "ArrowRight" || e.key === "PageDown") dir = 1;
    else if (e.key === "ArrowLeft" || e.key === "PageUp") dir = -1;
    if (!dir) return;
    var handled = state.mode === "pinned" ? stopStep(dir) : step(dir);
    if (handled) e.preventDefault();
  }

  /* Pinned mode, pointer over the road: a mostly-horizontal wheel/trackpad gesture (or Shift+wheel)
   * scrolls the page vertically by the same amount, which moves the track 1:1. preventDefault only
   * for those gestures, so vertical scrolling stays native and Chrome's swipe-back can't start here. */
  function onWheel(e) {
    if (state.mode !== "pinned" || e.ctrlKey) return; // ctrl+wheel = pinch zoom
    var dx = e.deltaX;
    var dy = e.deltaY;
    if (e.shiftKey && Math.abs(dy) > Math.abs(dx)) { dx = dy; dy = 0; } // Shift+wheel on mice that report deltaY
    if (Math.abs(dx) <= Math.abs(dy)) return;
    var unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1;
    e.preventDefault();
    state.lockUntil = 0;
    window.scrollBy({ top: dx * unit, behavior: "instant" });
  }

  /* Soft fade + arrow on the right while the current panel still has content beyond the screen. */
  function updateMore(x) {
    var vw = state.viewW;
    var show = false;
    state.extents.forEach(function (p) {
      if (p.start <= x + 2 && p.end > x + 2) show = p.end - (x + vw) > 24;
    });
    els.more.classList.toggle("is-visible", show);
  }

  /* Tabbing into a card that is off screen in the horizontal track scrolls it into view (WCAG 2.4.7).
   * Runs a frame later, after the browser's own scroll-into-view; that one can also scroll the clipped
   * road sideways (scrollLeft), which would shift every panel, so it is reset first. */
  function onFocusIn(e) {
    if (state.ignoreFocus || state.mode !== "pinned" || !els.track.contains(e.target)) return;
    var target = e.target;
    window.requestAnimationFrame(function () {
      if (state.mode !== "pinned" || !state.trackTween) return;
      els.road.scrollLeft = 0;
      els.road.scrollTop = 0;
      var r = target.getBoundingClientRect();
      var inView = r.left >= 0 && r.right <= els.road.clientWidth && r.top >= state.headerH && r.bottom <= window.innerHeight;
      if (!inView) scrollToY(scrollForX(trackX(target) - 48), false);
    });
  }

  /* ---------- Coin ---------- */
  function coinSetter(axis) {
    var set = window.gsap.quickSetter(els.coin, axis, "px");
    var rot = window.gsap.quickSetter(els.coin, "rotation", "deg");
    return function (p) {
      var line = els.coin.parentNode;
      var travel = axis === "x" ? line.clientWidth - els.coin.offsetWidth : line.clientHeight - els.coin.offsetHeight;
      var d = Math.max(p * travel, 0);
      set(d);
      rot(d / (Math.PI * els.coin.offsetWidth) * 360); // rolls without slipping
    };
  }

  /* After refresh or a jump, collect every card the visitor has already passed. */
  function catchUp(triggers) {
    var y = window.pageYOffset;
    triggers.forEach(function (st, i) { if (st && y >= st.start) collect(i); });
  }

  /* ---------- Modes ---------- */
  function panelsOverflow() {
    return els.panels.some(function (p) { return p.scrollHeight > p.clientHeight + 2; });
  }

  function setupPinned() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var y = window.pageYOffset;
    root.classList.add("is-pinned");
    measureHeader();
    /* Very long translations or a short window: fall back to the stacked road instead of clipping text.
     * Adding and removing is-pinned can make the browser's scroll anchoring move the page; go back to where
     * it was before setupFlow() creates the course-card triggers, or they all fire at once (R-04). */
    if (panelsOverflow()) {
      root.classList.remove("is-pinned");
      if (window.pageYOffset !== y) window.scrollTo({ top: y, behavior: "instant" });
      return setupFlow();
    }
    state.mode = "pinned";
    els.hud.appendChild(els.collected);
    measureExtents();
    var setCoin = coinSetter("x");

    state.trackTween = gsap.to(els.track, {
      x: function () { return -maxX(); },
      ease: "none",
      onUpdate: function () {
        setCoin(this.progress());
        updatePinned(visibleX());
      },
      scrollTrigger: {
        trigger: els.road,
        pin: true,
        scrub: 0.5,
        start: function () { return "top top+=" + measureHeader(); },
        end: function () { return "+=" + maxX(); },
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });
    setCoin(0);
    els.road.addEventListener("wheel", onWheel, { passive: false });

    /* Positions change on refresh (resize, language); re-measure and re-apply for the current x.
     * A panel can also stop fitting after setup (window made shorter, web fonts arriving late): then the
     * page is rebuilt, and the check above switches to the stacked road instead of clipping text (R-04). */
    var onRefresh = function () {
      if (panelsOverflow()) { refit(); return; }
      measureExtents();
      updatePinned(visibleX());
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);
    window.requestAnimationFrame(onRefresh);

    return function () {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      els.road.removeEventListener("wheel", onWheel);
      els.more.classList.remove("is-visible");
      gsap.set(els.coin, { clearProps: "transform" });
      root.classList.remove("is-pinned");
      els.hud.classList.remove("is-visible");
      els.coursesPanel.insertBefore(els.collected, els.coursesPanel.querySelector(".panel__body"));
      state.trackTween = null;
      state.mode = "static";
    };
  }

  function setupFlow() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    state.mode = "flow";
    var setCoin = coinSetter("y");
    /* start/end at the screen centre keep the coin near the middle of the screen as it rolls down. */
    gsap.to({ p: 0 }, {
      p: 1,
      ease: "none",
      onUpdate: function () { setCoin(this.progress()); },
      scrollTrigger: { trigger: els.road, start: "top center", end: "bottom center", scrub: 0.4, invalidateOnRefresh: true }
    });
    var triggers = els.cards.map(function (card, i) {
      return ScrollTrigger.create({ trigger: card, start: "top 85%", once: true, onEnter: function () { collect(i); } });
    });
    var panelST = ScrollTrigger.create({ trigger: els.coursesPanel, start: "bottom bottom", once: true, onEnter: coursesPassed });
    var onRefresh = function () {
      catchUp(triggers);
      if (window.pageYOffset >= panelST.start) coursesPassed();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);
    window.requestAnimationFrame(onRefresh);
    return function () {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.set(els.coin, { clearProps: "transform" });
      state.mode = "static";
    };
  }

  /* R-04: rebuild the modes on the same chapter (as after a language change). setupPinned() then sees the
   * overflow and builds the stacked road. Once per frame at most; the stacked road stays until the next
   * media-query change or reload, even if the window grows again. */
  var refitQueued = false;
  function refit() {
    if (refitQueued) return;
    refitQueued = true;
    window.requestAnimationFrame(function () {
      refitQueued = false;
      if (state.mode !== "pinned" || !state.mm || !panelsOverflow()) return;
      var current = state.current;
      state.mm.revert();
      /* Jump in the stacked layout before building: new course-card triggers fire at once for every card
       * above the scroll position, and the old pinned position is far below the chapter (9 / 9). */
      goTo(current, { instant: true });
      build();
      window.ScrollTrigger.refresh();
      goTo(current, { instant: true });
    });
  }

  function setupStatic() {
    state.mode = "static";
    collectAll();
  }

  /* ---------- GSAP on demand (DD-09) ---------- */
  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = function () { done(true); };
    s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }

  /* gsap first, ScrollTrigger in its onload, so the order is guaranteed. done(true) when both work. */
  function loadGsap(done) {
    if (hasGsap()) { done(true); return; }
    loadScript(GSAP_FILES[0], function (ok) {
      if (!ok) { done(false); return; }
      loadScript(GSAP_FILES[1], function (ok2) { done(ok2 && hasGsap()); });
    });
  }

  /* Run fn once the current content has been painted (two frames), or soon if frames don't run. */
  function afterPaint(fn) {
    var called = false;
    var once = function () { if (!called) { called = true; fn(); } };
    window.requestAnimationFrame(function () { window.setTimeout(once, 0); });
    window.setTimeout(once, 300); // background tab: rAF is paused
  }

  /* Motion allowed: keep the desktop layout in place while GSAP loads, then build the modes. */
  function startMotion(onBuilt) {
    if (state.loading || state.mm) return;
    state.loading = true;
    if (window.matchMedia(QUERIES.pinned).matches) root.classList.add("is-pinned");
    afterPaint(function () {
      loadGsap(function (ok) {
        state.loading = false;
        if (!ok) { root.classList.remove("is-pinned"); setupStatic(); } // same fallback as before
        else build();
        if (onBuilt) onBuilt(ok);
        document.dispatchEvent(new CustomEvent("lk:gsapready", { detail: { ok: ok } })); // motion.js
      });
    });
  }

  function build() {
    if (!hasGsap()) { setupStatic(); return; }
    window.gsap.registerPlugin(window.ScrollTrigger);
    state.mm = window.gsap.matchMedia();
    state.mm.add(QUERIES, function (ctx) {
      var c = ctx.conditions;
      if (c.reduced) return setupStatic();
      if (c.pinned) return setupPinned();
      return setupFlow();
    });
  }

  /* ---------- Pause toggle for the marquee and badge (WCAG 2.2.2) ---------- */
  function updateToggle() {
    var label = t(state.paused ? "ui.playMotion" : "ui.pauseMotion");
    els.toggle.querySelector("[data-motion-label]").textContent = label; // accessible name
    els.toggle.querySelector("[data-motion-icon]").textContent = state.paused ? "▶" : "❚❚";
    els.toggle.title = label;
    root.classList.toggle("is-motion-paused", state.paused);
    document.dispatchEvent(new CustomEvent("lk:motionchange", { detail: { paused: state.paused } })); // motion.js
  }

  /* ---------- Language change: rebuild on the new DOM, stay on the same chapter ---------- */
  function onLangChange() {
    var current = state.current;
    if (state.mm) state.mm.revert();
    /* Jump in the stacked layout before building: if the new language doesn't fit the pinned track, the
     * stacked road's course-card triggers would otherwise all fire at the old pinned position (D-24). */
    goTo(current, { instant: true });
    query();
    renderSlots();
    updateCounter();
    updateToggle();
    if (!state.loading) build(); // still loading: startMotion builds on the new DOM when GSAP arrives
    if (hasGsap()) window.ScrollTrigger.refresh();
    goTo(current, { instant: true });
  }

  function init() {
    query();
    if (!els.road || !els.track) return;
    renderSlots();
    updateCounter();

    els.toggle.hidden = false;
    els.toggle.addEventListener("click", function () { state.paused = !state.paused; updateToggle(); });
    updateToggle();

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("lk:langchange", onLangChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measureHeader(); onScroll(); });
    /* Web fonts that arrive after pinned mode was built change text size: check the fit again (R-04). */
    if (document.fonts && document.fonts.addEventListener) {
      document.fonts.addEventListener("loadingdone", function () {
        if (state.mode === "pinned" && panelsOverflow()) refit();
        else if (state.mode === "pinned") window.ScrollTrigger.refresh();
      });
    }

    /* Initial #hash (e.g. ?lang=kk#projects): jump now, again once the modes are built, and again after
     * load when ScrollTrigger has measured everything. */
    var hash = window.location.hash.slice(1);
    var target = hash && document.getElementById(hash);
    var resync = function () {
      if (hasGsap()) window.ScrollTrigger.refresh();
      if (target) goTo(target, { instant: true });
      else updateActive();
    };
    /* A deep link jumps before the first paint (no flash of the hero); otherwise measuring the header and
     * nav and finding the active chapter wait until the text has been painted. */
    if (target) { measureHeader(); goTo(target, { instant: true }); }
    else afterPaint(function () { measureHeader(); updateActive(); });
    if (document.readyState !== "complete") window.addEventListener("load", function () { if (state.mm) resync(); });

    var mqReduced = window.matchMedia(QUERIES.reduced);
    if (!mqReduced.matches) { startMotion(resync); return; }
    /* Reduced motion: static mode without GSAP. If the setting is switched off later, load it then
     * (afterwards gsap.matchMedia handles every further change, as before). */
    setupStatic();
    var onReducedChange = function () {
      if (mqReduced.matches) return;
      if (mqReduced.removeEventListener) mqReduced.removeEventListener("change", onReducedChange);
      startMotion(function () { if (hasGsap()) window.ScrollTrigger.refresh(); updateActive(); });
    };
    if (mqReduced.addEventListener) mqReduced.addEventListener("change", onReducedChange);
  }

  LK.journey = { init: init, goTo: goTo, mode: function () { return state.mode; } };
})();
