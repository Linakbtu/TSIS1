/* contact.js — the "postcard" contact form and copy-email button (FR-08, AC-08, AC-09, NFR-05).
 * Validates name / email / message with length limits, shows an error summary and per-field errors
 * from contact.form.errors in the current language, moves focus to the first invalid field, and on
 * success opens a mailto: link with an encoded subject and body (or, if that link would be too long for
 * email apps, shows an error instead, R-03). Nothing is sent to a server.
 * Exposes window.LK.contact. Text is set with textContent only (no HTML strings). */
(function () {
  "use strict";

  var LK = (window.LK = window.LK || {});

  /* mailtoMax (R-03): some email apps (e.g. Outlook on Windows) cut or ignore mailto: links longer than
   * about 2000 characters. Encoded Cyrillic takes 6 characters per letter (%D0%B0), so a long ru/kk message
   * can pass messageMax and still be too long; then the form shows an error instead of opening the app. */
  var LIMITS = { nameMax: 80, emailMax: 254, messageMin: 10, messageMax: 1000, mailtoMax: 1900 };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var FIELDS = ["name", "email", "message"];

  function t(key, vars) { return LK.i18n.t(key, vars); }

  /* Returns [{ field, key }] — keys under contact.form.errors, in field order. */
  function validate(values) {
    var errors = [];
    if (!values.name) errors.push({ field: "name", key: "nameRequired" });
    else if (values.name.length > LIMITS.nameMax) errors.push({ field: "name", key: "nameTooLong" });

    if (!values.email) errors.push({ field: "email", key: "emailRequired" });
    else if (values.email.length > LIMITS.emailMax || !EMAIL_RE.test(values.email)) errors.push({ field: "email", key: "emailInvalid" });

    if (!values.message) errors.push({ field: "message", key: "messageRequired" });
    else if (values.message.length < LIMITS.messageMin) errors.push({ field: "message", key: "messageTooShort" });
    else if (values.message.length > LIMITS.messageMax) errors.push({ field: "message", key: "messageTooLong" });

    return errors;
  }

  /* mailto:address?subject=...&body=... — every part encoded with encodeURIComponent, CRLF line breaks. */
  function buildMailto(values) {
    var address = t("contact.emailAddress");
    var subject = t("contact.form.subject", { name: values.name });
    var body = [
      t("contact.form.mailName") + ": " + values.name,   // neutral labels: Lina reads this email (K1)
      t("contact.form.mailEmail") + ": " + values.email,
      "",
      values.message.replace(/\r?\n/g, "\r\n") // RFC 6068: CRLF line breaks in mailto bodies
    ].join("\r\n");
    return "mailto:" + address +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  function readValues(form) {
    return {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function showErrors(form, errors) {
    var summary = form.querySelector("[data-error-summary]");
    var list = form.querySelector("[data-error-list]");
    clearNode(list);

    FIELDS.forEach(function (name) {
      var input = form.elements[name];
      var slot = form.querySelector('[data-error-for="' + name + '"]');
      var err = errors.filter(function (e) { return e.field === name; })[0];
      if (err) {
        input.setAttribute("aria-invalid", "true");
        slot.textContent = t("contact.form.errors." + err.key);
      } else {
        input.removeAttribute("aria-invalid");
        slot.textContent = "";
      }
    });

    errors.forEach(function (err) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + form.elements[err.field].id;
      a.textContent = t("contact.form.errors." + err.key);
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        form.elements[err.field].focus();
      });
      li.appendChild(a);
      list.appendChild(li);
    });

    summary.classList.toggle("is-hidden", errors.length === 0);
  }

  function setStatus(form, key) {
    var status = form.querySelector("[data-form-status]");
    status.textContent = key ? t(key) : "";
  }

  function init(form) {
    var state = { errors: [], statusKey: "" };

    form.elements.name.setAttribute("maxlength", String(LIMITS.nameMax));
    form.elements.email.setAttribute("maxlength", String(LIMITS.emailMax));
    form.elements.message.setAttribute("maxlength", String(LIMITS.messageMax));

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var values = readValues(form);
      state.errors = validate(values);
      var mailto = state.errors.length ? "" : buildMailto(values);
      if (mailto.length > LIMITS.mailtoMax) state.errors = [{ field: "message", key: "mailtoTooLong" }];
      showErrors(form, state.errors);

      if (state.errors.length) {
        state.statusKey = "";
        setStatus(form, "");
        form.elements[state.errors[0].field].focus(); // AC-08: focus the first invalid field
        return;
      }

      state.statusKey = "contact.form.success";
      setStatus(form, state.statusKey);
      window.location.href = mailto; // AC-09: opens the visitor's email app
    });

    /* Re-translate visible errors and status when the language changes (no focus move). */
    document.addEventListener("lk:langchange", function () {
      if (state.errors.length) showErrors(form, state.errors);
      setStatus(form, state.statusKey);
    });
  }

  /* Copy-email button: Clipboard API, with a select-the-text fallback. */
  function initCopy(button) {
    var scope = button.closest("[data-contact]") || document;
    var address = scope.querySelector("[data-email-address]");
    var status = scope.querySelector("[data-copy-status]");
    var lastKey = "";

    function report(key) {
      lastKey = key;
      if (status) status.textContent = t(key);
    }

    function selectAddress() {
      if (!address || !window.getSelection) return;
      var range = document.createRange();
      range.selectNodeContents(address);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }

    button.addEventListener("click", function () {
      var text = t("contact.emailAddress");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { report("contact.copied"); },
          function () { selectAddress(); report("contact.copyFailed"); }
        );
      } else {
        selectAddress();
        report("contact.copyFailed");
      }
    });

    document.addEventListener("lk:langchange", function () {
      if (lastKey && status) status.textContent = t(lastKey);
    });
  }

  function initAll(root) {
    root = root || document;
    var forms = root.querySelectorAll("[data-contact-form]");
    for (var i = 0; i < forms.length; i++) init(forms[i]);
    var buttons = root.querySelectorAll("[data-copy-email]");
    for (var j = 0; j < buttons.length; j++) initCopy(buttons[j]);
  }

  LK.contact = { init: init, initAll: initAll, validate: validate, buildMailto: buildMailto, LIMITS: LIMITS };
})();
