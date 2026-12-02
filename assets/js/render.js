/* render.js — builds list content from window.SITE_CONTENT with DOM APIs and textContent only
 * (education, courses, skills, projects, activities, hobbies, future path, privacy, contact links,
 * chapter nav). A container opts in with data-render="<name>"; optional data-heading="2|3|4" sets
 * the heading level of the items it renders. Re-renders everything on "lk:langchange".
 * Exposes window.LK.render. Text is set with textContent only (no HTML strings). */
(function () {
  "use strict";

  var LK = (window.LK = window.LK || {});

  /* ---------- small DOM helpers ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function headingTag(container, fallback) {
    var level = parseInt(container.getAttribute("data-heading"), 10);
    if (!(level >= 2 && level <= 6)) level = fallback || 3;
    return "h" + level;
  }

  /* External link: new tab + visually hidden "(opens in a new tab)". */
  function externalLink(href, label, className) {
    var a = el("a", className, label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.appendChild(el("span", "visually-hidden", " " + LK.i18n.t("ui.externalLink")));
    return a;
  }

  function metaRow(dl, label, value) {
    var row = el("div", "meta-list__row");
    row.appendChild(el("dt", null, label));
    row.appendChild(el("dd", null, value));
    dl.appendChild(row);
  }

  function tagList(items) {
    var ul = el("ul", "tag-list");
    items.forEach(function (item) { ul.appendChild(el("li", "tag", item)); });
    return ul;
  }

  /* ---------- renderers: (container, content) ---------- */

  function school(container, c) {
    var s = c.education.school;
    var card = el("article", "card");
    card.appendChild(el(headingTag(container), null, s.name));
    card.appendChild(el("p", "project__context", s.city + " · " + s.result));
    card.appendChild(el("p", null, s.text));
    container.appendChild(card);
  }

  function university(container, c) {
    var u = c.education.university;
    var labels = c.education.labels;
    var card = el("article", "card");
    card.appendChild(el(headingTag(container), null, u.title));
    var dl = el("dl", "meta-list");
    metaRow(dl, labels.school, u.school);
    metaRow(dl, labels.programme, u.programme);
    metaRow(dl, labels.started, u.since);
    metaRow(dl, labels.year, u.year);
    card.appendChild(dl);
    card.appendChild(el("p", null, u.text));
    container.appendChild(card);
  }

  /* Both education cards (classic view). */
  function education(container, c) {
    university(container, c);
    school(container, c);
  }

  function courses(container, c) {
    var co = c.courses;
    var h = headingTag(container);
    container.appendChild(el("p", "section__lead", co.note));

    var groups = el("div", "grid grid--3");

    var done = el("div", "card course-group");
    done.setAttribute("data-course-group", "completed");
    done.appendChild(el(h, null, co.completedTitle));
    var doneList = el("ul", "course-list");
    co.completed.forEach(function (course, i) {
      var li = el("li", "course-list__item");
      li.setAttribute("data-course-item", String(i)); // hook: iteration 2 counter (AC-07)
      li.appendChild(el("span", "course-list__name", course.name));
      li.appendChild(el("span", "course-list__desc", course.desc));
      doneList.appendChild(li);
    });
    done.appendChild(doneList);
    groups.appendChild(done);

    [["current", co.currentTitle, co.current], ["next", co.nextTitle, co.next]].forEach(function (g) {
      var box = el("div", "card course-group");
      box.setAttribute("data-course-group", g[0]);
      box.appendChild(el(h, null, g[1]));
      var ul = el("ul", "course-list");
      g[2].forEach(function (name) {
        var li = el("li", "course-list__item");
        li.appendChild(el("span", "course-list__name", name));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      groups.appendChild(box);
    });

    container.appendChild(groups);
  }

  /* Journey version of the courses chapter (FR-09, AC-07): one card per completed course, so each can be
   * "collected" as it scrolls into view, then the current and next semesters. */
  function coursesJourney(container, c) {
    var co = c.courses;
    var h = headingTag(container);
    var sub = "h" + Math.min(parseInt(h.slice(1), 10) + 1, 6);

    var done = el("div", "course-run course-run--done");
    done.appendChild(el(h, "panel__subtitle", co.completedTitle));
    var cards = el("ul", "course-cards");
    co.completed.forEach(function (course, i) {
      var li = el("li", "card course-card");
      li.setAttribute("data-course-item", String(i));
      li.appendChild(el("span", "course-card__num", String(i + 1).padStart(2, "0"))).setAttribute("aria-hidden", "true");
      li.appendChild(el("span", "course-card__stamp", "✓")).setAttribute("aria-hidden", "true");
      li.appendChild(el(sub, "course-card__name", course.name));
      li.appendChild(el("p", "course-card__desc", course.desc));
      cards.appendChild(li);
    });
    done.appendChild(cards);
    container.appendChild(done);

    [[co.currentTitle, co.current], [co.nextTitle, co.next]].forEach(function (g) {
      var box = el("div", "card course-run course-run--list");
      box.appendChild(el(h, null, g[0]));
      var ul = el("ul", "course-list");
      g[1].forEach(function (name) {
        var li = el("li", "course-list__item");
        li.appendChild(el("span", "course-list__name", name));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      container.appendChild(box);
    });
  }

  /* Decorative ticker (aria-hidden in HTML): skills + completed course names, rendered twice so a
   * -50% translate loops seamlessly. The same words are real text in the courses chapter. */
  function marquee(container, c) {
    var words = c.skills.items.concat(c.courses.completed.map(function (co) { return co.name; }));
    for (var g = 0; g < 2; g++) {
      var group = el("div", "marquee__group");
      words.forEach(function (w) {
        var item = el("span", "marquee__item", w);
        item.appendChild(el("span", "marquee__sep", "✦"));
        group.appendChild(item);
      });
      container.appendChild(group);
    }
  }

  function skills(container, c) {
    container.appendChild(tagList(c.skills.items));
  }

  function projects(container, c) {
    var p = c.projects;
    var h = headingTag(container);
    var grid = el("div", "grid grid--2");
    p.items.forEach(function (item) {
      var card = el("article", "card project");
      card.setAttribute("data-project", item.id); // hook: scene per project in iteration 2
      card.appendChild(el(h, "project__name", item.name));

      var status = el("p", "project__status");
      status.appendChild(el("span", "visually-hidden", p.labels.status + ": "));
      status.appendChild(document.createTextNode(item.status));
      card.appendChild(status);

      card.appendChild(el("p", "project__context", item.context));
      card.appendChild(el("p", null, item.desc));

      var dl = el("dl", "meta-list");
      var stackRow = el("div");
      stackRow.appendChild(el("dt", null, p.labels.stack));
      var stackDd = el("dd");
      stackDd.appendChild(tagList(item.stack));
      stackRow.appendChild(stackDd);
      dl.appendChild(stackRow);
      metaRow(dl, p.labels.role, item.role);
      card.appendChild(dl);

      /* TODO(Lina): confirm that the AlmaPass repo owner (Noth1ngsnew) agreed to the link
       * (docs/content-privacy.md §2). If not, set link: "" and write a linkNote in all 3 content files. */
      if (item.link) {
        card.appendChild(externalLink(item.link, p.labels.link, "btn btn--ghost"));
      } else if (item.linkNote) {
        card.appendChild(el("p", "project__note", item.linkNote));
      }
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function activities(container, c) {
    var h = headingTag(container);
    var grid = el("div", "grid grid--3");
    c.activities.items.forEach(function (item) {
      var card = el("article", "card");
      card.appendChild(el(h, null, item.title));
      card.appendChild(el("p", null, item.desc));
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function hobbies(container, c) {
    var h = headingTag(container);
    var grid = el("div", "grid grid--3");
    c.hobbies.items.forEach(function (item) {
      var card = el("article", "card");
      card.setAttribute("data-hobby", item.id); // hook: hobby icons in iteration 2
      card.appendChild(el(h, null, item.title));
      card.appendChild(el("p", null, item.desc));
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function future(container, c) {
    var ol = el("ol", "path");
    c.future.path.forEach(function (step) {
      var li = el("li", "path__step");
      li.appendChild(el("span", "path__when", step.when));
      var ul = el("ul", "path__items");
      step.items.forEach(function (name) { ul.appendChild(el("li", null, name)); });
      li.appendChild(ul);
      ol.appendChild(li);
    });
    container.appendChild(ol);
  }

  function privacy(container, c) {
    var h = headingTag(container, 2);
    c.privacy.sections.forEach(function (s) {
      var sec = el("section", "page__section");
      sec.appendChild(el(h, null, s.title));
      sec.appendChild(el("p", null, s.text));
      container.appendChild(sec);
    });
  }

  function contactLinks(container, c) {
    var ct = c.contact;
    var ul = el("ul", "contact-links");

    var liMail = el("li");
    var mail = el("a", null, ct.links.email);
    mail.href = "mailto:" + ct.emailAddress;
    liMail.appendChild(mail);
    ul.appendChild(liMail);

    var liIn = el("li");
    liIn.appendChild(externalLink(ct.linkedinUrl, ct.links.linkedin));
    ul.appendChild(liIn);

    var liGh = el("li");
    liGh.appendChild(externalLink(ct.githubUrl, ct.links.github));
    ul.appendChild(liGh);

    container.appendChild(ul);
  }

  /* Chapter nav for the journey: anchor links that work without JS; journey.js enhances them.
   * The accessible name is the visible "01 Start" text (label is only visually hidden on phones, WCAG 2.5.3). */
  function chapterNav(container, c) {
    var ol = el("ol", "chapter-nav__list");
    c.journey.chapters.forEach(function (ch, i) {
      var li = el("li");
      var a = el("a", "chapter-nav__link");
      a.href = "#" + ch.id;
      a.setAttribute("data-chapter-link", ch.id);
      a.title = LK.i18n.t("ui.goToChapter", { name: ch.navLabel });
      a.appendChild(el("span", "chapter-nav__num", String(i + 1).padStart(2, "0")));
      a.appendChild(el("span", "chapter-nav__label", ch.navLabel));
      li.appendChild(a);
      ol.appendChild(li);
    });
    container.appendChild(ol);
  }

  /* Chapter "place" captions (e.g. "Kaskelen") by chapter id. */
  function chapterPlace(container, c) {
    var id = container.getAttribute("data-chapter-id");
    c.journey.chapters.forEach(function (ch) {
      if (ch.id === id) container.textContent = ch.place;
    });
  }

  var renderers = {
    "education": education,
    "school": school,
    "university": university,
    "courses": courses,
    "courses-journey": coursesJourney,
    "marquee": marquee,
    "skills": skills,
    "projects": projects,
    "activities": activities,
    "hobbies": hobbies,
    "future": future,
    "privacy": privacy,
    "contact-links": contactLinks,
    "chapter-nav": chapterNav,
    "chapter-place": chapterPlace
  };

  /* Render every [data-render] container under root in the current language. */
  function all(root) {
    var c = LK.i18n.content();
    var nodes = (root || document).querySelectorAll("[data-render]");
    for (var i = 0; i < nodes.length; i++) {
      var fn = renderers[nodes[i].getAttribute("data-render")];
      if (!fn) continue;
      clear(nodes[i]);
      fn(nodes[i], c);
    }
  }

  document.addEventListener("lk:langchange", function () { all(document); });

  LK.render = { all: all, renderers: renderers };
})();
