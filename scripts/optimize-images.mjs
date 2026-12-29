/* Makes smaller copies of the photos used on the pages (public/img/w/...-480.webp and so on), so a phone does not load the full size.
   src/data/image-sizes.json lists them; src/lib/content.ts writes them into srcset. Unchanged photos are skipped. */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [480, 720, 1000];
const file = 'src/data/image-sizes.json';
const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}, now = {};
const used = new Set(['/img/videos/hero-banner-poster.webp', '/img/logo-white-web.png']);
for (const f of fs.readdirSync('src/content/pages')) for (const m of fs.readFileSync(`src/content/pages/${f}`, 'utf8').matchAll(/<img[^>]*\ssrc="(\/img\/[^"?]+\.(?:webp|png|jpe?g))/g)) used.add(m[1]);

const jobs = [...used].filter((u) => fs.existsSync('public' + u)).sort();
let made = 0;
async function one(url) {
  const src = 'public' + url, stat = fs.statSync(src), logo = url.includes('logo-white-web');
  if (stat.size < 30000) return;
  const name = (w) => `/img/w${url.slice(4).replace(/\.\w+$/, '')}-${w}.webp`;
  if (old[url]?.bytes === stat.size && old[url].widths.every((w) => fs.existsSync('public' + name(w)))) { now[url] = old[url]; return; }
  const { width } = await sharp(src).metadata();
  const widths = (logo ? [240] : WIDTHS).filter((w) => w < width * 0.88);
  if (!widths.length) return;
  fs.mkdirSync(path.dirname('public' + name(1)), { recursive: true });
  for (const w of widths) { await sharp(src).resize({ width: w }).webp({ quality: logo ? 90 : 76, effort: 5 }).toFile('public' + name(w)); made++; }
  now[url] = { bytes: stat.size, width, widths };
}
const queue = [...jobs];
await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) await one(queue.shift()); }));
fs.writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(now).sort()), null, 1) + '\n');
console.log(`images: ${Object.keys(now).length} photos have smaller copies, ${made} made now`);
