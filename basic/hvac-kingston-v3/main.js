(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motionOn = () => root.dataset.motion !== 'off' && !reduced.matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Motion toggle (persists)
  const video = $('[data-video]');
  const setMotion = (on) => {
    root.dataset.motion = on ? 'on' : 'off';
    $$('[data-motion-toggle]').forEach(b => { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Motion on' : 'Motion off'; });
    localStorage.setItem('lhc3-motion', on ? 'on' : 'off');
    if (video) motionOn() ? video.play().catch(() => {}) : video.pause();
    onScroll();
  };
  $$('[data-motion-toggle]').forEach(b => b.addEventListener('click', () => setMotion(root.dataset.motion === 'off')));

  // Mobile menu
  const menuBtn = $('[data-menu]'), menu = $('#menu');
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

  // Live open/closed status from the real hours, Kingston time
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map(p => [p.type, p.value]));
  const t = +parts.hour + parts.minute / 60;
  const day = parts.weekday.replace('.', '');
  const today = day === 'Sun' ? null : day === 'Sat' ? [8, 14, '2 pm'] : [7.5, 18, '6 pm'];
  const open = !!today && t >= today[0] && t < today[1];
  $$('[data-status]').forEach(el => { el.textContent = open ? `Open now until ${today[2]}` : 'Shop closed · emergency line open'; });
  const card = $('.why-status');
  if (card) {
    card.dataset.open = 'true';
    $('[data-status-big]').textContent = open ? 'Open now' : 'Emergency line open';
    $('[data-status-sub]').textContent = open
      ? `Day crews out until ${today[2]}. Call before noon for a same-day visit.`
      : 'The shop is closed, but the 24/7 line answers no-heat calls tonight.';
  }

  // Accent band: split into words for the scroll fill
  const fillSec = $('[data-fill]');
  const fillWords = [];
  if (fillSec) {
    const p = $('[data-fill-text]', fillSec);
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 1 && n.classList.contains('chip')) { fillWords.push(n); return; }
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(chunk => {
            if (!chunk) return;
            if (/^\s+$/.test(chunk)) { frag.append(chunk); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = chunk;
            fillWords.push(s); frag.append(s);
          });
          n.replaceWith(frag);
        } else walk(n);
      });
    };
    walk(p);
  }

  const nav = $('[data-nav]');
  const fillBar = $('[data-fill-bar]') || document.createElement('i');
  const accents = $$('[data-accent]');
  const seq = $('[data-seq]');
  const seqImgs = seq ? $$('.visit-frame img', seq) : [];
  const seqSteps = seq ? $$('.visit-step', seq) : [];
  const seqN = $('[data-seq-n]');
  const frame = $('[data-seq-frame]');
  const para = $('[data-parallax]');
  let step = 0;

  const progress = (el) => {
    const r = el.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight));
  };

  function onScroll() {
    const live = motionOn();
    // Nav tiles flip colour over accent panels
    const onAccent = accents.some(a => { const r = a.getBoundingClientRect(); return r.top < 50 && r.bottom > 30; });
    nav.classList.toggle('on-accent', onAccent);

    // Word fill
    if (fillSec && live) {
      const p = progress(fillSec) * 1.15;
      const lit = Math.floor(p * fillWords.length);
      fillWords.forEach((w, i) => w.classList.toggle('lit', i < lit));
      fillBar.style.setProperty('--fill', clamp(progress(fillSec) * 1.15).toFixed(3));
    }

    // Pinned visit sequence
    if (seq) {
      const p = progress(seq);
      if (frame) frame.style.setProperty('--frame', live ? (0.9 + 0.1 * clamp(p * 5)).toFixed(4) : 1);
      const s = Math.min(3, Math.floor(p * 4));
      if (s !== step) {
        seqImgs.forEach((img, i) => img.classList.toggle('is-on', i === s));
        seqSteps.forEach((el, i) => el.classList.toggle('is-on', i === s));
        if (seqN) seqN.textContent = s + 1;
        step = s;
      }
    }

    // Check photo drifts slower than the page
    if (para) {
      const r = para.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) para.style.setProperty('--py', live ? `${((r.top + r.height / 2 - innerHeight / 2) * -0.12).toFixed(1)}px` : '0px');
    }
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', onScroll);

  // Stat count-up, once
  const counters = $$('[data-count]');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    if (!motionOn()) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const tick = (now) => {
      const k = clamp((now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = v < 0 ? `−${-v}` : v;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.5 });
  counters.forEach(c => io.observe(c));

  // Review card track: arrows page by one card, progress line follows the scroll
  const track = $('[data-rtrack]');
  if (track) {
    const prev = $('.reviews [data-prev]'), next = $('.reviews [data-next]'), bar = $('[data-rprog]');
    const page = () => track.querySelector('.rcard').offsetWidth + 10;
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth, k = max > 0 ? track.scrollLeft / max : 0;
      const w = clamp(track.clientWidth / track.scrollWidth, .15, 1);
      bar.style.setProperty('--w', `${(w * 100).toFixed(1)}%`);
      bar.style.setProperty('--x', `${(k * (1 - w) / w * 100).toFixed(1)}%`);
      prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft > max - 4;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -page(), behavior: motionOn() ? 'smooth' : 'auto' }));
    next.addEventListener('click', () => track.scrollBy({ left: page(), behavior: motionOn() ? 'smooth' : 'auto' }));
    track.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  // Emergency check tool
  const tool = $('[data-tool]');
  if (tool) {
    const qs = $$('[data-q]', tool), result = $('[data-result]', tool);
    const verdicts = {
      gas: ['Leave the house now.', 'From outside, call 911 and Enbridge Gas at 1-866-763-5427. Do not flip switches. Call us once the gas company says it is safe.', 'tel:911', 'Call 911'],
      now: ['Call our emergency line now.', 'Cold houses get risky fast for babies, seniors and anyone unwell. The line answers 24/7 and we send the nearest truck.', 'tel:+16135550147', 'Call now'],
      today: ['Call today.', 'No heat at all is a same-day job for us. After 6 pm the emergency line takes it, so you are not waiting until morning.', 'tel:+16135550147', 'Call now'],
      wait: ['A day visit is fine.', 'Weak or noisy heat usually means a filter, igniter or blower that is wearing out. Book a weekday slot and keep the thermostat steady until then.', 'tel:+16135550147', 'Call now']
    };
    const show = (q) => qs.forEach(el => el.classList.toggle('is-on', el.dataset.q === String(q)));
    tool.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (b) {
        const a = b.dataset.a, cur = +b.closest('[data-q]').dataset.q;
        if (a === 'next') { show(cur + 1); $(`[data-q="${cur + 1}"] button`, tool).focus(); return; }
        const [v, why, href, label] = verdicts[a];
        show(0);
        $('[data-verdict]', tool).textContent = v;
        $('[data-why]', tool).textContent = why;
        const cta = $('[data-result-cta]', tool); cta.href = href; cta.textContent = label;
        result.hidden = false; cta.focus();
      }
      if (e.target.closest('[data-restart]')) { result.hidden = true; show(1); $('[data-q="1"] button', tool).focus(); }
    });
  }

  setMotion(localStorage.getItem('lhc3-motion') !== 'off');
})();
