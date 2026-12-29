/* Refreshes the fallback rates in src/data/exchange-rates.json (used when the live service cannot be reached). */
import fs from 'node:fs';
const SOURCES = ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.min.json', 'https://latest.currency-api.pages.dev/v1/currencies/inr.min.json'];
const codes = JSON.parse(fs.readFileSync('src/data/currencies.json', 'utf8')).map((c) => c.code);
let data;
for (const url of SOURCES) {
  try { const r = await fetch(url, { signal: AbortSignal.timeout(15000) }); if (r.ok) { data = await r.json(); break; } } catch (e) { console.warn(url, e.message); }
}
if (!data?.inr || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) { console.error('Rates not updated: no valid answer. The old file is kept.'); process.exit(1); }
const rates = {}, missing = [];
for (const c of codes) { const v = c === 'INR' ? 1 : data.inr[c.toLowerCase()]; if (Number.isFinite(v) && v > 0) rates[c] = v; else missing.push(c); }
fs.writeFileSync('src/data/exchange-rates.json', JSON.stringify({ base: 'INR', date: data.date, rates }, null, 1) + '\n');
console.log(Object.keys(rates).length, 'rates of', data.date, missing.length ? 'missing: ' + missing : '');
