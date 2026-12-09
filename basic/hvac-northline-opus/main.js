(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  /* Hero: scroll position inside the tall .hero → --p (0 frozen, 1 warm) */
  const hero = $('.hero'), stage = $('.hero-stage');
  const tempEl = $('[data-hero-temp]'), statusEl = $('[data-hero-status]');
  const COLD = 52, SET = 70;
  let ticking = false, lastP = -1;

  function paint(p) {
    if (Math.abs(p - lastP) < 0.002) return;
    lastP = p;
    hero.style.setProperty('--p', p.toFixed(4));
    tempEl.textContent = Math.round(COLD + (SET - COLD) * p);
    statusEl.textContent = p < 0.04 ? 'Not running' : p < 0.97 ? 'Heating, 96% efficient' : 'Holding at 70°';
  }
  function onScroll() {
    ticking = false;
    document.body.classList.toggle('show-mcall', hero.getBoundingClientRect().bottom < innerHeight * 0.6);
    if (still.matches) return paint(1);
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const run = hero.offsetHeight - stage.offsetHeight;
    const p = run > 0 ? (top - hero.getBoundingClientRect().top) / run : 1;
    paint(Math.min(1, Math.max(0, p)));
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  still.addEventListener?.('change', queue);
  onScroll();

  /* Services: one open at a time; desktop panel mirrors the open row */
  const rows = $$('.svc');
  const pEta = $('[data-panel-eta]'), pLine = $('[data-panel-line]'), pImg = $('[data-panel-img]'), route = $('.route-line');
  rows.forEach(row => $('.svc-btn', row).addEventListener('click', () => {
    if (row.classList.contains('is-on')) return;
    rows.forEach(r => { r.classList.toggle('is-on', r === row); $('.svc-btn', r).setAttribute('aria-expanded', r === row); });
    pEta.textContent = row.dataset.eta;
    pLine.textContent = row.dataset.line;
    pImg.classList.add('is-swapping');
    setTimeout(() => { pImg.src = row.dataset.photo; pImg.classList.remove('is-swapping'); }, 220);
    route.classList.remove('is-drawing'); void route.getBoundingClientRect(); route.classList.add('is-drawing');
  }));

  /* Reviews: native scroll-snap; dots + arrows follow it */
  const track = $('[data-track]'), cards = $$('.rev', track), dotsBox = $('[data-dots]');
  const dots = cards.map((c, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Review ${i + 1} of ${cards.length}`);
    b.addEventListener('click', () => go(i));
    dotsBox.append(b);
    return b;
  });
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const current = () => Math.round(track.scrollLeft / step());
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(cards.length - 1, i)) * step(), behavior: still.matches ? 'auto' : 'smooth' });
  const mark = () => { const i = current(); dots.forEach((d, j) => d.setAttribute('aria-current', i === j)); };
  track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
  $('[data-prev]').addEventListener('click', () => go(current() - 1));
  $('[data-next]').addEventListener('click', () => go(current() + 1));
  mark();

  /* ZIP check: Franklin County + neighbours (430xx–432xx) */
  const zipForm = $('[data-zip]'), zipOut = $('[data-zip-out]');
  zipForm.addEventListener('submit', e => {
    e.preventDefault();
    const z = zipForm.zip.value.trim();
    zipOut.className = 'zip-out';
    if (!/^\d{5}$/.test(z)) { zipOut.textContent = 'Enter a 5-digit ZIP code, like 43214.'; zipOut.classList.add('no'); return; }
    const inArea = /^43[0-2]\d\d$/.test(z);
    zipOut.textContent = inArea
      ? `Yes, ${z} is in our area. Same-day visits most weekdays.`
      : `${z} is outside our usual area. Call and we'll tell you if we can still come.`;
    zipOut.classList.add(inArea ? 'ok' : 'no');
  });

  /* Hours: mark today, say whether the office is open right now */
  const now = new Date(), day = now.getDay(), hr = now.getHours() + now.getMinutes() / 60;
  const today = $(`tr[data-day="${day}"]`), status = $('[data-open-status]');
  if (today) {
    today.classList.add('is-today');
    const [o, c] = today.dataset.hours.split('-').map(Number);
    if (today.dataset.hours && hr >= o && hr < c) {
      status.textContent = `Office open until ${c > 12 ? c - 12 : c} pm`;
      status.classList.add('is-open');
    } else {
      status.textContent = 'Office closed. Emergency line open';
    }
  }

  $('[data-year]').textContent = now.getFullYear();
})();
