#!/usr/bin/env node
// sitebuilder CLI.
//   new       (P5) create lead folder from niche template + exclusivity check
//   list      (P5) show all leads + claimed niche/city/area
//   deploy    (P5) point src/ at the lead → build → one Vercel project per lead
//   demo      (P5) point src/ back at the template demo (no lead active)
//   media     (P4) stock fallback → fills media fields (social fetch next)
//   populate  (P6) AI fills business.yaml + the lead's site-config copy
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

const COMMANDS = ['new', 'list', 'deploy', 'demo', 'media', 'populate', 'import'];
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
  const { niche, city } = f;
  const area = f.area || city;
  if (!leadId || !niche || !city) {
    fail('usage: sitebuilder new <lead-id> --niche <niche> --city <city> [--area <area>]');
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(leadId)) {
    fail('lead-id must be kebab-case: a-z, 0-9, dashes');
  }
  const tplSite = resolve(root, 'templates', niche, 'site-config.ts');
  if (!existsSync(tplSite)) {
    fail(`no template at templates/${niche}/ — available: ${availableNiches().join(', ')}`);
  }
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
    .replace(/^niche:.*$/m, `niche: ${niche}`)
    .replace(/^city:.*$/m, `city: ${city}`)
    .replace(/^area:.*$/m, `area: ${area}`);
  writeFileSync(join(leadDir, 'business.yaml'), business);

  // Lead site-config: copy of the niche template's. The template file stays
  // the demo + SHAPE source of truth; P6 rewrites the lead copy's values.
  const header =
    `// Lead ${leadId} — copied from templates/${niche}/site-config.ts by \`sitebuilder new\`.\n` +
    '// P6 (populate) rewrites the VALUES; keep the SHAPE identical to the template.\n';
  writeFileSync(join(leadDir, 'site-config.ts'), header + readText(tplSite));

  claims.push({
    niche: norm(niche),
    city: norm(city),
    area: norm(area),
    lead: leadId,
    deployed: false,
  });
  writeClaims(claims);

  console.log(`created leads/${leadId}/ (business.yaml + site-config.ts from ${niche})`);
  console.log(`registry: claimed ${niche} / ${area} for '${leadId}'`);
  console.log('next:');
  console.log(`  1. sitebuilder media ${leadId} --niche ${niche}   # stock photos`);
  console.log('  2. populate (P6) fills business.yaml + site-config values');
  console.log(`  3. sitebuilder deploy ${leadId} --no-vercel        # build only`);
}

// ---------- list --------------------------------------------------------

function cmdList() {
  const claims = readClaims();
  if (!claims.length) {
    console.log('no leads yet.');
    console.log('usage: sitebuilder new <lead-id> --niche <niche> --city <city>');
    return;
  }
  const header = ['LEAD', 'NICHE', 'AREA', 'CITY', 'NAME', 'DEPLOYED', 'DIR'];
  const rows = claims.map((c) => {
    const dir = existsSync(resolve(root, 'leads', c.lead));
    const biz = readYaml(resolve(root, 'leads', c.lead, 'business.yaml'));
    return [
      String(c.lead ?? ''),
      String(c.niche ?? ''),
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

// Keep the 5 switch spots (templates/README.md) on the target niche.
function switchNiche(niche, accent) {
  const c = '// Active template';
  const shims = [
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
  const niche = biz.niche;
  if (!niche) fail(`leads/${leadId}/business.yaml has no 'niche' field`);
  const cfg = templateConfig(niche);
  if (!cfg) fail(`templates/${niche}/template.config.yaml not found`);
  if (!cfg.accent) fail(`templates/${niche}/template.config.yaml has no accent`);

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
      city: norm(biz.city),
      area: norm(area),
      lead: leadId,
      deployed: false,
    });
    writeClaims(claims);
    console.log(`registry: added missing claim for ${leadId}`);
  }

  console.log(`[1/4] src/ → ${niche} (accent ${cfg.accent})`);
  switchNiche(niche, cfg.accent);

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

function cmdDemo() {
  const m = readText(resolve(root, 'src/app/page.tsx')).match(/@template\/([\w-]+)\//);
  const niche = m?.[1];
  if (!niche) fail('could not detect the active niche from src/app/page.tsx');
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

// ---------- media (P4) --------------------------------------------------

function cmdMedia(argv) {
  const f = flags(argv);
  const [leadId] = f._;
  const niche = f.niche;
  if (!leadId || !niche) {
    fail('usage: sitebuilder media <lead-id> --niche <niche>');
  }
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
  if (yaml !== beforeYaml) writeFileSync(yamlPath, yaml);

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
  console.log(`heroPoster set in leads/${leadId}/business.yaml`);
  console.log('heroVideo: social fetch not implemented yet — left as-is');
}

// ---------- dispatch ----------------------------------------------------

const [, , cmd, ...argv] = process.argv;

if (!cmd || !COMMANDS.includes(cmd)) {
  console.log('usage: sitebuilder <command> [args]');
  console.log('commands:', COMMANDS.join(', '));
  console.log('  new <lead-id> --niche <n> --city <c> [--area <a>]   create lead + claim');
  console.log('  list                                                show leads + claims');
  console.log('  deploy <lead-id> [--no-vercel] [--no-build]         build + Vercel');
  console.log('  demo                                                back to template demo');
  process.exit(cmd ? 1 : 0);
}

if (cmd === 'new') {
  cmdNew(argv);
} else if (cmd === 'list') {
  cmdList();
} else if (cmd === 'deploy') {
  cmdDeploy(argv);
} else if (cmd === 'demo') {
  cmdDemo();
} else if (cmd === 'media') {
  cmdMedia(argv);
} else {
  console.log(`[stub] '${cmd}' lands in its planned phase — see AGENTS.md / HANDOFF.md`);
}
