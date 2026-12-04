(function () {
  "use strict";

  const config = window.CLINIC_CONFIG || {};

  /* ---------- helpers ---------- */
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function setText(sel, text) {
    $all(sel).forEach(function (el) {
      el.textContent = text;
    });
  }

  function setHref(sel, href) {
    $all(sel).forEach(function (el) {
      el.setAttribute("href", href);
    });
  }

  /* ---------- clinic config injection ---------- */
  function applyClinicConfig() {
    if (!config.name) return;

    setText("[data-clinic-name]", config.name);
    setText("[data-clinic-phone]", config.phone);
    setText("[data-clinic-email]", config.email);
    setText("[data-clinic-address]", config.addressDisplay);
    setText("[data-placeholder-note]", config.placeholderNote || "");

    if (config.phoneHref) setHref("[data-clinic-phone-link]", config.phoneHref);
    if (config.emailHref) setHref("[data-clinic-email-link]", config.emailHref);

    if (config.whatsapp) {
      var wa =
        "https://wa.me/" +
        config.whatsapp +
        (config.whatsappMessage
          ? "?text=" + encodeURIComponent(config.whatsappMessage)
          : "");
      setHref("[data-whatsapp-link]", wa);
    }

    if (config.mapsDirectionsUrl) {
      setHref("[data-directions-link]", config.mapsDirectionsUrl);
    }

    if (config.social) {
      if (config.social.facebook) setHref("[data-social-facebook]", config.social.facebook);
      if (config.social.instagram) setHref("[data-social-instagram]", config.social.instagram);
      if (config.social.youtube) setHref("[data-social-youtube]", config.social.youtube);
    }

    if (config.adminLoginUrl) {
      setHref("[data-admin-login]", config.adminLoginUrl);
    }

    var mapFrame = $("[data-maps-embed]");
    if (mapFrame && config.mapsEmbedUrl) {
      mapFrame.setAttribute("src", config.mapsEmbedUrl);
      mapFrame.setAttribute(
        "title",
        "Map showing approximate location of " + config.name + " (sample)"
      );
    }

    var hoursList = $("[data-clinic-hours]");
    if (hoursList && Array.isArray(config.hours)) {
      hoursList.innerHTML = config.hours
        .map(function (row) {
          return (
            "<li><span>" +
            escapeHtml(row.days) +
            "</span><span>" +
            escapeHtml(row.time) +
            "</span></li>"
          );
        })
        .join("");
    }

    var addressBlock = $("[data-clinic-address-lines]");
    if (addressBlock && Array.isArray(config.addressLines)) {
      addressBlock.innerHTML = config.addressLines
        .map(function (line) {
          return "<span>" + escapeHtml(line) + "</span>";
        })
        .join("<br>");
    }

    populateServiceSelects();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function populateServiceSelects() {
    if (!Array.isArray(config.services)) return;
    $all("[data-service-select]").forEach(function (select) {
      var current = select.getAttribute("data-preselect") || "";
      var params = new URLSearchParams(window.location.search);
      var fromUrl = params.get("service") || "";
      var preferred = fromUrl || current;

      if (select.options.length <= 1) {
        config.services.forEach(function (svc) {
          var opt = document.createElement("option");
          opt.value = svc.id;
          opt.textContent = svc.name;
          if (preferred && preferred === svc.id) opt.selected = true;
          select.appendChild(opt);
        });
      } else if (preferred) {
        select.value = preferred;
      }
    });
  }

  /* ---------- copyright year ---------- */
  function setYear() {
    var y = String(new Date().getFullYear());
    $all("[data-year]").forEach(function (el) {
      el.textContent = y;
    });
  }

  /* ---------- active nav ---------- */
  function highlightNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    if (path === "" || path === "/") path = "index.html";
    $all(".site-nav a[href]").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var file = href.split("/").pop().split("#")[0];
      if (file === path) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- mobile nav ---------- */
  function initMobileNav() {
    var toggle = $(".nav-toggle");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }

    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeNav();
      else openNav();
    });

    $all("#site-nav a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- smooth scroll for same-page anchors ---------- */
  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  /* ---------- form validation ---------- */
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function showFieldError(field, message) {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    var id = field.id || field.name;
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (err) {
      err.textContent = message;
      err.hidden = false;
    }
  }

  function clearFieldError(field) {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    var id = field.id || field.name;
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (err) {
      err.textContent = "";
      err.hidden = true;
    }
  }

  function validateRequired(form) {
    var ok = true;
    $all("[required]", form).forEach(function (field) {
      clearFieldError(field);
      var value = (field.value || "").trim();
      if (!value) {
        showFieldError(field, "This field is required.");
        ok = false;
        return;
      }
      if (field.type === "email" && !isValidEmail(value)) {
        showFieldError(field, "Enter a valid email address.");
        ok = false;
      }
      if (
        (field.type === "tel" || field.name === "phone") &&
        !isValidPhone(value)
      ) {
        showFieldError(field, "Enter a valid phone number (at least 10 digits).");
        ok = false;
      }
      if (field.type === "date") {
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var chosen = new Date(value + "T00:00:00");
        if (chosen < today) {
          showFieldError(field, "Please choose today or a future date.");
          ok = false;
        }
      }
    });
    return ok;
  }

  function showDemoSuccess(form, messageEl) {
    if (messageEl) {
      messageEl.hidden = false;
      messageEl.focus();
    }
    form.reset();
    $all(".is-invalid", form).forEach(clearFieldError);
  }

  function initContactForm() {
    var form = $("#contact-form");
    if (!form) return;
    var success = $("#contact-success");
    var apiError = $("#contact-api-error");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (success) success.hidden = true;
      if (apiError) {
        apiError.hidden = true;
        apiError.textContent = "";
      }
      if (!validateRequired(form)) {
        var first = $(".is-invalid", form);
        if (first) first.focus();
        return;
      }

      var apiUrl = config.contactApiUrl;
      if (!apiUrl) {
        showDemoSuccess(form, success);
        return;
      }

      var payload = {
        name: ($("#contact-name", form).value || "").trim(),
        email: ($("#contact-email", form).value || "").trim(),
        phone: ($("#contact-phone", form).value || "").trim(),
        message: ($("#contact-message", form).value || "").trim(),
      };

      fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            throw new Error(
              (result.data && result.data.error) ||
                "Could not save your message. Is the admin portal running?"
            );
          }
          if (success) {
            success.textContent =
              "Thanks — your message was saved for the clinic team. You can view it in the admin portal Contact messages list.";
            success.hidden = false;
            success.focus();
          }
          form.reset();
          $all(".is-invalid", form).forEach(clearFieldError);
        })
        .catch(function (err) {
          if (apiError) {
            apiError.textContent =
              err.message ||
              "Could not reach the admin portal API. Start AdminPortal (http://localhost:5085) and try again.";
            apiError.hidden = false;
          }
        });
    });

    form.addEventListener("input", function (e) {
      if (e.target.matches("input, textarea, select")) clearFieldError(e.target);
    });
  }

  function initAppointmentForm() {
    var form = $("#appointment-form");
    if (!form) return;
    var success = $("#appointment-success");

    var dateInput = $("#appt-date", form);
    if (dateInput) {
      var today = new Date();
      var iso = today.toISOString().split("T")[0];
      dateInput.setAttribute("min", iso);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (success) success.hidden = true;
      if (!validateRequired(form)) {
        var first = $(".is-invalid", form);
        if (first) first.focus();
        return;
      }
      showDemoSuccess(form, success);
    });

    form.addEventListener("input", function (e) {
      if (e.target.matches("input, textarea, select")) clearFieldError(e.target);
    });
  }

  /* ---------- reviews slider ---------- */
  function initReviewsSlider() {
    var track = $(".reviews-track");
    var prev = $(".reviews-prev");
    var next = $(".reviews-next");
    if (!track || !prev || !next) return;

    var cards = $all(".review-card", track);
    if (!cards.length) return;

    var index = 0;

    function visibleCount() {
      if (window.innerWidth >= 960) return Math.min(3, cards.length);
      if (window.innerWidth >= 640) return Math.min(2, cards.length);
      return 1;
    }

    function update() {
      var max = Math.max(0, cards.length - visibleCount());
      if (index > max) index = max;
      var card = cards[0];
      var gap = 24;
      var width = card.getBoundingClientRect().width + gap;
      track.style.transform = "translateX(" + -(index * width) + "px)";
      prev.disabled = index <= 0;
      next.disabled = index >= max;
    }

    prev.addEventListener("click", function () {
      index = Math.max(0, index - 1);
      update();
    });
    next.addEventListener("click", function () {
      index = Math.min(cards.length - 1, index + 1);
      update();
    });

    window.addEventListener("resize", update);
    update();
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyClinicConfig();
    setYear();
    highlightNav();
    initMobileNav();
    initSmoothScroll();
    initContactForm();
    initAppointmentForm();
    initReviewsSlider();
  });
})();
