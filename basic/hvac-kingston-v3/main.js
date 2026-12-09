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

  const nav = $('[data-nav]');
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

  // Recent jobs: slow drift, loops, stops while the visitor touches or hovers it
  const jobs = $('[data-jobs]'), row = $('[data-jobs-row]');
  if (jobs && row) {
    row.append(...[...row.children].map(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; return c; }));
    let hold = false, seen = false, pos = 0;
    const stop = () => { hold = true; }, go = () => { hold = false; pos = jobs.scrollLeft; };
    ['pointerenter', 'touchstart', 'focusin'].forEach(e => jobs.addEventListener(e, stop, { passive: true }));
    ['pointerleave', 'touchend', 'focusout'].forEach(e => jobs.addEventListener(e, go, { passive: true }));
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(jobs);
    const drift = () => {
      if (seen && !hold && motionOn()) {
        const half = row.scrollWidth / 2;
        pos += 0.35;
        if (pos >= half) pos -= half;
        jobs.scrollLeft = pos;
      }
      requestAnimationFrame(drift);
    };
    requestAnimationFrame(drift);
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

  // Service-area map: dashed outline, tinted inside, shop pin (Leaflet + OpenStreetMap tiles, no API key)
  const areaEl = $('[data-area-map]');
  if (areaEl && window.L) {
    const map = L.map(areaEl, { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomControl: false, attributionControl: true, zoomSnap: 0.25 });
    L.control.zoom({ position: 'topright' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    // Service area traced from OpenStreetMap tiles: 3 km hull around the 9 towns, clipped to land
    // (mainland + Wolfe Island). Re-run the trace if a client's area changes.
    const MAINLAND = [[44.4353,-76.5967], [44.4294,-76.5603], [44.4205,-76.5699], [44.4142,-76.5651], [44.4142,-76.5582], [44.4186,-76.5507], [44.4225,-76.5452], [44.4259,-76.5452], [44.4235,-76.5397], [44.425,-76.5342], [44.396,-76.3728], [44.3916,-76.3673], [44.3926,-76.3543], [44.3558,-76.1497], [44.3489,-76.1346], [44.3361,-76.125], [44.3327,-76.138], [44.3273,-76.1442], [44.3238,-76.1662], [44.3194,-76.1703], [44.3155,-76.1675], [44.3121,-76.1723], [44.317,-76.1778], [44.317,-76.1833], [44.3116,-76.1909], [44.3076,-76.1909], [44.3047,-76.1847], [44.3067,-76.1771], [44.3003,-76.1758], [44.3027,-76.1819], [44.3027,-76.1874], [44.2998,-76.1916], [44.2953,-76.1922], [44.2963,-76.1991], [44.2934,-76.2053], [44.2875,-76.208], [44.2801,-76.217], [44.2777,-76.228], [44.2644,-76.2527], [44.2624,-76.276], [44.2526,-76.287], [44.2477,-76.2994], [44.2467,-76.309], [44.2501,-76.3241], [44.2467,-76.3392], [44.2482,-76.344], [44.255,-76.344], [44.2585,-76.3488], [44.2663,-76.3426], [44.2708,-76.3467], [44.2713,-76.3502], [44.2659,-76.3598], [44.2663,-76.3673], [44.2629,-76.377], [44.257,-76.3818], [44.2506,-76.3914], [44.2501,-76.3996], [44.2437,-76.4113], [44.2398,-76.4236], [44.2349,-76.4305], [44.2349,-76.4497], [44.2275,-76.4621], [44.2275,-76.4779], [44.2221,-76.4902], [44.2226,-76.4985], [44.2181,-76.5129], [44.2181,-76.5184], [44.2142,-76.5246], [44.2152,-76.5314], [44.2191,-76.5369], [44.2191,-76.5438], [44.2167,-76.5472], [44.2112,-76.5459], [44.2088,-76.5486], [44.2112,-76.5555], [44.2083,-76.5637], [44.2117,-76.5692], [44.2122,-76.5761], [44.2157,-76.5802], [44.2157,-76.5857], [44.2098,-76.5939], [44.2019,-76.5939], [44.1999,-76.5967], [44.2009,-76.6104], [44.2098,-76.6104], [44.2152,-76.6132], [44.2216,-76.6193], [44.2245,-76.6255], [44.2186,-76.6427], [44.2137,-76.6489], [44.2137,-76.6653], [44.2068,-76.6832], [44.2073,-76.6887], [44.2108,-76.6928], [44.2108,-76.699], [44.2044,-76.712], [44.2034,-76.7237], [44.1965,-76.7319], [44.1837,-76.7553], [44.1807,-76.7677], [44.1822,-76.7759], [44.1748,-76.7869], [44.1674,-76.7931], [44.1635,-76.8047], [44.227,-76.9736], [44.2339,-76.9826], [44.2427,-76.9881], [44.2541,-76.9881], [44.2634,-76.9819], [44.2737,-76.9654], [44.4303,-76.6187], [44.4338,-76.6084], [44.4348,-76.5974]];
    const WOLFE = [[44.2359,-76.3358], [44.2329,-76.3309], [44.2324,-76.3241], [44.2216,-76.309], [44.2245,-76.3021], [44.2309,-76.2994], [44.2334,-76.2946], [44.2314,-76.2843], [44.225,-76.2849], [44.2221,-76.2781], [44.2231,-76.274], [44.2299,-76.265], [44.2344,-76.252], [44.2354,-76.241], [44.2275,-76.2259], [44.229,-76.219], [44.2339,-76.2108], [44.2339,-76.2053], [44.2329,-76.2012], [44.2167,-76.2012], [44.2058,-76.2362], [44.2029,-76.2403], [44.1985,-76.241], [44.197,-76.2486], [44.1985,-76.254], [44.1975,-76.2678], [44.2049,-76.2664], [44.2078,-76.2726], [44.2063,-76.2788], [44.2078,-76.2918], [44.2039,-76.3083], [44.2083,-76.3145], [44.2093,-76.3193], [44.2024,-76.3344], [44.2034,-76.3378], [44.2004,-76.3467], [44.2034,-76.355], [44.2019,-76.3625], [44.1989,-76.3667], [44.194,-76.3673], [44.1832,-76.3591], [44.1802,-76.3529], [44.1807,-76.3467], [44.1847,-76.3385], [44.1847,-76.3364], [44.1827,-76.3364], [44.1748,-76.3433], [44.1684,-76.3564], [44.162,-76.3591], [44.1482,-76.379], [44.1433,-76.3818], [44.1389,-76.3776], [44.1374,-76.3694], [44.1423,-76.3584], [44.1369,-76.3515], [44.1344,-76.3515], [44.1344,-76.3756], [44.126,-76.3852], [44.1196,-76.3982], [44.1177,-76.4133], [44.1152,-76.4168], [44.1098,-76.4188], [44.1014,-76.4333], [44.1039,-76.436], [44.1078,-76.436], [44.1108,-76.4401], [44.1191,-76.4648], [44.1226,-76.4607], [44.126,-76.4607], [44.1389,-76.4518], [44.1428,-76.4532], [44.1458,-76.4573], [44.1458,-76.4628], [44.1398,-76.4697], [44.1359,-76.4841], [44.1393,-76.4923], [44.1379,-76.5067], [44.1418,-76.5108], [44.1467,-76.5081], [44.1507,-76.5019], [44.1561,-76.4999], [44.1605,-76.504], [44.161,-76.5074], [44.165,-76.5081], [44.1679,-76.5143], [44.161,-76.526], [44.1576,-76.526], [44.1586,-76.5335], [44.1497,-76.5507], [44.1502,-76.5548], [44.1531,-76.5555], [44.1728,-76.5273], [44.1822,-76.526], [44.1817,-76.5157], [44.1842,-76.506], [44.1758,-76.4957], [44.1758,-76.4902], [44.1916,-76.4628], [44.1901,-76.4573], [44.1955,-76.4388], [44.1999,-76.4346], [44.2068,-76.4415], [44.2088,-76.4394], [44.2103,-76.4319], [44.2152,-76.425], [44.2127,-76.412], [44.2157,-76.3969], [44.2206,-76.3927], [44.225,-76.3969], [44.2255,-76.4037], [44.228,-76.4044], [44.2309,-76.401], [44.2314,-76.3907], [44.2275,-76.3893], [44.224,-76.3824], [44.228,-76.3749], [44.2265,-76.366], [44.2304,-76.3598], [44.2314,-76.3461], [44.2354,-76.3364]];
    const area = L.polygon([[MAINLAND], [WOLFE]], { color: '#0B7FB8', weight: 2.5, dashArray: '8 8', fillColor: '#9FE3FF', fillOpacity: .38, lineJoin: 'round', interactive: false }).addTo(map);
    L.circleMarker([44.2312, -76.5180], { radius: 8, color: '#0D0E0F', weight: 3, fillColor: '#9FE3FF', fillOpacity: 1 })
      .bindTooltip('Limestone · 1146 Princess St', { permanent: true, direction: innerWidth < 600 ? 'top' : 'right', offset: innerWidth < 600 ? [0, -10] : [10, 0], className: 'area-shop' })
      .addTo(map);
    map.fitBounds(area.getBounds(), { padding: [28, 28] });
    addEventListener('resize', () => map.fitBounds(area.getBounds(), { padding: [28, 28] }));
  }

  // Quote box: no server, it opens a text to the shop with the answers filled in
  const quote = $('[data-quote]');
  if (quote) quote.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(quote);
    const body = `Hi, this is ${f.get('name')}. I'd like a quote for: ${f.get('service')}.` + (f.get('note') ? ` ${f.get('note')}` : '');
    location.href = `sms:${quote.dataset.sms}?body=${encodeURIComponent(body)}`;
  });

  setMotion(localStorage.getItem('lhc3-motion') !== 'off');
})();
