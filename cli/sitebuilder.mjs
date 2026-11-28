#!/usr/bin/env node
// sitebuilder CLI.
//   new       (P5) create lead folder from niche template + exclusivity check
//   list      (P5) show all leads + claimed niche/city/area
//   deploy    (P5) point src/ at the lead → build → one Vercel project per lead
//   demo      (P5) point src/ back at a template demo: `demo <template>` (no lead active)
//   templates      list template names (folder = name; config `niche` = exclusivity)
//   media     (P4) stock fallback → fills media fields (social fetch next)
//   populate  (P6) sync business.yaml (filled by Claude) → lead site-config VALUES
//   import    (P8) TeamLeadHub CSV/Excel import (deferred)

import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  copyFileSync,
} from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { parse as parseYaml, parseDocument } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const COMMANDS = ['new', 'list', 'deploy', 'demo', 'templates', 'media', 'populate', 'import'];
const WIN = process.platform === 'win32';

// ---------- helpers -----------------------------------------------------

function fail(msg) {
  console.error(`error: ${msg}`);
  process.exit(1);
}

function flags(argv) {
  const f = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        f[key] = next;
        i++;
      } else {
        f[key] = true;
      }
    } else {
      f._.push(a);
    }
  }
  return f;
}

const norm = (s) => String(s ?? '').trim().toLowerCase();
const readText = (p) => readFileSync(p, 'utf8');

function readYaml(p) {
  if (!existsSync(p)) return null;
  try {
    return parseYaml(readText(p)) ?? null;
  } catch (e) {
    fail(`could not parse ${p}: ${e.message}`);
  }
}

// ---------- registry (exclusivity: one client per niche per area) ------

const registryPath = resolve(root, 'leads/registry.yaml');

function readClaims() {
  const doc = readYaml(registryPath);
  return Array.isArray(doc?.claims) ? doc.claims : [];
}

function writeClaims(claims) {
  // parseDocument keeps the file's header comments; setIn rewrites the list.
  const raw = existsSync(registryPath) ? readText(registryPath) : 'claims: []\n';
  const doc = parseDocument(raw);
  doc.setIn(['claims'], claims.map((c) => ({ ...c })));
  writeFileSync(registryPath, doc.toString());
}

function templateConfig(niche) {
  return readYaml(resolve(root, 'templates', niche, 'template.config.yaml'));
}

// spawnSync + shell:true + args array = DEP0190 warning on Windows; join the
// command ourselves instead. Args we pass are fixed strings or regex-validated.
// Template FOLDER = template name (e.g. auto-detailing-noir); its config's
// `niche` (e.g. auto-detailing) drives exclusivity. Old templates without a
// `niche:` field use their folder name.
function nicheOf(template) {
  return templateConfig(template)?.niche || template;
}

// business.yaml / registry claims predating templates only carry `niche`.
const templateOfBiz = (biz) => biz?.template || biz?.niche;

function run(cmd, args) {
  const opts = { cwd: root, stdio: 'inherit' };
  if (WIN) {
    const line = [cmd, ...args].map((a) => (/[\s"]/.test(a) ? `"${a}"` : a)).join(' ');
    return spawnSync(line, { ...opts, shell: true });
  }
  return spawnSync(cmd, args, opts);
}

function availableNiches() {
  const t = resolve(root, 'templates');
  return readdirSync(t).filter((d) => existsSync(join(t, d, 'site-config.ts')));
}

// ---------- new ---------------------------------------------------------

function cmdNew(argv) {
  const f = flags(argv);
  const [leadId] = f._;
  const template = f.template || f.niche;
  const { city } = f;
  const area = f.area || city;
  if (!leadId || !template || !city) {
    fail('usage: sitebuilder new <lead-id> --template <name> --city <city> [--area <area>]');
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(leadId)) {
    fail('lead-id must be kebab-case: a-z, 0-9, dashes');
  }
  const tplSite = resolve(root, 'templates', template, 'site-config.ts');
  if (!existsSync(tplSite)) {
    fail(`no template at templates/${template}/ — available: ${availableNiches().join(', ')}`);
  }
  const niche = nicheOf(template);
  const leadDir = resolve(root, 'leads', leadId);
  if (existsSync(leadDir)) fail(`leads/${leadId}/ already exists`);

  // Exclusivity check — one client per niche per area (area defaults to city).
  const claims = readClaims();
  const clash = claims.find(
    (c) => norm(c.niche) === norm(niche) && norm(c.area) === norm(area),
  );
  if (clash) {
    fail(
      `EXCLUSIVITY — ${niche} in ${area} is already claimed by '${clash.lead}'. ` +
        'One client per niche per area.',
    );
  }

  mkdirSync(leadDir, { recursive: true });

  // business.yaml from the template, claim fields filled in (P6 fills the rest)
  const businessSrc = resolve(root, 'leads/_template/business.yaml');
  if (!existsSync(businessSrc)) fail('leads/_template/business.yaml is missing');
  let business = readText(businessSrc);
  business = business
    .replace(/^template:.*$/m, `template: ${template}`)
    .replace(/^niche:.*$/m, `niche: ${niche}`)
    .replace(/^city:.*$/m, `city: ${city}`)
    .replace(/^area:.*$/m, `area: ${area}`);
  writeFileSync(join(leadDir, 'business.yaml'), business);

  // Lead site-config: copy of the niche template's. The template file stays
  // the demo + SHAPE source of truth; P6 rewrites the lead copy's values.
  const header =
    `// Lead ${leadId} — copied from templates/${template}/site-config.ts by \`sitebuilder new\`.\n` +
    '// P6 (populate) rewrites the VALUES; keep the SHAPE identical to the template.\n';
  writeFileSync(join(leadDir, 'site-config.ts'), header + readText(tplSite));

  claims.push({
    niche: norm(niche),
    template,
    city: norm(city),
    area: norm(area),
    lead: leadId,
    deployed: false,
  });
  writeClaims(claims);

  console.log(`created leads/${leadId}/ (business.yaml + site-config.ts from template ${template})`);
  console.log(`registry: claimed ${niche} / ${area} for '${leadId}'`);
  console.log('next:');
  console.log(`  1. fill leads/${leadId}/business.yaml (facts + copy — Claude does this from your list)`);
  console.log(`  2. sitebuilder populate ${leadId}    # sync business.yaml → site-config values`);
  console.log(`  3. sitebuilder media ${leadId}   # stock photos from public/media/${template}/`);
  console.log(`  4. sitebuilder deploy ${leadId} --no-vercel        # build gate`);
}

// ---------- list --------------------------------------------------------

function cmdList() {
  const claims = readClaims();
  if (!claims.length) {
    console.log('no leads yet.');
    console.log('usage: sitebuilder new <lead-id> --template <name> --city <city>');
    return;
  }
  const header = ['LEAD', 'NICHE', 'TEMPLATE', 'AREA', 'CITY', 'NAME', 'DEPLOYED', 'DIR'];
  const rows = claims.map((c) => {
    const dir = existsSync(resolve(root, 'leads', c.lead));
    const biz = readYaml(resolve(root, 'leads', c.lead, 'business.yaml'));
    return [
      String(c.lead ?? ''),
      String(c.niche ?? ''),
      String(c.template ?? c.niche ?? ''),
      String(c.area ?? ''),
      String(c.city ?? ''),
      String(biz?.name || ''),
      c.deployed ? 'yes' : 'no',
      dir ? 'ok' : 'MISSING',
    ];
  });
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  const line = (r) => r.map((v, i) => v.padEnd(widths[i])).join('  ');
  console.log(line(header));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const r of rows) console.log(line(r));
  console.log('');
  console.log(`${claims.length} claim(s) · ${claims.filter((c) => c.deployed).length} deployed`);
}

// ---------- deploy ------------------------------------------------------

// Keep the 6 switch spots (templates/README.md) on the target TEMPLATE.
function switchNiche(niche, accent) {
  const c = '// Active template';
  const shims = [
    ['src/app/layout.tsx', `// Active template layout — see templates/README.md to switch templates.
import './globals.css';
export { default, metadata, viewport } from '@template/${niche}/layout';
`],
    ['src/app/page.tsx', `${c} homepage — see templates/README.md to switch niches.\nexport { default } from '@template/${niche}/page';\n`],
    ['src/app/services/page.tsx', `${c} stock page — see templates/README.md to switch niches.\nexport { default, metadata } from '@template/${niche}/pages/services';\n`],
    ['src/app/gallery/page.tsx', `${c} stock page — see templates/README.md to switch niches.\nexport { default, metadata } from '@template/${niche}/pages/gallery';\n`],
    ['src/app/about/page.tsx', `${c} stock page — see templates/README.md to switch niches.\nexport { default, metadata } from '@template/${niche}/pages/about';\n`],
    ['src/app/contact/page.tsx', `${c} stock page — see templates/README.md to switch niches.\nexport { default, metadata } from '@template/${niche}/pages/contact';\n`],
  ];
  let changed = false;
  for (const [rel, content] of shims) {
    const p = resolve(root, rel);
    if (!existsSync(p)) fail(`${rel} missing — unexpected src/ layout`);
    if (readText(p) === content) continue;
    writeFileSync(p, content);
    console.log(`  switched ${rel} → ${niche}`);
    changed = true;
  }
  const cssPath = resolve(root, 'src/app/globals.css');
  const css = readText(cssPath);
  const nextCss = css.replace(/--accent:\s*[^;]+;/, `--accent: ${accent};`);
  if (nextCss !== css) {
    writeFileSync(cssPath, nextCss);
    console.log(`  --accent → ${accent}`);
    changed = true;
  }
  if (!changed) console.log(`  active niche already ${niche} — shims untouched`);
}

function vercelBin() {
  return ['vercel.cmd', 'vercel']
    .map((n) => resolve(root, 'node_modules/.bin', n))
    .find((p) => existsSync(p));
}

function cmdDeploy(argv) {
  const f = flags(argv);
  const [leadId] = f._;
  if (!leadId) fail('usage: sitebuilder deploy <lead-id> [--no-vercel] [--no-build]');

  const leadDir = resolve(root, 'leads', leadId);
  const leadSite = join(leadDir, 'site-config.ts');
  if (!existsSync(leadSite)) {
    fail(
      `leads/${leadId}/site-config.ts not found — ` +
        `run \`sitebuilder new ${leadId} --niche <niche> --city <city>\` first`,
    );
  }

  const biz = readYaml(join(leadDir, 'business.yaml')) || {};
  const template = templateOfBiz(biz);
  if (!template) fail(`leads/${leadId}/business.yaml has no 'template' (or 'niche') field`);
  const cfg = templateConfig(template);
  if (!cfg) fail(`templates/${template}/template.config.yaml not found`);
  if (!cfg.accent) fail(`templates/${template}/template.config.yaml has no accent`);
  const niche = cfg.niche || template;

  // Registry: make sure this lead's claim exists (be forgiving if edited out).
  let claims = readClaims();
  const mine = claims.find((c) => norm(c.lead) === norm(leadId));
  if (!mine) {
    const area = biz.area || biz.city;
    const clash = claims.find(
      (c) => norm(c.niche) === norm(niche) && norm(c.area) === norm(area),
    );
    if (clash) {
      fail(`EXCLUSIVITY — ${niche} in ${area} is already claimed by '${clash.lead}'`);
    }
    claims.push({
      niche: norm(niche),
      template,
      city: norm(biz.city),
      area: norm(area),
      lead: leadId,
      deployed: false,
    });
    writeClaims(claims);
    console.log(`registry: added missing claim for ${leadId}`);
  }

  console.log(`[1/4] src/ → ${template} (accent ${cfg.accent})`);
  switchNiche(template, cfg.accent);

  console.log(`[2/4] src/site-config.ts → @lead/${leadId}/site-config`);
  writeFileSync(
    resolve(root, 'src/site-config.ts'),
    `// GENERATED by \`sitebuilder deploy ${leadId}\` — do not edit by hand.\n` +
      '// Run `sitebuilder demo` to point back at the template demo.\n' +
      `export { site } from '@lead/${leadId}/site-config';\n` +
      `export type { SiteConfig } from '@lead/${leadId}/site-config';\n`,
  );
  if (!biz.name) {
    console.log(
      `  note: business.yaml has no name yet — the lead's site-config still holds ` +
        `template demo copy (run populate/P6 before a real launch)`,
    );
  }

  if (!f['no-build']) {
    console.log('[3/4] npm run build');
    const r = run('npm', ['run', 'build']);
    if (r.status !== 0) fail('build failed — fix it, then re-run deploy');
  } else {
    console.log('[3/4] build skipped (--no-build)');
  }

  if (f['no-vercel']) {
    console.log('[4/4] Vercel skipped (--no-vercel) — claim stays deployed: false');
    return;
  }

  console.log('[4/4] Vercel — one project per lead');
  const bin = vercelBin();
  if (!bin) {
    fail(
      'Vercel CLI not installed — run `npm i -D vercel`, then `npx vercel login` ' +
        '(the login is YOUR step; Claude must not authenticate for you), then re-run deploy',
    );
  }
  const link = run(bin, ['link', '--yes', '--project', leadId]);
  if (link.status !== 0) {
    fail('vercel link failed — if it wants auth, run `npx vercel login` yourself, then re-run');
  }
  const up = run(bin, ['deploy', '--prod', '--yes']);
  if (up.status !== 0) fail('vercel deploy failed — see output above');

  claims = readClaims();
  const c = claims.find((x) => norm(x.lead) === norm(leadId));
  if (c) {
    c.deployed = true;
    writeClaims(claims);
  }
  console.log(`deployed ${leadId} ✓ — registry set to deployed: true`);
}

// ---------- demo --------------------------------------------------------

function cmdDemo(argv) {
  const [wanted] = flags(argv)._;
  if (wanted) {
    const cfg = templateConfig(wanted);
    if (!cfg) fail(`no template '${wanted}' — available: ${availableNiches().join(', ')}`);
    switchNiche(wanted, cfg.accent);
  }
  const m = readText(resolve(root, 'src/app/page.tsx')).match(/@template\/([\w-]+)\//);
  const niche = m?.[1];
  if (!niche) fail('could not detect the active template from src/app/page.tsx');
  writeFileSync(
    resolve(root, 'src/site-config.ts'),
    `// ACTIVE TEMPLATE DEMO — ${niche}.\n` +
      '// Generated by `sitebuilder demo`; `sitebuilder deploy <lead-id>` re-points\n' +
      '// this file at a lead config instead. See templates/README.md.\n' +
      `export { site } from '@template/${niche}/site-config';\n` +
      `export type { SiteConfig } from '@template/${niche}/site-config';\n`,
  );
  console.log(`src/site-config.ts → @template/${niche}/site-config (demo, no lead active)`);
}

// ---------- templates ----------------------------------------------------

function cmdTemplates() {
  const active = readText(resolve(root, 'src/app/page.tsx')).match(/@template\/([\w-]+)\//)?.[1];
  for (const t of availableNiches()) {
    const cfg = templateConfig(t) || {};
    const demo = readText(resolve(root, 'templates', t, 'site-config.ts')).match(/^\s*name:\s*'([^']*)'/m)?.[1] ?? '';
    console.log(`${t === active ? '*' : ' '} ${t.padEnd(22)} niche: ${String(cfg.niche || t).padEnd(16)} demo: ${demo}`);
    if (cfg.name) console.log(`    ${cfg.name}`);
  }
  console.log('');
  console.log('* = active in src/. Switch: sitebuilder demo <template>');
}

// ---------- media (P4) --------------------------------------------------

function cmdMedia(argv) {
  const f = flags(argv);
  const [leadId] = f._;
  if (!leadId) fail('usage: sitebuilder media <lead-id> [--template <name>]');
  const niche =
    f.template || f.niche || templateOfBiz(readYaml(resolve(root, 'leads', leadId, 'business.yaml')));
  if (!niche) fail(`leads/${leadId}/business.yaml has no 'template' — pass --template <name>`);
  const stockDir = resolve(root, 'public/media', niche);
  const outDir = resolve(root, 'public/media', leadId);
  const yamlPath = resolve(root, 'leads', leadId, 'business.yaml');
  if (!existsSync(stockDir)) {
    fail(`no stock library found at public/media/${niche}`);
  }
  if (!existsSync(yamlPath)) {
    fail(`leads/${leadId}/business.yaml not found — run \`sitebuilder new\` first`);
  }
  mkdirSync(outDir, { recursive: true });
  const files = readdirSync(stockDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const f of files) copyFileSync(join(stockDir, f), join(outDir, f));

  let yaml = readText(yamlPath);
  const beforeYaml = yaml;
  yaml = yaml.replace(/^heroPoster:.*$/m, `heroPoster: '/media/${leadId}/hero.jpg'`);
  const posterSet = yaml !== beforeYaml;
  if (posterSet) writeFileSync(yamlPath, yaml);

  // Point the lead's site-config copy at the copied photos too — that's the
  // file the build actually reads (deploy writes src/site-config.ts → it).
  const leadSite = resolve(root, 'leads', leadId, 'site-config.ts');
  if (existsSync(leadSite)) {
    let site = readText(leadSite);
    const next = site.split(`/media/${niche}/`).join(`/media/${leadId}/`);
    if (next !== site) {
      writeFileSync(leadSite, next);
      console.log(`media paths updated in leads/${leadId}/site-config.ts`);
    }
  }

  console.log(`copied ${files.length} stock photos → public/media/${leadId}/`);
  if (posterSet) console.log(`heroPoster set in leads/${leadId}/business.yaml`);
  else if (!/^heroPoster:.*$/m.test(beforeYaml)) {
    console.log(`warn: leads/${leadId}/business.yaml has no top-level 'heroPoster:' line — ` +
      'media paths were still written into site-config.ts');
  } else {
    console.log(`heroPoster already current in leads/${leadId}/business.yaml`);
  }
  console.log('heroVideo: social fetch not implemented yet — left as-is');
}

// ---------- populate (P6) ----------------------------------------------
// Sync leads/<id>/business.yaml → the VALUES in the lead's site-config.ts.
// business.yaml is filled by Claude from John's business lists (no external
// AI API). The niche template stays the SHAPE source of truth: keys missing
// from the lead are copied over, and only value spans are rewritten — so
// comments and the media block (owned by `media`) survive byte-for-byte.
//
// mode: 'required' — refuse to run until it's filled (real business data)
//       'always'   — write it even when blank (clears demo values; warns)
//       'ifset'    — niche-level default; keep the template's when blank

const POPULATE_MAP = [
  ['name', 'name', 'required'],
  ['phone', 'phone', 'required'],
  ['address', 'address', 'required'],
  ['area', 'area', 'required'],
  ['city', 'city', 'required'],
  ['hours', 'hoursShort', 'required'],
  ['hoursDetailed', 'hours', 'required'],
  ['established', 'established', 'required'],
  ['neighbourhoods', 'neighbourhoods', 'required'],
  ['copy.tagline', 'tagline', 'required'],
  ['copy.description', 'description', 'required'],
  ['copy.eyebrow', 'eyebrow', 'required'],
  ['copy.headline', 'headline', 'required'],
  ['rating', 'rating', 'always'],
  ['reviewCount', 'reviewCount', 'always'],
  ['email', 'email', 'always'],
  ['license', 'licence', 'always'],
  ['social', 'social', 'always'],
  // Proof — 'always': blank in business.yaml clears the template's DEMO
  // reviews/awards/brands, so a real lead never ships fake proof.
  ['reviews', 'reviews', 'always'],
  ['awards', 'awards', 'always'],
  ['brands', 'brands', 'always'],
  ['owner', 'owner', 'always'],
  ['copy.logo', 'logo', 'ifset'],
  ['copy.serviceLabel', 'serviceLabel', 'ifset'],
];

const blank = (v) =>
  v === undefined ||
  v === null ||
  (typeof v === 'string' && !v.trim()) ||
  (Array.isArray(v) && v.length === 0) ||
  (typeof v === 'object' && Object.values(v).every(blank)) ||
  v === 0;

const getPath = (obj, path) =>
  path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

// Numbers arrive as strings in pasted business lists ('1,234', '4.7').
function num(v, path) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string') {
    const n = Number(v.replace(/,/g, '').trim());
    if (Number.isFinite(n)) return n;
  }
  fail(`${path} must be a number — got ${JSON.stringify(v)}`);
}

const clip = (s, n = 56) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

// JS/TS value → literal. Arrays put each element on its own line; objects
// used as array elements render inline (matches the template's `hours`), the
// rest are multi-line (matches `social`).
function tsLiteral(v, indent, inline = false) {
  if (typeof v === 'string') {
    return `'${v
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r?\n/g, '\\n')}'`;
  }
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    const pad = ' '.repeat(indent + 2);
    return `[\n${v.map((x) => pad + tsLiteral(x, indent + 2, true)).join(',\n')},\n${' '.repeat(indent)}]`;
  }
  if (v && typeof v === 'object') {
    const es = Object.entries(v);
    if (!es.length) return '{}';
    if (inline) {
      return `{ ${es.map(([k, x]) => `${k}: ${tsLiteral(x, indent, false)}`).join(', ')} }`;
    }
    const pad = ' '.repeat(indent + 2);
    return `{\n${es.map(([k, x]) => `${pad}${k}: ${tsLiteral(x, indent + 2, false)}`).join(',\n')},\n${' '.repeat(indent)}}`;
  }
  return 'null';
}

// { start, end } of the VALUE of top-level `key` in a site-config literal:
// from the first non-space after `  key:` to the depth-0 comma (or the
// object's closing brace). Strings and // comments are skipped so commas
// inside them never end the span.
function findValueSpan(src, key) {
  const m = new RegExp(`^  ${key}:`, 'm').exec(src);
  if (!m) return null;
  let i = m.index + m[0].length;
  while (i < src.length && /\s/.test(src[i])) i++;
  const start = i;
  let depth = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') {
      i++;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src[i] === c) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (c === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    if (c === '{' || c === '[') {
      depth++;
      i++;
      continue;
    }
    if (c === '}' || c === ']') {
      if (depth === 0) break;
      depth--;
      i++;
      continue;
    }
    if (c === ',' && depth === 0) break;
    i++;
  }
  return { start, end: i };
}

// Full `  key: value,` entry text (used to heal shape drift from the template).
function extractEntry(src, key) {
  const m = new RegExp(`^  ${key}:`, 'm').exec(src);
  if (!m) return null;
  const span = findValueSpan(src, key);
  if (!span) return null;
  return src.slice(m.index, src[span.end] === ',' ? span.end + 1 : span.end);
}

// Top-level keys of the site object (indent exactly 2 — nested keys are 4+).
const siteKeys = (src) => [...src.matchAll(/^  (\w+):/gm)].map((m) => m[1]);

function cmdPopulate(argv) {
  const f = flags(argv);
  const [leadId] = f._;
  if (!leadId) fail('usage: sitebuilder populate <lead-id>');
  const leadDir = resolve(root, 'leads', leadId);
  const yamlPath = join(leadDir, 'business.yaml');
  const sitePath = join(leadDir, 'site-config.ts');
  if (!existsSync(yamlPath)) {
    fail(`leads/${leadId}/business.yaml not found — run \`sitebuilder new\` first`);
  }
  if (!existsSync(sitePath)) {
    fail(`leads/${leadId}/site-config.ts not found — run \`sitebuilder new\` first`);
  }
  const biz = readYaml(yamlPath);
  if (!biz) fail(`could not parse ${yamlPath}`);

  // Shape check against leads/_template/business.yaml — a typo'd key
  // ('hours_short') would silently read as empty, so flag it loudly.
  const tplYamlPath = resolve(root, 'leads/_template/business.yaml');
  if (existsSync(tplYamlPath)) {
    const want = [...readText(tplYamlPath).matchAll(/^(\w+):/gm)].map((m) => m[1]);
    const have = Object.keys(biz);
    for (const k of have.filter((k) => !want.includes(k))) {
      console.log(`warn: business.yaml has '${k}' — not in leads/_template/business.yaml (typo? populate ignores it)`);
    }
    for (const k of want.filter((k) => !have.includes(k))) {
      const mapped = POPULATE_MAP.some(([y]) => y === k);
      console.log(
        mapped
          ? `warn: business.yaml is missing '${k}' — populate treats it as empty`
          : `note: business.yaml is missing '${k}' (informational only — not synced into site-config)`,
      );
    }
  }
  const niche = templateOfBiz(biz); // template folder (name kept for messages)
  if (!niche) fail(`leads/${leadId}/business.yaml has no 'template' (or 'niche') field`);
  const tplPath = resolve(root, 'templates', niche, 'site-config.ts');
  if (!existsSync(tplPath)) fail(`templates/${niche}/site-config.ts not found`);
  let tplSrc = readText(tplPath);

  // 1. Coerce numbers (pasted lists bring '4.7' and '1,234').
  if (blank(biz.rating)) biz.rating = 0;
  else biz.rating = num(biz.rating, 'rating');
  if (blank(biz.reviewCount)) biz.reviewCount = 0;
  else biz.reviewCount = num(biz.reviewCount, 'reviewCount');
  if (!blank(biz.established)) biz.established = num(biz.established, 'established');
  if (!biz.email) biz.email = '';
  if (!biz.license) biz.license = '';
  if (!biz.social || typeof biz.social !== 'object') biz.social = {};
  for (const k of ['reviews', 'awards', 'brands']) if (!Array.isArray(biz[k])) biz[k] = [];
  const o = biz.owner && typeof biz.owner === 'object' ? biz.owner : {};
  biz.owner = Object.fromEntries(['name', 'role', 'photo', 'quote'].map((k) => [k, typeof o[k] === 'string' ? o[k] : '']));

  // 2. Required fields — refuse to publish a half-filled lead.
  const missing = [];
  for (const [y, , mode] of POPULATE_MAP) {
    if (mode === 'required' && blank(getPath(biz, y))) missing.push(y);
  }
  if (missing.length) {
    fail(
      `business.yaml is missing required field(s): ${missing.join(', ')}\n` +
        `  fill them in leads/${leadId}/business.yaml, then re-run populate`,
    );
  }

  // 3. Type-check structured fields before writing anything.
  if (!Array.isArray(biz.hoursDetailed)) fail('hoursDetailed must be a list of { days, time }');
  for (const h of biz.hoursDetailed) {
    if (!h || typeof h.days !== 'string' || typeof h.time !== 'string') {
      fail(`hoursDetailed entries must be { days, time } strings — got ${JSON.stringify(h)}`);
    }
  }
  for (const r of biz.reviews) {
    if (!r || ['name', 'car', 'text'].some((x) => typeof r[x] !== 'string')) {
      fail(`reviews entries must be { name, car, text } strings — got ${JSON.stringify(r)}`);
    }
  }
  for (const k of ['awards', 'brands']) {
    for (const x of biz[k]) if (typeof x !== 'string') fail(`${k} entries must be strings — got ${JSON.stringify(x)}`);
  }
  if (!Array.isArray(biz.neighbourhoods)) fail('neighbourhoods must be a list of strings');
  for (const n of biz.neighbourhoods) {
    if (typeof n !== 'string') fail(`neighbourhoods entries must be strings — got ${JSON.stringify(n)}`);
  }

  // 4. Shape heal: keys the template gained since `new` copied the file.
  let src = readText(sitePath);
  const tplKeys = siteKeys(tplSrc);
  const extra = siteKeys(src).filter((k) => !tplKeys.includes(k));
  for (const k of extra) {
    console.log(`warn: leads/${leadId}/site-config.ts has '${k}' but templates/${niche} does not — shape-parity rule: add it to the template or drop it here`);
  }
  const healed = tplKeys.filter((k) => !siteKeys(src).includes(k));
  for (const k of healed) {
    const entry = extractEntry(tplSrc, k);
    if (!entry) fail(`templates/${niche}/site-config.ts has an unreadable '${k}' entry`);
    src = src.replace(/\n\};/, `\n${entry}\n};`);
    console.log(`  healed: added '${k}' from the template${POPULATE_MAP.some(([y, kk]) => kk === k) ? ' (populate overwrites it below if business.yaml has it)' : ' (demo value — media owns it)'}`);
  }

  // 5. Rewrite value spans (descending, so earlier offsets stay valid).
  const writes = [];
  const warns = [];
  const notes = [];
  const reps = [];
  for (const [y, k, mode] of POPULATE_MAP) {
    let v = getPath(biz, y);
    if (mode === 'ifset' && blank(v)) {
      const span = findValueSpan(src, k);
      notes.push(`${y} not set — keeping template default ${span ? clip(src.slice(span.start, span.end)) : ''}`);
      continue;
    }
    if (y === 'social') {
      v = { facebook: v.facebook || '#', instagram: v.instagram || '#' };
      if (blank(getPath(biz, 'social'))) {
        warns.push('social not set — footer links point at # placeholders');
      }
    }
    if (mode === 'always' && blank(getPath(biz, y)) && y !== 'social') {
      if (y === 'rating' || y === 'reviewCount') {
        warns.push(`${y} is 0 — the site will show 0 until you fill business.yaml`);
      } else {
        warns.push(`${y} is blank — wrote it anyway (cleared the template's demo value)`);
      }
    }
    const span = findValueSpan(src, k);
    if (!span) fail(`leads/${leadId}/site-config.ts has no '${k}' key after healing — unexpected file layout`);
    const old = src.slice(span.start, span.end);
    // keep a trailing `as Type[]` cast (reviews/awards/brands stay typed when empty)
    const castAt = old.lastIndexOf('] as ');
    const lit = tsLiteral(v, 2) + (castAt >= 0 ? old.slice(castAt + 1) : '');
    if (old === lit) continue;
    reps.push({ k, y, span, lit, old: src.slice(span.start, span.end) });
  }
  reps.sort((a, b) => b.span.start - a.span.start);
  for (const r of reps) {
    src = src.slice(0, r.span.start) + r.lit + src.slice(r.span.end);
    writes.push(r);
  }

  // 6. Verify shape parity with the template, then write once.
  const outKeys = siteKeys(src).sort().join(',');
  if (outKeys !== [...tplKeys].sort().join(',')) {
    fail(
      `shape check failed after rewrite — keys differ from templates/${niche}/site-config.ts\n` +
        `  lead:     ${outKeys}\n  template: ${[...tplKeys].sort().join(',')}\n` +
        '  nothing was written',
    );
  }
  if (writes.length || healed.length) writeFileSync(sitePath, src);

  console.log(`populate ${leadId} — ${writes.length} value(s) synced to leads/${leadId}/site-config.ts`);
  for (const r of writes.slice().reverse()) {
    console.log(`  ${r.k}: ${clip(r.old)} → ${clip(r.lit)}`);
  }
  if (!writes.length && !healed.length) console.log('  already in sync with business.yaml');
  for (const n of notes) console.log(`note: ${n}`);
  for (const w of warns) console.log(`warn: ${w}`);
  if (!existsSync(resolve(root, 'public/media', leadId))) {
    console.log(`next: sitebuilder media ${leadId}   # stock photos`);
  }
  console.log(`then: sitebuilder deploy ${leadId} --no-vercel       # build gate`);
}

// ---------- dispatch ----------------------------------------------------

const [, , cmd, ...argv] = process.argv;

if (!cmd || !COMMANDS.includes(cmd)) {
  console.log('usage: sitebuilder <command> [args]');
  console.log('commands:', COMMANDS.join(', '));
  console.log('  new <lead-id> --template <t> --city <c> [--area <a>] create lead + claim (one per niche/area)');
  console.log('  templates                                           list template names + niche');
  console.log('  list                                                show leads + claims');
  console.log('  deploy <lead-id> [--no-vercel] [--no-build]         build + Vercel');
  console.log('  demo [template]                                     switch src/ to a template demo');
  console.log('  populate <lead-id>                                  business.yaml → site-config values');
  process.exit(cmd ? 1 : 0);
}

if (cmd === 'new') {
  cmdNew(argv);
} else if (cmd === 'list') {
  cmdList();
} else if (cmd === 'deploy') {
  cmdDeploy(argv);
} else if (cmd === 'demo') {
  cmdDemo(argv);
} else if (cmd === 'templates') {
  cmdTemplates();
} else if (cmd === 'media') {
  cmdMedia(argv);
} else if (cmd === 'populate') {
  cmdPopulate(argv);
} else {
  console.log(`[stub] '${cmd}' lands in its planned phase — see AGENTS.md / HANDOFF.md`);
}
