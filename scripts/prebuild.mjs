/* Runs before the build: price data for the browser, and an honest "last modified" date for every page. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { readJson } from './lib/registry.mjs';

const prices = readJson('src/data/prices.json');
const rows = (set) => set.map((r) => {
  if (!r.size || !Number.isInteger(r.amount) || r.amount <= 0) throw new Error(`prices.json: wrong row ${JSON.stringify(r)}`);
  return [r.size, '₹' + r.amount.toLocaleString('en-IN')];
});
for (const [m, s] of Object.entries(prices.machines)) if (s && !prices.sets[s]) throw new Error(`prices.json: "${m}" uses the unknown price list "${s}"`);
fs.writeFileSync('public/js/lam-prices-data.js', '/* Generated from src/data/prices.json. Do not edit here. */\n'
  + `var LAM_SIZE_SETS = ${JSON.stringify(Object.fromEntries(Object.entries(prices.sets).map(([k, v]) => [k, rows(v)])))};\n`
  + `var LAM_MACHINES = ${JSON.stringify(prices.machines)};\nvar LAM_WHATSAPP = "919988440777";\n`);

// dateModified changes only when the page's own text, price or SEO data changed.
const file = 'src/data/pages.json', store = 'src/data/content-hashes.json';
const pages = readJson(file), old = fs.existsSync(store) ? readJson(store) : {}, now = {};
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
let changed = 0;
for (const p of pages) {
  const html = fs.readFileSync(`src/content/pages/${p.slug}.html`, 'utf8').replace(/\r\n/g, '\n');
  const key = html.match(/data-lam-sizes="([^"]+)"/)?.[1];
  const { dateModified, ...data } = p;
  now[p.slug] = createHash('sha256').update(html + JSON.stringify(data) + JSON.stringify(key ? prices.sets[prices.machines[key]] ?? '' : '')).digest('hex').slice(0, 16);
  if (old[p.slug] && old[p.slug] !== now[p.slug] && dateModified !== today) { p.dateModified = today; changed++; }
}
if (changed) fs.writeFileSync(file, JSON.stringify(pages, null, 2) + '\n');
fs.writeFileSync(store, JSON.stringify(now, null, 1) + '\n');
console.log(`prebuild: price data written, ${changed} page date(s) updated`);

await import('./optimize-images.mjs');
await import('./build-css.mjs');
