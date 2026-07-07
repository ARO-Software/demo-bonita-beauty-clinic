/* =========================================================
   BONITA BEAUTY CLINIC — interactions
   Lightweight, transform/opacity only, reduced-motion aware
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Hero entrance ---- */
  var hero = document.getElementById("hero");
  if (hero) {
    if (reduceMotion) {
      hero.classList.add("ready");
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { hero.classList.add("ready"); });
      });
    }
  }

  /* ---- Sticky header condense ---- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 24) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Gentle gallery parallax on scroll ---- */
  if (!reduceMotion) {
    var galImgs = Array.prototype.slice.call(document.querySelectorAll(".gal-item img"));
    if (galImgs.length) {
      var ticking = false;
      var update = function () {
        var vh = window.innerHeight;
        galImgs.forEach(function (img) {
          var r = img.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          var progress = (r.top + r.height / 2 - vh / 2) / vh; // -0.5..0.5
          var shift = Math.max(-14, Math.min(14, progress * -18));
          img.style.setProperty("--gal-shift", shift.toFixed(2) + "px");
        });
        ticking = false;
      };
      var request = function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      };
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request, { passive: true });
      request();
    }
  }

  /* ---- Smooth-scroll for older browsers / offset for sticky header ---- */
  var headerH = 72;
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });
})();
