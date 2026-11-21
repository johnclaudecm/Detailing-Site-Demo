#!/usr/bin/env node
// sitebuilder CLI — P1 skeleton. Commands are stubs until their phase lands:
//   new       (P5)  create lead folder from niche template + exclusivity check
//   populate  (P6)  AI fills business.yaml + homepage copy
//   media     (P4)  fetch social video/photos, else stock fallback
//   deploy    (P5)  build + Vercel deployment per lead
//   list      (P5)  show all live sites + claimed niche/city/area
//   import    (P8)  TeamLeadHub CSV/Excel import (deferred)

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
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
} else {
  console.log(`[stub] '${cmd}' lands in its planned phase — see AGENTS.md / HANDOFF.md`);
}
