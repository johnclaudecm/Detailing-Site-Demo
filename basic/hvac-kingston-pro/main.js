(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motionOn = () => root.dataset.motion !== 'off' && !reduced.matches;

  // Motion toggle (persists)
  const toggles = document.querySelectorAll('[data-motion-toggle]');
  const setMotion = (on) => {
    root.dataset.motion = on ? 'on' : 'off';
    toggles.forEach(b => { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Motion on' : 'Motion off'; });
    localStorage.setItem('lhc-motion', on ? 'on' : 'off');
    syncStage();
  };
  toggles.forEach(b => b.addEventListener('click', () => setMotion(root.dataset.motion === 'off')));

  // Open-now status from real hours (Kingston time)
  const status = document.querySelector('[data-status]');
  if (status) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).map(p => [p.type, p.value]));
    const t = +parts.hour + parts.minute / 60;
    const hours = { Sat: [8, 14, '2 pm'], Sun: null };
    const today = parts.weekday in hours ? hours[parts.weekday] : [7.5, 18, '6 pm'];
    const open = today && t >= today[0] && t < today[1];
    status.textContent = open ? `Open now · until ${today[2]}` : 'Closed now · no-heat line open 24/7';
    status.dataset.open = String(open);
  }

  // Hero: headline halves part as you scroll into the split stage
  const head = document.querySelector('[data-part]');
  const hero = document.querySelector('[data-hero]');
  let ticking = false;
  const part = () => {
    ticking = false;
    const p = motionOn() ? Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.7))) : 0;
    head.style.setProperty('--part', p.toFixed(3));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(part); } }, { passive: true });

  // Signature: balance beam tips toward the active factor
  const stage = document.querySelector('.stage');
  const factors = [...document.querySelectorAll('.factor')];
  let active = null;
  function syncStage() {
    const live = motionOn();
    stage.classList.toggle('is-live', live);
    const w = live && active ? +active.dataset.weight : 0;
    stage.style.setProperty('--w', w);
    stage.dataset.lean = w < 0 ? 'l' : w > 0 ? 'r' : '';
    part();
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) active = e.target; });
    factors.forEach(f => f.classList.toggle('is-on', f === active));
    syncStage();
  }, { rootMargin: '-40% 0px -50% 0px' });
  factors.forEach(f => io.observe(f));
  reduced.addEventListener('change', syncStage);

  // Free sample: repair-or-replace estimator
  const RANGES = {
    furnace: ['$150 to $900', '$4,500 to $8,000'],
    ac: ['$150 to $1,200', '$5,000 to $9,000'],
    heatpump: ['$200 to $1,500', '$9,000 to $18,000'],
    boiler: ['$200 to $1,500', '$8,000 to $15,000'],
  };
  const SYM = { dead: 0, noise: 1, cycle: 0, bills: 1, rooms: -1 };
  const form = document.querySelector('[data-est]');
  const out = document.querySelector('[data-verdict]');
  const $ = s => out.querySelector(s);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const unit = d.get('unit'), age = +d.get('age'), sym = d.get('sym');
    let score = age + SYM[sym];
    const notes = [];
    if (unit === 'ac' && age >= 2) { score += 1; notes.push('An AC that age is likely on R-22, which makes every refill expensive.'); }
    if (sym === 'noise' && (unit === 'furnace' || unit === 'boiler')) notes.push('If you smell gas or exhaust, get everyone outside first and call your gas utility from there.');
    if (sym === 'rooms') notes.push('Cold rooms are often ducts or dampers, which we check before anyone talks about a new unit.');
    if (sym === 'dead') notes.push('No heat in winter? The 24/7 line is for exactly this.');
    const lean = score >= 3 ? 'r' : score === 2 ? 'b' : 'l';
    $('[data-lean]').textContent = { l: 'Leans fix. Worth repairing first.', b: 'Borderline. The repair quote decides.', r: 'Leans replace. Get a price on both.' }[lean];
    $('[data-fix]').textContent = RANGES[unit][0];
    $('[data-new]').textContent = RANGES[unit][1];
    const cols = out.querySelectorAll('.verdict-cols div');
    cols[0].classList.toggle('is-pick', lean === 'l');
    cols[1].classList.toggle('is-pick', lean === 'r');
    $('[data-note]').textContent = notes.join(' ');
    out.hidden = false;
    out.classList.remove('is-in'); void out.offsetWidth; out.classList.add('is-in');
  });

  setMotion(localStorage.getItem('lhc-motion') !== 'off');
})();
