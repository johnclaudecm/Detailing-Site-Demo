#!/usr/bin/env node
// Zero-dep reference screenshotter: local Chrome/Edge headless + CDP over Node's built-in WebSocket.
// Usage: node scripts/ref-shots.mjs <url> <outDir> [maxSlices=20]
// Saves viewport-tall 1440x900 slices s01.png, s02.png... by scrolling down the page.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, outDir, max = '20'] = process.argv.slice(2);
if (!url || !outDir) { console.error('usage: node scripts/ref-shots.mjs <url> <outDir> [maxSlices]'); process.exit(1); }

const W = 1440, H = 900;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!browser) { console.error('No Chrome/Edge found'); process.exit(1); }

mkdirSync(outDir, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'refshots-'));
const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(browser, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--disable-gpu', '--hide-scrollbars', `--window-size=${W},${H}`, 'about:blank',
], { stdio: 'ignore' });

const cleanup = () => { try { proc.kill(); } catch {} setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} }, 500); };

try {
  // wait for the debugging endpoint, then open a fresh tab
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    try { target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(); }
    catch { await sleep(200); }
  }
  if (!target) throw new Error('Chrome debugging port never came up');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id; pending.set(i, (d) => (d.error ? rej(new Error(d.error.message)) : res(d.result)));
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  await sleep(1500);
  // wait for load (cap 20s), then let hero animations settle
  for (let i = 0; i < 40 && (await evalJs('document.readyState')) !== 'complete'; i++) await sleep(500);
  await sleep(2500);

  // warm pass: scroll to the bottom so lazy images / reveal-on-scroll content loads, then back to top
  const total = await evalJs('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
  for (let y = 0; y < total; y += H) { await evalJs(`window.scrollTo(0, ${y})`); await sleep(250); }
  await evalJs('window.scrollTo(0, 0)');
  await sleep(1000);

  const height = await evalJs('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
  const count = Math.min(Math.ceil(height / H), Number(max));
  for (let n = 0; n < count; n++) {
    const y = Math.min(n * H, Math.max(0, height - H));
    await evalJs(`window.scrollTo(0, ${y})`);
    await sleep(900);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    const file = join(outDir, `s${String(n + 1).padStart(2, '0')}.png`);
    writeFileSync(file, Buffer.from(data, 'base64'));
    console.log(file);
  }
  console.log(`done: ${count} slices, page height ${height}px`);
  ws.close();
} catch (e) {
  console.error('ref-shots failed:', e.message);
  process.exitCode = 1;
} finally {
  cleanup();
}
