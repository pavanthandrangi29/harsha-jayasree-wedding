/**
 * One-off art pre-render: turns the watercolor SVG illustrations in art/art-source.html
 * into small transparent WebP files in public/art/, so phones never run SVG filters.
 *
 *   npm run art            (needs Google Chrome installed; puppeteer-core is loaded on demand)
 *
 * Output is committed; the site itself does not depend on this script.
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const puppeteer = require(process.env.PUPPETEER_PATH || 'puppeteer-core');
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = resolve(root, 'public/art');
mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1400, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve(root, 'art/art-source.html')).href + '?skip', { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await page.addScriptTag({ path: resolve(root, 'art/story-art.js') });

// Build the list of pieces inside the page (the generators live there as globals).
const pieces = await page.evaluate(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const roadmap = document.createElement('div'); roadmap.innerHTML = roadmapHTML(); // eslint-disable-line no-undef
  const staticMap = roadmap.querySelectorAll('svg.map')[1];
  document.body.innerHTML = '';
  document.documentElement.style.background = 'transparent';
  document.body.style.cssText = 'margin:0;background:transparent;display:block;overflow:visible';
  const sp = document.createElementNS(NS, 'svg'); sp.id = 'sprite'; sp.setAttribute('style', 'position:absolute;width:0;height:0');
  document.body.appendChild(sp); buildSprite(); // eslint-disable-line no-undef
  sp.insertAdjacentHTML('beforeend', '<defs><filter id="ds" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#5A1422" flood-opacity=".14"/></filter></defs>');

  const out = [];
  const pad = (vb, k = .08) => { const [x, y, w, h] = vb.split(/\s+/).map(Number); return [x - w * k, y - h * k, w * (1 + 2 * k), h * (1 + 2.6 * k)]; };
  // milestone illustrations
  ICONS.forEach((fn, i) => { // eslint-disable-line no-undef
    const svg = fn(); const vb = svg.match(/viewBox="([^"]+)"/)[1]; const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    const [x, y, w, h] = pad(vb); const W = 520;
    out.push({ name: `stop-${i}`, w: W, h: Math.round(W * h / w), svg: `<svg xmlns="${NS}" viewBox="${x} ${y} ${w} ${h}"><g filter="url(#ds)"><g filter="url(#wc)">${body}</g></g></svg>` });
  });
  // scenery
  [['palm', 60, 80], ['banana', 50, 80], ['mtree', 70, 80], ['bush', 40, 20]].forEach(([id, w, h]) => {
    const W = id === 'bush' ? 240 : 260;
    out.push({ name: id, w: W, h: Math.round(W * h / w), svg: `<svg xmlns="${NS}" viewBox="0 0 ${w} ${h}"><g filter="url(#wc)"><use href="#${id}" width="${w}" height="${h}"/></g></svg>` });
  });
  // wedding-day story art
  const story = window.STORY_ART;
  const add = (name, svg, W, shadow = true, k = .06, watercolor = true) => {
    const vb = svg.match(/viewBox="([^"]+)"/)[1]; const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    const [x, y, w, h] = pad(vb, k);
    out.push({ name, w: W, h: Math.round(W * h / w), svg: `<svg xmlns="${NS}" viewBox="${x} ${y} ${w} ${h}">${shadow ? '<g filter="url(#ds)">' : '<g>'}<g ${watercolor ? 'filter="url(#wc)"' : ''}>${body}</g></g></svg>` });
  };
  add('stop-haldi', story.haldi(), 520, true, .08);
  add('karri-house', story.karriHouse(), 760, true, .05, false);
  add('hedge', story.hedge(), 640, false, .02);
  [1, 2, 3].forEach((k) => add(`dancer-${k}`, story.dancer(k), 170));
  add('horse-cart', story.horseCart(), 560);
  // finale scene: floral arch + grass + flowers (road, pins and heart are drawn live by the site)
  const scene = staticMap.cloneNode(true);
  scene.querySelectorAll('path').forEach((p) => { if (p.getAttribute('d')?.startsWith('M180 30') || p.classList.contains('heart') || p.id === 'roadPath') p.remove(); });
  scene.querySelectorAll('use').forEach((u) => { if (/#pin/.test(u.getAttribute('href') || '')) u.remove(); });
  const body = scene.innerHTML;
  out.push({ name: 'finale-scene', w: 1200, h: Math.round(1200 * 250 / 360), svg: `<svg xmlns="${NS}" viewBox="0 1440 360 250">${body}</svg>` });

  window.__holder = document.createElement('div'); document.body.appendChild(window.__holder);
  return out;
});

for (const p of pieces) {
  await page.evaluate(async ({ svg, w, h }) => {
    const holder = window.__holder; holder.innerHTML = svg;
    const el = holder.firstElementChild; el.setAttribute('width', w); el.setAttribute('height', h); el.style.display = 'block';
    await document.fonts.ready; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, p);
  const handle = await page.$('body > div > svg');
  const png = await handle.screenshot({ omitBackground: true, type: 'png' });
  // encode to WebP (with alpha) in the page
  const webp = await page.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    return c.toDataURL('image/webp', 0.88).split(',')[1];
  }, Buffer.from(png).toString('base64'));
  writeFileSync(resolve(outDir, `${p.name}.webp`), Buffer.from(webp, 'base64'));
  console.log(`${p.name}.webp  ${p.w}x${p.h}  ${Math.round(Buffer.from(webp, 'base64').length / 1024)} KB`);
}
await browser.close();
