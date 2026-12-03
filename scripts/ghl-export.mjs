// Turn the Next static export (out/) into plain HTML + one CSS + images for GHL.
// usage: node ghl-export.mjs <outDir> <destDir> <cdnBase> [template] [extra.css]
//   template  = the build's template (media folder), default auto-detailing-noir-v2
//   extra.css = appended to styles.css (no-JS fallbacks, e.g. scripts/ghl-nojs-atelier.css)
import fs from 'node:fs';
import path from 'node:path';

const [outDir, dest, cdn, template = 'auto-detailing-noir-v2', extraCss] = process.argv.slice(2);
const media = `media/${template}`;
fs.mkdirSync(path.join(dest, 'images'), { recursive: true });
fs.mkdirSync(path.join(dest, 'fonts'), { recursive: true });

// images + video
for (const f of fs.readdirSync(path.join(outDir, media)))
  if (/\.(jpe?g|png|webp|mp4)$/i.test(f)) fs.copyFileSync(path.join(outDir, media, f), path.join(dest, 'images', f));

// css: one file, fonts pointed at the CDN copy
// Next 16 writes CSS to _next/static/chunks/, older builds to _next/static/css/
const cssFiles = ['css', 'chunks']
  .map((d) => path.join(outDir, '_next/static', d))
  .filter((d) => fs.existsSync(d))
  .flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.css')).map((f) => path.join(d, f)));
if (!cssFiles.length) throw new Error('no CSS found in the build');
let css = cssFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
css = css.replace(/url\(\/_next\/static\/media\/([^)]+)\)/g, (_, f) => {
  fs.copyFileSync(path.join(outDir, '_next/static/media', f), path.join(dest, 'fonts', f));
  return `url(${cdn}/fonts/${f})`;
});
if (extraCss) css += '\n/* GHL: no-JS fallbacks */\n' + fs.readFileSync(extraCss, 'utf8');
fs.writeFileSync(path.join(dest, 'styles.css'), css);

for (const page of ['index', 'services', 'about', 'contact', 'gallery']) {
  let html = fs.readFileSync(path.join(outDir, `${page}.html`), 'utf8');
  const htmlClass = (html.match(/<html[^>]*class="([^"]*)"/) || [])[1] || '';
  html = html
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/<link[^>]*(?:as="script"|rel="stylesheet"|as="font"|rel="preload"|as="image")[^>]*\/?>/g, '')
    .replace('</head>', `<link rel="stylesheet" href="${cdn}/styles.css"/></head>`)
    // font variables live on <html>; copy them to <body> so a body-only paste still gets the fonts
    .replace(/<body([^>]*)class="/, `<body$1class="${htmlClass} `)
    .replaceAll(`/${media}/`, `${cdn}/images/`)
    // no JS here, so the hero video must start itself
    .replace(/<video /, '<video autoplay="" ');
  fs.writeFileSync(path.join(dest, `${page}.html`), html);
}

// self-check: nothing should still point at the old Next paths
for (const f of fs.readdirSync(dest).filter((f) => /\.(html|css)$/.test(f))) {
  const t = fs.readFileSync(path.join(dest, f), 'utf8');
  if (/\/_next\/|"\/media\/|<script/.test(t)) throw new Error(`leftover Next ref in ${f}`);
}
console.log('ok');
