/* Header state, scroll progress, active section, back-to-top. */
(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var progress = document.querySelector("[data-scroll-progress]");
  var backToTop = document.querySelector("[data-back-to-top]");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);
  var reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var ticking = false;

  function setActiveSection() {
    if (!sections.length) {
      return;
    }

    var probe = (header ? header.offsetHeight : 64) + 32;
    var current = null;

    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= probe) {
        current = sections[i];
      } else {
        break;
      }
    }

    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;

    if (atBottom) {
      current = sections[sections.length - 1];
    }

    navLinks.forEach(function (link) {
      var isActive = Boolean(
        current && link.getAttribute("href") === "#" + current.id
      );
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function update() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
    }

    if (progress) {
      document.documentElement.style.setProperty(
        "--scroll-progress",
        ratio.toFixed(4)
      );
    }

    if (backToTop) {
      backToTop.hidden = y < 600;
    }

    setActiveSection();
  }

  function schedule() {
    if (ticking) {
      return;
    }
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(schedule);
  }

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion && reducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  update();
})();
