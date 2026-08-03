// Shared behaviour for all Aurelia pages: mobile nav + scroll reveals.
(function () {
  // ---- Mobile nav toggle ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // ---- Scroll-triggered reveals ----
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.feature, .profile, .event, .tier, .value, .split__art, .stat, .impact-card, .role');
  if (reduce || !('IntersectionObserver' in window)) return; // no motion: leave content visible

  items.forEach(function (el, i) {
    el.classList.add('will-reveal');
    el.style.transitionDelay = (i % 3) * 80 + 'ms'; // gentle per-row stagger
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  items.forEach(function (el) { io.observe(el); });
})();