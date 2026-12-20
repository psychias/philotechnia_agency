/* Kalyra Resort & Spa · design concept by Philotechnia */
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

  /* Media slots: mark missing images so the placeholder label shows */
  $$(".media img").forEach(function (img) {
    var miss = function () { img.parentElement.classList.add("is-missing"); };
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });

  /* Hero video */
  var video = $("[data-hero-video]"), vBtn = $("[data-video-toggle]");
  if (video) {
    var sources = $$("source", video);
    var last = sources[sources.length - 1];
    if (last) last.addEventListener("error", function () {
      video.style.display = "none";
      video.parentElement.classList.add("is-missing");
      vBtn.hidden = true;
    });
    if (reduced) { video.removeAttribute("autoplay"); video.pause(); vBtn.setAttribute("aria-pressed", "true"); }
    vBtn.addEventListener("click", function () {
      var paused = vBtn.getAttribute("aria-pressed") === "true";
      if (paused) { video.play(); } else { video.pause(); }
      vBtn.setAttribute("aria-pressed", String(!paused));
      $(".sr-only", vBtn).textContent = paused ? "Pause background video" : "Play background video";
    });
  }

  /* Header: solid after scrolling, ribbon offset */
  var header = $("[data-header]"), ribbon = $(".ribbon"), mbar = $("[data-mbar]");
  function setRibbon() { doc.style.setProperty("--ribbon-h", ribbon.offsetHeight + "px"); }
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-solid", y > ribbon.offsetHeight + 10 || !menu.hidden);
    mbar.classList.toggle("is-on", y > window.innerHeight * 0.6);
  }

  /* Mobile menu */
  var burger = $("[data-burger]"), menu = $("[data-mobile-menu]");
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
    onScroll();
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () {
      if (a.hasAttribute("data-lang-demo")) return;
      burger.setAttribute("aria-expanded", "false"); menu.hidden = true; onScroll();
    });
  });

  setRibbon(); onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", setRibbon);

  /* Language menu (demo) */
  var langBtn = $("[data-lang-btn]"), langMenu = $("[data-lang-menu]");
  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = langBtn.getAttribute("aria-expanded") === "true";
    langBtn.setAttribute("aria-expanded", String(!open));
    langMenu.hidden = open;
  });
  document.addEventListener("click", function () { langBtn.setAttribute("aria-expanded", "false"); langMenu.hidden = true; });
  $$("[data-lang-demo]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); say("Greek and German versions are included in the live website."); });
  });

  /* Newsletter (demo) */
  $("[data-news]").addEventListener("submit", function (e) {
    e.preventDefault(); e.target.reset();
    say("Thank you. In the live website this joins your newsletter list.");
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
