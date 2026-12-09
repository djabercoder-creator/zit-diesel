/* ============================================================================
   ZIT DIESEL® — منطق الصفحة
   يعتمد على assets/js/config.js لكل المحتوى. لا يوجد نص مكتوب هنا.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.ZIT_DIESEL;
  if (!CFG) {
    console.error("ZIT DIESEL : config.js غير موجود.");
    return;
  }

  var $ = function (selector, context) { return (context || document).querySelector(selector); };
  var $$ = function (selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); };

  var revealObserver = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ TEXTE */
  function t(path, vars) {
    var value = path.split(".").reduce(function (acc, key) {
      return acc && typeof acc === "object" ? acc[key] : undefined;
    }, CFG.ui || {});

    if (typeof value !== "string") return "";
    if (vars) {
      Object.keys(vars).forEach(function (key) {
        value = value.split("{" + key + "}").join(vars[key]);
      });
    }
    return value;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function icon(name) {
    if (!/^[a-z-]+$/.test(name || "")) name = "globe";
    return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  /* ------------------------------------------------------------------ LIENS */
  function digitsOnly(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function intlPhone(value) {
    var digits = digitsOnly(value);
    return digits.charAt(0) === "0" ? "213" + digits.slice(1) : digits;
  }

  function telHref(value) {
    return "tel:+" + intlPhone(value);
  }

  function waHref(branch) {
    var href = "https://wa.me/" + intlPhone(branch.phone);
    if (branch.whatsappMessage) href += "?text=" + encodeURIComponent(branch.whatsappMessage);
    return href;
  }

  function mapsHref(branch) {
    return branch.mapsUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(branch.mapsQuery || ""));
  }

  function directionsHref(branch) {
    return branch.directionsUrl || ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(branch.mapsQuery || ""));
  }

  function branchName(branch) {
    return branch.area + " · " + branch.city;
  }

  function branchAria(branch) {
    return branch.area + "، " + branch.city;
  }

  /* ------------------------------------------------------------------ HERO */
  function renderHero() {
    var logo = $("[data-logo]");
    if (logo) {
      logo.src = CFG.brand.logo;
      logo.alt = CFG.brand.logoAlt || CFG.brand.name;
    }

    var tagline = $("[data-tagline]");
    if (tagline) tagline.textContent = CFG.brand.tagline;

    var description = $("[data-description]");
    if (description) description.textContent = CFG.brand.description;

    var meta = $("[data-hero-meta]");
    if (meta) meta.textContent = t("hero.meta");

    $$("[data-site-link]").forEach(function (link) {
      link.href = CFG.siteUrl;
    });
  }

  /* ------------------------------------------------------------------ TÉLÉPHONES */
  function renderPhones() {
    var host = $("[data-phones]");
    if (!host) return;
    host.textContent = "";

    CFG.branches.forEach(function (branch, index) {
      var card = el("article", "phone-card reveal");
      card.style.setProperty("--d", index * 60 + "ms");

      var main = el("div", "phone-card__main");
      var name = el("p", "phone-card__name", branch.area);
      name.appendChild(el("span", "phone-card__city", " · " + branch.city));

      var number = el("a", "phone-card__number", branch.phoneDisplay || branch.phone);
      number.href = telHref(branch.phone);
      number.setAttribute("aria-label", t("a11y.callBranch", { branch: branchAria(branch) }) + " — " + (branch.phoneDisplay || branch.phone));

      main.appendChild(name);
      main.appendChild(number);

      var actions = el("div", "phone-card__actions");

      var call = el("a", "icon-btn icon-btn--call");
      call.href = telHref(branch.phone);
      call.setAttribute("aria-label", t("a11y.callBranch", { branch: branchAria(branch) }));
      call.innerHTML = icon("phone");

      actions.appendChild(call);

      if (branch.whatsapp) {
        var wa = el("a", "icon-btn icon-btn--wa");
        wa.href = waHref(branch);
        wa.target = "_blank";
        wa.rel = "noopener noreferrer";
        wa.setAttribute("aria-label", t("a11y.waBranch", { branch: branchAria(branch) }));
        wa.innerHTML = icon("whatsapp");
        actions.appendChild(wa);
      }

      card.appendChild(main);
      card.appendChild(actions);
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ LIENS */
  function renderLinks() {
    var host = $("[data-links]");
    if (!host) return;
    host.textContent = "";

    CFG.socials
      .filter(function (social) { return social.enabled && social.url; })
      .forEach(function (social, index) {
        var link = el("a", "link-tile reveal");
        link.href = social.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.setProperty("--d", index * 50 + "ms");

        var iconBox = el("span", "link-tile__icon");
        iconBox.innerHTML = icon(social.icon);

        link.appendChild(iconBox);
        link.appendChild(el("span", "link-tile__label", social.label));
        if (social.handle) link.appendChild(el("span", "link-tile__handle", social.handle));
        link.appendChild(el("span", "sr-only", " (" + t("a11y.external") + ")"));

        var arrow = el("span", "link-tile__arrow");
        arrow.innerHTML = icon("arrow-ur");
        link.appendChild(arrow);

        host.appendChild(link);
      });
  }

  /* ------------------------------------------------------------------ AGENCES */
  function buildMapFrame(branch) {
    var iframe = document.createElement("iframe");
    iframe.className = "map-frame";
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = t("agencies.mapOf") + " — " + branchName(branch);
    iframe.src = "https://www.google.com/maps?q=" + encodeURIComponent(branch.mapsQuery) + "&hl=ar&z=15&output=embed";
    return iframe;
  }

  function renderAgencies() {
    var host = $("[data-agencies]");
    if (!host) return;
    host.textContent = "";

    CFG.branches.forEach(function (branch, index) {
      var card = el("article", "branch reveal");
      card.id = "agence-" + branch.id;
      card.style.setProperty("--d", index * 70 + "ms");

      var map = el("div", "branch__map");
      map.appendChild(buildMapFrame(branch));

      var body = el("div", "branch__body");

      var head = el("div", "branch__head");
      head.appendChild(el("h3", null, branch.area));
      head.appendChild(el("span", "branch__city", branch.city));

      var phone = el("a", "branch__phone");
      phone.href = telHref(branch.phone);
      phone.setAttribute("aria-label", t("a11y.callBranch", { branch: branchAria(branch) }) + " — " + (branch.phoneDisplay || branch.phone));
      phone.innerHTML = icon("phone");
      var phoneNumber = document.createElement("span");
      phoneNumber.dir = "ltr";
      phoneNumber.textContent = branch.phoneDisplay || branch.phone;
      phone.appendChild(phoneNumber);

      var actions = el("div", "branch__actions");

      var directions = el("a", "btn btn--accent");
      directions.href = directionsHref(branch);
      directions.target = "_blank";
      directions.rel = "noopener noreferrer";
      directions.setAttribute("aria-label", t("a11y.directionsTo", { branch: branchAria(branch) }));
      directions.innerHTML = icon("route");
      directions.appendChild(el("span", null, t("agencies.directions")));

      var maps = el("a", "btn btn--ghost");
      maps.href = mapsHref(branch);
      maps.target = "_blank";
      maps.rel = "noopener noreferrer";
      maps.setAttribute("aria-label", t("agencies.maps") + " — " + t("a11y.openMaps", { branch: branchAria(branch) }));
      maps.innerHTML = icon("map");
      maps.appendChild(el("span", null, t("agencies.maps")));

      actions.appendChild(directions);
      actions.appendChild(maps);

      body.appendChild(head);
      body.appendChild(phone);
      body.appendChild(actions);

      card.appendChild(map);
      card.appendChild(body);
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ PAGE */
  function setMeta(attribute, name, content) {
    var node = document.head.querySelector("meta[" + attribute + '="' + name + '"]');
    if (node) node.setAttribute("content", content);
  }

  function applyStatic() {
    document.title = CFG.meta.title;

    setMeta("name", "description", CFG.meta.description);
    setMeta("property", "og:title", CFG.brand.name + CFG.brand.mark + " — " + CFG.brand.tagline);
    setMeta("property", "og:description", CFG.meta.description);
    setMeta("property", "og:url", CFG.siteUrl);

    var cover = $("[data-cover]");
    if (cover && CFG.cover && CFG.cover.src) {
      cover.src = CFG.cover.src;
      cover.alt = CFG.cover.alt || "";
      if (CFG.cover.small) {
        cover.srcset = CFG.cover.small + " 900w, " + CFG.cover.src + " 1774w";
        cover.sizes = "(max-width: 700px) 100vw, 660px";
      }
    }

    $$("[data-brand-name]").forEach(function (node) { node.textContent = CFG.brand.name; });
    $$("[data-brand-mark]").forEach(function (node) { node.textContent = CFG.brand.mark || ""; });

    $$("[data-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) node.textContent = value;
    });

    var year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    if (CFG.theme && CFG.theme.accent) {
      document.documentElement.style.setProperty("--accent", CFG.theme.accent);
    }

    renderHero();
  }

  /* ------------------------------------------------------------------ REVEAL */
  function observeReveals() {
    if (!("IntersectionObserver" in window) || reduceMotion) {
      $$(".reveal").forEach(function (node) { node.classList.add("is-in"); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    }

    $$(".reveal:not(.is-in)").forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------ INIT */
  function init() {
    applyStatic();
    renderPhones();
    renderLinks();
    renderAgencies();
    observeReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
