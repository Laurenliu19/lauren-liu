/* ==========================================================================
   LIVING INCONVENIENTLY — shared interactive behaviour
   Vanilla JS only. Degrades gracefully; respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Reveal-on-scroll (page-turn feel) ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---- Hero title drift on scroll ---- */
  var heroDisplay = document.querySelector('.hero .display');
  if (heroDisplay && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      var offset = Math.min(y * 0.08, 40);
      heroDisplay.style.transform = 'translateY(' + offset + 'px)';
    }, { passive: true });
  }

  /* ---- Reading-progress indicator on work.html ---- */
  var projects = document.querySelectorAll('.project[data-index]');
  var progressCurrent = document.querySelector('.progress-current');
  if (projects.length && progressCurrent && 'IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          progressCurrent.textContent = entry.target.getAttribute('data-index');
        }
      });
    }, { threshold: 0.5 });
    projects.forEach(function (p) { po.observe(p); });
  }
})();