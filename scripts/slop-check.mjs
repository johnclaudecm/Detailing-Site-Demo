#!/usr/bin/env node
// Zero-dep anti-slop linter for plain HTML/CSS/JS sites. Rules: ~/.claude/skills/pro-site/rulebook.md
// Usage: node scripts/slop-check.mjs <site-dir>   |   node scripts/slop-check.mjs --selftest
// ponytail: regex heuristics, not a DOM parse. Catches the common tells; the rulebook covers the rest by eye.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const BANNED_FONTS = ['inter', 'geist', 'roboto', 'poppins', 'montserrat', 'open sans', 'dm sans', 'lato', 'system-ui', '-apple-system', 'segoe ui', 'arial', 'helvetica'];
const GENERIC = ['serif', 'sans-serif', 'monospace', 'cursive', 'inherit', 'initial', 'ui-sans-serif', 'ui-serif', 'blinkmacsystemfont'];
const BANNED_COPY = ['elevate', 'seamless', 'unlock', 'unleash', 'delve', 'supercharge', 'next-gen', 'revolutioniz', 'world-class',
  'look no further', 'trusted partner', 'peace of mind', 'one-stop', 'cutting-edge', 'state-of-the-art', 'not just a'];

const count = (s, re) => (s.match(re) || []).length;

function visibleText(html) {
  return html.replace(/<head[\s\S]*?<\/head>/i, ' ').replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&mdash;|&#8212;/g, '—').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
}

function hue(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map(c => c + c).join('');
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d < 0.15) return null; // greyish
  const H = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (H * 60 + 360) % 360;
}

export function check({ html, css, js = '' }) {
  const out = [];
  const add = (level, id, msg) => out.push({ level, id, msg });
  const text = visibleText(html).toLowerCase();
  const sections = Math.max(1, count(html, /<section\b/gi));
  const firstBlock = (html.match(/<body[\s\S]*?<\/section>/i) || [html.slice(0, 6000)])[0];

  // Fonts: first family of every font-family declaration or --*font* token, plus Google Fonts link families.
  const fams = new Set();
  for (const m of css.matchAll(/(?:font-family|--[\w-]*font[\w-]*)\s*:\s*([^;}]+)/gi)) {
    const first = m[1].split(',')[0].trim().replace(/["']/g, '').toLowerCase();
    if (first && !first.startsWith('var(') && !GENERIC.includes(first)) fams.add(first);
  }
  for (const m of html.matchAll(/family=([^&":]+)/g)) fams.add(decodeURIComponent(m[1]).replace(/\+/g, ' ').toLowerCase());
  const banned = [...fams].filter(f => BANNED_FONTS.includes(f));
  if (!fams.size || banned.length === fams.size) add('FAIL', 'fonts', `only default faces: ${[...fams].join(', ') || 'none declared'}`);
  else if (banned.length) add('WARN', 'fonts', `default face in use: ${banned.join(', ')} (fine for body, never headings)`);
  if (fams.size > 3) add('WARN', 'fonts', `${fams.size} families (max 2): ${[...fams].join(', ')}`);

  // Eyebrows: classes styled uppercase + tracked, used right before a heading.
  const ebClasses = new Set(['eyebrow', 'kicker', 'overline']);
  for (const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g))
    if (/text-transform\s*:\s*uppercase/i.test(m[2]) && /letter-spacing/i.test(m[2]))
      for (const c of m[1].matchAll(/\.([\w-]+)/g)) ebClasses.add(c[1]);
  let eyebrows = 0;
  for (const m of html.matchAll(/<(\w+)[^>]*class="([^"]*)"[^>]*>[^<]{1,60}<\/\1>\s*<h[12]\b/gi))
    if (m[2].split(/\s+/).some(c => ebClasses.has(c))) eyebrows++;
  if (eyebrows > Math.ceil(sections / 3)) add(eyebrows > sections / 2 ? 'FAIL' : 'WARN', 'eyebrows', `${eyebrows} eyebrow labels over headings across ${sections} sections (max 1 in 3)`);

  // Accent spread: var(--accent*) used outside CTA/link/focus selectors.
  const accentVar = (css.match(/--(accent|brand|cta)[\w-]*(?=\s*:)/i) || [])[0];
  if (accentVar) {
    let stray = 0;
    for (const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g))
      if (m[2].includes(`var(${accentVar})`) && !/btn|button|cta|call|\ba\b|a:|link|focus|selection|caret|tool|star|:root/i.test(m[1])) stray++;
    if (stray > 4) add(stray > 8 ? 'FAIL' : 'WARN', 'accent', `${accentVar} used in ${stray} non-CTA rules (highlighter rule: CTA/links only)`);
  } else add('WARN', 'accent', 'no --accent token found; cannot check 60-30-10');

  // Purple gradients, gradient text, glows.
  for (const m of css.matchAll(/gradient\(([^;]+)/gi))
    if ((m[1].match(/#[0-9a-f]{3,6}\b/gi) || []).some(h => { const x = hue(h); return x !== null && x >= 235 && x <= 300; })) {
      add('FAIL', 'purple', `purple/indigo gradient: ${m[0].slice(0, 60)}`); break;
    }
  if (/background-clip\s*:\s*text/i.test(css) && /gradient/i.test(css)) add('FAIL', 'gradient-text', 'gradient text');
  const glows = [...css.matchAll(/(?:box|text)-shadow\s*:[^;]*\b0(?:px)?\s+0(?:px)?\s+(\d+)px\s+([^;,]+)/gi)]
    .filter(m => +m[1] >= 8 && !/rgba?\(\s*0\s*,\s*0\s*,\s*0|#000|black|transparent/i.test(m[2]));
  if (glows.length) add('FAIL', 'glow', `${glows.length} coloured zero-offset glow shadow(s)`);

  // Same radius everywhere.
  const radii = [...css.matchAll(/border-radius\s*:\s*([^;}]+)/gi)].map(m => m[1].trim()).filter(v => !/^0(px)?$|50%|999|9999/.test(v));
  if (radii.length >= 5) {
    const top = Object.entries(radii.reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1])[0];
    if (top[1] / radii.length >= 0.8 && parseFloat(top[0]) >= 12) add('WARN', 'radius', `${top[0]} on ${top[1]}/${radii.length} radii (same rounded corners everywhere)`);
  }

  // Motion.
  const reveals = count(html, /class="[^"]*\b(reveal|fade|fade-up|fade-in|animate|aos)\b[^"]*"|data-(aos|reveal|animate)\b/gi);
  if (reveals >= sections && sections >= 4) add('FAIL', 'fade-all', `${reveals} reveal elements across ${sections} sections (everything fades in)`);
  else if (reveals > 3) add('WARN', 'fade-all', `${reveals} reveal elements (keep to 2-3 chosen moments)`);
  if (/<h1[^>]*class="[^"]*\b(reveal|fade|animate)/i.test(firstBlock)) add('FAIL', 'hero-fade', 'hero headline fades in (first-screen text must be instant)');
  if (!/prefers-reduced-motion/.test(css + js)) add('FAIL', 'reduced-motion', 'no prefers-reduced-motion handling');
  if (!/data-motion-toggle/.test(html)) add('FAIL', 'motion-toggle', 'no visible motion on/off toggle (data-motion-toggle)');
  if (/transition\s*:\s*all\b/i.test(css)) add('WARN', 'transition-all', 'transition: all');
  if (/\bease-in\b(?!-)/.test(css)) add('WARN', 'ease-in', 'ease-in on UI (use ease-out curve)');
  if (/cursor\s*:\s*(none|url)/i.test(css) || /mousemove|pointermove/.test(js)) add('FAIL', 'cursor', 'custom cursor / cursor-follow effect (John rejects)');

  // Structure + copy.
  const cardClasses = {};
  for (const m of html.matchAll(/class="([\w-]*(?:card|feature|benefit|tile)[\w-]*)[^"]*"[^>]*>([\s\S]{0,500}?)<\/(?:article|div|li)>/gi))
    if (/<svg|icon/i.test(m[2]) && /<h3/i.test(m[2])) cardClasses[m[1]] = (cardClasses[m[1]] || 0) + 1;
  for (const [c, n] of Object.entries(cardClasses)) if (n >= 3) add('WARN', 'icon-cards', `${n} identical icon+heading cards (.${c})`);
  if (/class="[^"]*\b(pill|badge|chip)\b[^"]*"[^>]*>\s*new\b/i.test(firstBlock)) add('FAIL', 'new-pill', '"New" pill in hero');
  if (/\b0\d\s*\/\s*0\d\b/.test(text)) add('WARN', 'section-numbers', 'section counters like 01 / 04');
  for (const w of BANNED_COPY) if (text.includes(w)) add('FAIL', 'copy', `filler copy: "${w}"`);
  const dashes = count(visibleText(html), /—/g);
  if (dashes) add('FAIL', 'em-dash', `${dashes} em dash(es) in visible text`);
  if (!/href="tel:/i.test(firstBlock)) add('FAIL', 'hero-cta', 'no tel: link in the hero / first section');
  if (!/data-tool\b/.test(html)) add('FAIL', 'free-sample', 'no free-sample tool (data-tool estimator/quiz)');

  // Hygiene.
  if (!/<title[^>]*>[^<]{3,}<\/title>/i.test(html)) add('FAIL', 'meta', 'missing <title>');
  if (!/<meta[^>]+name="description"/i.test(html)) add('FAIL', 'meta', 'missing meta description');
  if (!/<meta[^>]+property="og:image"/i.test(html)) add('FAIL', 'meta', 'missing og:image');
  if (!/<link[^>]+rel="[^"]*icon/i.test(html)) add('WARN', 'meta', 'missing favicon');
  if (/<!--\s*[\w\s/&]*section\s*-->/i.test(html)) add('FAIL', 'fingerprint', 'builder-style "<!-- X Section -->" comments');
  if (/src="[^"]*(hero-image|feature-\d)/i.test(html)) add('WARN', 'fingerprint', 'section-named image files');
  if (/cdn\.tailwindcss/i.test(html)) add('FAIL', 'fingerprint', 'Tailwind from CDN');
  if (/lucide/i.test(html + js)) add('WARN', 'icons', 'stock Lucide icons');
  if (/(?:^|[;{\s])(?:color|background(?:-color)?)\s*:\s*(#000\b|#000000\b|black\b)/im.test(css)) add('WARN', 'pure-black', 'pure #000 (use an off-black)');

  return out;
}

function readSite(dir) {
  const files = readdirSync(dir);
  const cat = ext => files.filter(f => f.endsWith(ext)).map(f => readFileSync(join(dir, f), 'utf8')).join('\n');
  return { html: readFileSync(join(dir, 'index.html'), 'utf8'), css: cat('.css'), js: cat('.js') };
}

function report(results, label) {
  const fails = results.filter(r => r.level === 'FAIL').length, warns = results.length - fails;
  for (const r of results.sort((a, b) => a.level.localeCompare(b.level))) console.log(`${r.level}  ${r.id.padEnd(15)} ${r.msg}`);
  const points = fails * 3 + warns;
  console.log(`\n${label}: ${fails} FAIL, ${warns} WARN  →  slop points ${points} (0 = clean; lower is better)`);
  return fails;
}

function selftest() {
  const sloppy = check({
    html: `<html><head></head><body><!-- Hero Section --><section><span class="pill">New</span><span class="eyebrow">FEATURES</span><h2>Elevate your HVAC — seamlessly</h2></section>
      <section class="reveal"><span class="eyebrow">WHY</span><h2>x</h2></section><section class="reveal"><p class="eyebrow">HOW</p><h2>y</h2></section><section class="reveal"></section><section class="reveal"></section></body></html>`,
    css: `:root{--accent:#7c3aed}body{font-family:Inter,sans-serif}.a{background:linear-gradient(#7c3aed,#3b82f6)}.b{box-shadow:0 0 24px #7c3aed}`,
  });
  const ids = new Set(sloppy.map(r => r.id));
  for (const id of ['fonts', 'eyebrows', 'purple', 'glow', 'fade-all', 'reduced-motion', 'copy', 'em-dash', 'hero-cta', 'free-sample', 'meta', 'fingerprint', 'new-pill'])
    assert(ids.has(id), `sloppy fixture should trip ${id}`);
  const clean = check({
    html: `<html><head><title>Limestone Heating</title><meta name="description" content="x"><meta property="og:image" content="og.jpg"><link rel="icon" href="f.svg"></head>
      <body><section><h1>Furnace repair in Kingston, today</h1><a class="btn" href="tel:6135550147">Call now</a><button data-motion-toggle>Motion</button></section>
      <section><div data-tool><input type="range"></div></section></body></html>`,
    css: `:root{--accent:#c2410c}h1{font-family:"Archivo",sans-serif}.btn{background:var(--accent)}@media (prefers-reduced-motion:reduce){*{animation:none}}`,
  });
  assert.equal(clean.filter(r => r.level === 'FAIL').length, 0, `clean fixture failed: ${JSON.stringify(clean)}`);
  console.log('selftest OK');
}

const arg = process.argv[2];
if (arg === '--selftest') selftest();
else if (!arg || !existsSync(join(arg, 'index.html'))) { console.error('usage: node scripts/slop-check.mjs <site-dir-with-index.html> | --selftest'); process.exit(2); }
else process.exit(report(check(readSite(arg)), arg) ? 1 : 0);
