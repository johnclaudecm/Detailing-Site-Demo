// Limestone Heating & Cooling — vanilla, no deps.
(() => {
  document.documentElement.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // --- Hero: the warm room opens out of a window frame as you scroll; readout −24° → 21°.
  const hero = $('.hero');
  const num = $('.readout__num');
  const label = $('.readout__label');
  const header = $('.header');
  const callbar = $('.callbar');
  const wide = matchMedia('(min-width: 720px)');
  // window frame start insets [top, right, bottom, left] in %
  const start = () => (wide.matches ? [18, 7, 30, 60] : [16, 7, 46, 50]);
  const ease = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  const setHero = (e) => {
    const s = start();
    ['--t', '--r', '--b', '--l'].forEach((k, i) => hero.style.setProperty(k, (s[i] * (1 - e)).toFixed(2) + '%'));
    hero.style.setProperty('--e', e.toFixed(4));
    const t = Math.round(-24 + 45 * e);
    num.textContent = (t < 0 ? '−' : '') + Math.abs(t);
    label.textContent = e < .5 ? 'Outside' : 'Inside';
  };

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const r = hero.getBoundingClientRect();
    const span = hero.offsetHeight - innerHeight;
    if (!reduce && span > 0) {
      const p = Math.min(1, Math.max(0, -r.top / span));
      setHero(ease(Math.min(1, p / .85))); // finish a little early so the room holds before release
    }
    const past = r.bottom <= header.offsetHeight + 1;
    header.classList.toggle('is-solid', past);
    callbar.classList.toggle('is-on', r.bottom < innerHeight * .4);
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  setHero(0);
  onScroll();

  // --- Reveal on scroll
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  // --- Services: sticky photo follows the row in the middle of the screen (desktop)
  const rows = $$('.svc__row');
  const imgs = $$('.services__media img');
  const count = $('.services__count');
  const activate = (i) => {
    rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
    imgs.forEach((im, j) => im.classList.toggle('is-on', j === i));
    count.textContent = String(i + 1).padStart(2, '0');
  };
  const sio = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) activate(+en.target.dataset.i);
  }), { rootMargin: '-45% 0px -50% 0px' });
  rows.forEach((r) => sio.observe(r));
  activate(0);

  // --- Reviews: one big quote at a time, counter + square arrows
  const quotes = $$('.quote');
  const qi = $('.quotes__i');
  let q = 0;
  $$('.quotes__btns .sq').forEach((b) => b.addEventListener('click', () => {
    quotes[q].classList.remove('is-on');
    q = (q + +b.dataset.dir + quotes.length) % quotes.length;
    quotes[q].classList.add('is-on');
    qi.textContent = String(q + 1).padStart(2, '0');
  }));

  // --- Hours: highlight today (shop's local time)
  const day = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' })).getDay();
  $(`.hours tr[data-day="${day}"]`)?.classList.add('is-today');
})();
