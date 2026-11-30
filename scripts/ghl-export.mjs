// Turn the Next static export (out/) into plain HTML + one CSS + images for GHL.
// usage: node ghl-export.mjs <outDir> <destDir> <cdnBase>
import fs from 'node:fs';
import path from 'node:path';

const [outDir, dest, cdn] = process.argv.slice(2);
const media = 'media/auto-detailing-noir-v2';
fs.mkdirSync(path.join(dest, 'images'), { recursive: true });
fs.mkdirSync(path.join(dest, 'fonts'), { recursive: true });

// images + video
for (const f of fs.readdirSync(path.join(outDir, media)))
  if (/\.(jpe?g|png|webp|mp4)$/i.test(f)) fs.copyFileSync(path.join(outDir, media, f), path.join(dest, 'images', f));

// css: one file, fonts pointed at the CDN copy
const cssDir = path.join(outDir, '_next/static/css');
let css = fs.readdirSync(cssDir).map((f) => fs.readFileSync(path.join(cssDir, f), 'utf8')).join('\n');
css = css.replace(/url\(\/_next\/static\/media\/([^)]+)\)/g, (_, f) => {
  fs.copyFileSync(path.join(outDir, '_next/static/media', f), path.join(dest, 'fonts', f));
  return `url(${cdn}/fonts/${f})`;
});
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
