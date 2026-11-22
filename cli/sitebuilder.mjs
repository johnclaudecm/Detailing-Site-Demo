#!/usr/bin/env node
// sitebuilder CLI — P1 skeleton. Commands are stubs until their phase lands:
//   new       (P5)  create lead folder from niche template + exclusivity check
//   populate  (P6)  AI fills business.yaml + homepage copy
//   media     (P4)  stock fallback → fills media fields (social fetch next)
//   deploy    (P5)  build + Vercel deployment per lead
//   list      (P5)  show all live sites + claimed niche/city/area
//   import    (P8)  TeamLeadHub CSV/Excel import (deferred)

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

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const COMMANDS = ['new', 'populate', 'media', 'deploy', 'list', 'import'];

function registry() {
  const p = resolve(root, 'leads/registry.yaml');
  if (!existsSync(p)) return { claims: [] };
  // yaml dep lands with npm install; parse lazily so skeleton works regardless
  return { claims: [], raw: readFileSync(p, 'utf8') };
}

const [, , cmd, ...args] = process.argv;

if (!cmd || !COMMANDS.includes(cmd)) {
  console.log('usage: sitebuilder <command> [args]');
  console.log('commands:', COMMANDS.join(', '));
  process.exit(cmd ? 1 : 0);
}

// Exclusivity check lives in `new` (P5): one client per niche per area.
if (cmd === 'new') {
  const [leadId] = args;
  if (!leadId) {
    console.error('usage: sitebuilder new <lead-id> --niche <niche> --city <city>');
    process.exit(1);
  }
  console.log(`[P5 stub] would create leads/${leadId} and check registry`);
  console.log('registry claims:', registry().claims.length);
} else if (cmd === 'list') {
  const r = registry();
  console.log('[P5 stub] live sites + registry claims');
  if (r.raw) console.log(r.raw);
} else if (cmd === 'media') {
  // P4: stock fallback — copy the niche's stock library into the lead's
  // media folder and fill business.yaml media fields. Social fetch
  // (heroVideo) lands later; until then heroVideo stays ''.
  const [leadId] = args;
  const nicheFlag = args.indexOf('--niche');
  const niche = nicheFlag >= 0 ? args[nicheFlag + 1] : null;
  if (!leadId || !niche) {
    console.error('usage: sitebuilder media <lead-id> --niche <niche>');
    process.exit(1);
  }
  const stockDir = resolve(root, 'public/media', niche);
  const outDir = resolve(root, 'public/media', leadId);
  const yamlPath = resolve(root, 'leads', leadId, 'business.yaml');
  if (!existsSync(stockDir)) {
    console.error(`no stock library found at public/media/${niche}`);
    process.exit(1);
  }
  if (!existsSync(yamlPath)) {
    console.error(`leads/${leadId}/business.yaml not found — run \`sitebuilder new\` first`);
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  const files = readdirSync(stockDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const f of files) copyFileSync(join(stockDir, f), join(outDir, f));
  let yaml = readFileSync(yamlPath, 'utf8');
  const before = yaml;
  yaml = yaml.replace(/^heroPoster:.*$/m, `heroPoster: '/media/${leadId}/hero.jpg'`);
  if (yaml !== before) writeFileSync(yamlPath, yaml);
  console.log(`copied ${files.length} stock photos → public/media/${leadId}/`);
  console.log(`heroPoster set in leads/${leadId}/business.yaml`);
  console.log('heroVideo: social fetch not implemented yet — left as-is');
} else {
  console.log(`[stub] '${cmd}' lands in its planned phase — see AGENTS.md / HANDOFF.md`);
}
