// Brightwell Heating & Air demo. Swap SHOP for a real lead's details.
const SHOP = {
  name: 'Brightwell Heating & Air',
  short: 'Brightwell',
  phone: '613-555-0182',
  tel: '+16135550182',
  email: 'hello@brightwellheating.ca',
  street: '742 Gardiners Rd',
  city: 'Kingston, ON K7M 3X9',
  since: 1987,
};
document.documentElement.classList.add('js');

const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 22c4 0 7-2.7 7-7 0-4.5-4-7-4.5-11C11 6 9.5 9 9.5 11c-1-.5-2-2-2-3.5C5.8 9.3 5 12 5 15c0 4.3 3 7 7 7z"/></svg>',
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------- Shared header + footer ----------
const page = document.body.dataset.page;
const links = [['services.html', 'Services', 'services'], ['about.html', 'About', 'about'], ['blog.html', 'Blog', 'blog'], ['book.html', 'Book Online', 'book'], ['contact.html', 'Contact', 'contact']];
const logo = `<a class="logo" href="index.html" aria-label="${SHOP.name} home"><span class="logo-mark">${I.flame.replace('currentColor', '#fff')}</span><span>${SHOP.short}<small>Heating &amp; Air</small></span></a>`;
$('#site-header')?.insertAdjacentHTML('afterbegin', `
  <div class="demo-ribbon"><b>Demo site</b> built for ${SHOP.name}. Booking is a working preview; nothing is sent.</div>
  <div class="site-header"><nav class="nav wrap" aria-label="Main">
    ${logo}
    <ul class="nav-links" id="nav-links">${links.map(([h, t, k]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
    <div class="nav-cta"><a class="btn btn-line" href="tel:${SHOP.tel}">${I.phone}<span class="num">${SHOP.phone}</span></a><a class="btn btn-ink" href="book.html">${I.cal}Book Online</a></div>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
  </nav></div>`);
const ico = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const AREAS = ['Kingston', 'Amherstview', 'Bath', 'Odessa', 'Napanee', 'Sydenham', 'Inverary', 'Harrowsmith', 'Gananoque', 'Wolfe Island'];
$('#site-footer')?.insertAdjacentHTML('afterbegin', `
  <footer class="site-footer">
    <div class="foot-trust"><div class="wrap">
      <span><b class="gold" aria-hidden="true">★★★★★</b><b>4.9</b> from 1,200+ reviews</span>
      <span>${ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}<b>38+</b> years in Kingston</span>
      <span>${ico('<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/>')}TSSA registered &amp; fully insured</span>
    </div></div>
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-brand">${logo}
          <p>Family-run since ${SHOP.since}. Heating and cooling for homes across Kingston and the Islands.</p>
          <div class="socials">
            <a href="#" aria-label="Facebook">${ico('<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3H12V7a1 1 0 0 1 1-1h2z"/>')}</a>
            <a href="#" aria-label="Instagram">${ico('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>')}</a>
            <a href="#" aria-label="Google reviews">${ico('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')}</a>
          </div>
        </div>
        <div><h4>Services</h4><ul><li><a href="services.html#furnace">Furnace repair</a></li><li><a href="services.html#ac">Air conditioning</a></li><li><a href="services.html#heat-pump">Heat pumps</a></li><li><a href="services.html#boiler">Boilers</a></li><li><a href="services.html#ductless">Ductless mini-splits</a></li><li><a href="services.html#air">Indoor air quality</a></li></ul></div>
        <div><h4>Service Areas</h4><ul class="foot-areas">${AREAS.map((a) => `<li><a href="contact.html#area">${a}</a></li>`).join('')}</ul><a class="foot-map" href="contact.html#area">View service area map ${I.arrow}</a></div>
        <div><h4>Contact</h4><ul>
            <li><a class="num" href="tel:${SHOP.tel}">${SHOP.phone}</a></li>
            <li><a href="mailto:${SHOP.email}">${SHOP.email}</a></li>
            <li><a href="about.html">About us</a></li>
            <li><a href="blog.html">Blog</a></li>
          </ul>
          <p class="foot-hours">Mon to Fri 7 am to 7 pm<br>Sat 8 am to 4 pm<br>24/7 emergency line</p></div>
      </div>
      <div class="foot-base"><span>&copy; ${new Date().getFullYear()} ${SHOP.name}. All rights reserved.</span><span class="foot-legal"><a href="legal.html#privacy">Privacy Policy</a><a href="legal.html#terms">Terms of Service</a><a href="legal.html#accessibility">Accessibility</a><a href="legal.html#sitemap">Sitemap</a></span><span>${SHOP.street}, ${SHOP.city}</span></div>
    </div>
  </footer>
  <div class="callbar"><a class="btn btn-line" href="tel:${SHOP.tel}">${I.phone}Call</a><a class="btn btn-accent" href="book.html">${I.cal}Book Online</a></div>`);

const menuBtn = $('.menu-btn');
menuBtn?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', open);
});
const hdr = $('.site-header');
addEventListener('scroll', () => hdr?.classList.toggle('scrolled', scrollY > 10), { passive: true });

// ---------- Reveal + stats count-up (Estes-style load) ----------
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el) {
  const end = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = reduce ? 0 : 1500;
  const fmt = (v) => v.toLocaleString('en-CA', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const tick = (t) => {
    const p = dur ? Math.min(1, (t - t0) / dur) : 1;
    el.textContent = fmt(end * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-count]', e.target).forEach((n, i) => setTimeout(() => countUp(n), i * 120));
  io.unobserve(e.target);
}), { threshold: .2 });
$$('.reveal, .stats').forEach((el) => io.observe(el));

// ---------- Live Kingston temperature (hero card) ----------
const wx = $('#wx-temp');
if (wx) {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=44.23&longitude=-76.49&current=temperature_2m')
    .then((r) => r.json())
    .then((d) => {
      const t = Math.round(d.current.temperature_2m);
      wx.innerHTML = `${t}<sup>&deg;C</sup>`;
      $('#wx-line').textContent = t < 12 ? 'Furnace acting up? Heat back on tonight.' : 'AC struggling? Cool air back by tonight.';
    })
    .catch(() => {});
}

// ---------- Hours: highlight today ----------
const today = $(`.hours tr[data-d="${new Date().getDay()}"]`);
today?.classList.add('today');

// ---------- Contact form (demo) ----------
$('#contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.innerHTML = '<h3>Thanks, message received.</h3><p class="lede" style="margin-top:10px">This is a demo, so nothing was sent. On the live site this lands in your inbox and CRM.</p>';
});

// ---------- Booking flow (demo; later a GHL calendar) ----------
const bk = $('#booker');
if (bk) {
  const state = { service: '', system: '', day: null, slot: '', name: '', phone: '', email: '', address: '', notes: '' };
  const steps = $$('.step', bk), prog = $$('.progress li', bk);
  let cur = 0;
  const fmtDay = (d) => d.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });

  // preselect from ?service=
  const pre = new URLSearchParams(location.search).get('service');
  const pick = (group, btn) => { $$('[aria-pressed]', group).forEach((b) => b.setAttribute('aria-pressed', b === btn)); };

  $$('[data-service]', bk).forEach((b) => {
    if (b.dataset.service === pre) { pick(b.parentElement, b); state.service = b.dataset.label; }
    b.addEventListener('click', () => { pick(b.parentElement, b); state.service = b.dataset.label; update(); });
  });
  $$('[data-system]', bk).forEach((b) => b.addEventListener('click', () => { pick(b.parentElement, b); state.system = b.textContent; update(); }));

  // Sundays closed; slots "full" by a fixed pattern so the demo looks lived-in.
  // Phones get a swipe strip (#days), wider screens a month calendar (#cal); both call chooseDay.
  const daysEl = $('#days'), slotsEl = $('#slots'), calEl = $('#cal');
  const windows = [['8', '10 am'], ['10 am', '12 pm'], ['12', '2 pm'], ['2', '4 pm'], ['4', '6 pm'], ['6', '8 pm']];
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const LAST = 30; // bookable days ahead
  const offsetOf = (d) => Math.round((d - start) / 864e5);
  const open = (d) => d.getDay() !== 0 && offsetOf(d) >= 0 && offsetOf(d) <= LAST;
  const same = (x, y) => x && y && x.toDateString() === y.toDateString();
  function chooseDay(d) {
    state.day = d; state.slot = '';
    $$('.day', daysEl).forEach((b) => b.setAttribute('aria-pressed', same(b._d, d)));
    drawCal(); drawSlots(d, offsetOf(d));
    $('#slots-head').textContent = d.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });
    update();
  }
  for (let i = 0, n = 0; n < 10; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i);
    if (d.getDay() === 0) continue;
    n++;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'day'; b.setAttribute('aria-pressed', 'false'); b._d = d;
    b.innerHTML = `<small>${i === 0 ? 'Today' : d.toLocaleDateString('en-CA', { weekday: 'short' })}</small><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-CA', { month: 'short' })}</span>`;
    b.addEventListener('click', () => chooseDay(d));
    daysEl.append(b);
  }
  let view = new Date(start.getFullYear(), start.getMonth(), 1);
  const maxDay = new Date(start); maxDay.setDate(maxDay.getDate() + LAST);
  function drawCal() {
    const y = view.getFullYear(), m = view.getMonth();
    const canPrev = view > new Date(start.getFullYear(), start.getMonth(), 1);
    const canNext = new Date(y, m + 1, 1) <= maxDay;
    let cells = '';
    for (let k = 0; k < new Date(y, m, 1).getDay(); k++) cells += '<span></span>';
    for (let day = 1; day <= new Date(y, m + 1, 0).getDate(); day++) {
      const d = new Date(y, m, day);
      cells += `<button type="button" data-d="${day}"${open(d) ? '' : ' disabled'} aria-pressed="${same(d, state.day)}"${same(d, start) ? ' class="today"' : ''}>${day}</button>`;
    }
    calEl.innerHTML = `<div class="cal-head"><button type="button" class="cal-nav" data-nav="-1" aria-label="Previous month"${canPrev ? '' : ' disabled'}>&lsaquo;</button><b>${view.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' })}</b><button type="button" class="cal-nav" data-nav="1" aria-label="Next month"${canNext ? '' : ' disabled'}>&rsaquo;</button></div><div class="cal-dow">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => `<span>${x}</span>`).join('')}</div><div class="cal-grid">${cells}</div>`;
  }
  calEl.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]'), day = e.target.closest('[data-d]');
    if (nav && !nav.disabled) { view = new Date(view.getFullYear(), view.getMonth() + +nav.dataset.nav, 1); drawCal(); }
    if (day && !day.disabled) chooseDay(new Date(view.getFullYear(), view.getMonth(), +day.dataset.d));
  });
  drawCal();
  function drawSlots(d, offset) {
    slotsEl.innerHTML = '';
    const sat = d.getDay() === 6, nowH = new Date().getHours();
    windows.forEach(([a, z], k) => {
      if (sat && k > 3) return;
      const startH = 8 + k * 2;
      const full = (offset === 0 && startH <= nowH + 1) || (d.getDate() * 7 + k * 3) % 5 === 0;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot'; b.disabled = full; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `${a} to ${z}<small>${full ? 'Booked' : 'Arrival window'}</small>`;
      b.addEventListener('click', () => { pick(slotsEl, b); state.slot = `${a} to ${z}`; update(); });
      slotsEl.append(b);
    });
    if (!slotsEl.querySelector('.slot:not(:disabled)')) slotsEl.innerHTML = '<p class="lede">That day is full. Try the next one, or call us for an emergency visit.</p>';
  }

  // details
  $$('#details input, #details textarea', bk).forEach((f) => f.addEventListener('input', () => { state[f.name] = f.value.trim(); f.closest('.field').classList.remove('bad'); update(); }));
  const checks = {
    name: (v) => v.length > 1 || 'Please add your name.',
    phone: (v) => v.replace(/\D/g, '').length >= 10 || 'A 10-digit phone number, please.',
    email: (v) => /^\S+@\S+\.\S+$/.test(v) || 'That email looks off.',
    address: (v) => v.length > 4 || 'Where should the tech go?',
  };
  const validDetails = (show) => Object.entries(checks).map(([k, fn]) => {
    const r = fn(state[k]), f = $(`[name="${k}"]`, bk).closest('.field');
    if (show) { f.classList.toggle('bad', r !== true); $('.err', f).textContent = r === true ? '' : r; }
    return r === true;
  }).every(Boolean);

  const canGo = [() => state.service && state.system, () => state.day && state.slot, () => validDetails(false), () => true];
  function update() {
    const s = (v) => v || '<span class="empty">Not chosen yet</span>';
    $('#sum-service').innerHTML = s(state.service && `${state.service}${state.system ? ` · ${state.system}` : ''}`);
    $('#sum-when').innerHTML = s(state.day && state.slot && `${fmtDay(state.day)}<br>${state.slot}`);
    $('#sum-where').innerHTML = s(state.address);
    $$('.next', bk).forEach((b) => { b.disabled = cur !== 2 && !canGo[cur](); });
  }
  function go(n) {
    if (n > cur && cur === 2 && !validDetails(true)) return;
    cur = n;
    steps.forEach((s, i) => (s.hidden = i !== cur));
    prog.forEach((p, i) => { p.classList.toggle('on', i === cur); p.classList.toggle('done', i < cur); });
    if (cur === 3) {
      $('#rv').innerHTML = [['Service', `${state.service} · ${state.system}`], ['Arrival', `${fmtDay(state.day)}, ${state.slot}`], ['Name', state.name], ['Phone', state.phone.replace(/\D/g, '').slice(-10).replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')], ['Email', state.email], ['Address', state.address], ['Notes', state.notes || 'None']]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v.replace(/</g, '&lt;')}</dd></div>`).join('');
    }
    update();
    bk.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  $$('.next', bk).forEach((b) => b.addEventListener('click', () => go(cur + 1)));
  $$('.back', bk).forEach((b) => b.addEventListener('click', () => go(cur - 1)));

  $('#confirm').addEventListener('click', () => {
    const ref = 'BW-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const first = state.name.split(' ')[0].replace(/</g, '&lt;');
    $('.progress', bk).hidden = true;
    steps.forEach((s) => (s.hidden = true));
    const done = $('#done');
    done.hidden = false;
    $('#done-ref').textContent = ref;
    $('#done-name').textContent = first;
    $('#done-when').textContent = `${fmtDay(state.day)} · ${state.slot.replace(/ /g, ' ')}`;
    // .ics so "Add to calendar" really works
    const [h] = state.slot.split(':').map(Number), d = new Date(state.day);
    d.setHours(h < 8 ? h + 12 : h);
    const p = (n) => String(n).padStart(2, '0'), stamp = (x) => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
    const e = new Date(d); e.setHours(d.getHours() + 2);
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:${ref}@brightwell\r\nDTSTART:${stamp(d)}\r\nDTEND:${stamp(e)}\r\nSUMMARY:${SHOP.name}: ${state.service}\r\nLOCATION:${state.address}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    $('#ics').href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    bk.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  steps.forEach((s, i) => (s.hidden = i !== 0));
  update();
}

// Awards shelf: on phones it becomes a looping carousel (cards duplicated once, CSS slides the track)
(() => {
  const shelf = document.querySelector('.awards');
  if (!shelf) return;
  const track = document.createElement('div');
  track.className = 'awards-track';
  track.append(...shelf.children);
  [...track.children].forEach((c) => { const d = c.cloneNode(true); d.classList.add('award-clone'); d.setAttribute('aria-hidden', 'true'); track.append(d); });
  shelf.append(track);
})();

// Hide the phone call bar while a section already showing Book + Call is on screen
(() => {
  const bar = document.querySelector('.callbar'), pairs = document.querySelectorAll('.hero-ctas');
  if (!bar || !pairs.length) return;
  const check = () => bar.classList.toggle('is-hidden', [...pairs].some((p) => { const r = p.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }));
  addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
})();

// Hero signature: photo slowly zooms and the weather card lifts as you scroll away (0 → 1 over the hero's height)
(() => {
  const card = document.querySelector('.hero-card');
  if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hero = card.closest('section');
  let raf = 0;
  const set = () => { raf = 0; const p = Math.min(1, Math.max(0, scrollY / hero.offsetHeight)); card.style.setProperty('--hz', p.toFixed(3)); };
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(set); }, { passive: true });
  set();
})();
