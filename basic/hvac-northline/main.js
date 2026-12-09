(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  }
  if (reduce) return; // no scroll-driven effects

  var hero = document.getElementById('hero');
  var temp = document.getElementById('temp');
  var route = document.getElementById('route');
  var steps = route ? route.querySelectorAll('li') : [];
  var ticking = false;

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    // hero: frost -> amber over the pinned scroll distance
    var r = hero.getBoundingClientRect();
    var p = clamp(-r.top / (r.height - vh));
    hero.style.setProperty('--p', p.toFixed(3));
    temp.textContent = Math.round(58 + p * 14); // 58 -> 72 degrees

    // route: line fills as the list passes the viewport middle
    var rr = route.getBoundingClientRect();
    var rp = clamp((vh * 0.6 - rr.top) / rr.height);
    route.style.setProperty('--rp', rp.toFixed(3));
    steps.forEach(function (li) {
      li.classList.toggle('on', li.getBoundingClientRect().top < vh * 0.65);
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
