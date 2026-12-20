/* Aethra · stone guesthouse · design concept by Philotechnia */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Toast */
  var toast = $("[data-toast]"), toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 3800);
  }

  /* Media slots: show the placeholder label when an image is missing */
  $$(".media img").forEach(function (img) {
    var miss = function () { img.parentElement.classList.add("is-missing"); };
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });

  /* Header shadow + mobile bar */
  var header = $("[data-header]"), mbar = $("[data-mbar]");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-solid", y > 40);
    mbar.classList.toggle("is-on", y > window.innerHeight * 0.6);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  var burger = $("[data-burger]"), menu = $("[data-mobile-menu]");
  function closeMenu() { burger.setAttribute("aria-expanded", "false"); menu.hidden = true; }
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Demo-only links */
  $$("[data-lang-demo]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); say("Greek and German versions are included in the live website."); });
  });
  $$("[data-demo]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); say("In the live website this opens a WhatsApp chat with Sofia."); });
  });

  /* Contact form (demo) */
  $("[data-form]").addEventListener("submit", function (e) {
    e.preventDefault(); e.target.reset();
    say("Thank you. In the live website this message goes straight to Sofia.");
  });

  /* Reveal on scroll */
  var items = $$(".reveal");
  if (!("IntersectionObserver" in window) || reduced) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
  }
})();
