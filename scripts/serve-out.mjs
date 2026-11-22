// Minimal static server for the `out/` static export — verification only.
// Usage: node scripts/serve-out.mjs   (http://localhost:4173)
// /mobile serves scripts/mobile-harness.html (375px iframe harness).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, '..', 'out');
const PORT = 4173;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

async function tryFile(p) {
  try {
    return await readFile(p);
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === '/mobile') {
    const html = await tryFile(join(root, 'mobile-harness.html'));
    res.writeHead(200, { 'content-type': MIME['.html'] });
    return res.end(html);
  }

  // Block path traversal outside out/
  pathname = normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const base = join(outDir, pathname);

  let body = await tryFile(base);
  if (!body && !extname(pathname)) body = await tryFile(base + '.html');
  if (!body) body = await tryFile(join(base, 'index.html'));
  if (!body) body = await tryFile(join(outDir, '404.html'));

  if (!body) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    return res.end('404');
  }
  const type = MIME[extname(base)] ?? MIME['.html'];
  res.writeHead(200, { 'content-type': type });
  res.end(body);
}).listen(PORT, () => console.log(`serving out/ on http://localhost:${PORT}`));
