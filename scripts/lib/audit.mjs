/* All SEO checks on the exported out/ folder. Each check returns { errors, warnings, info }.
   Errors stop the build; warnings are for a person to judge. */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { OUT, fileOf, indexable, pages, readJson, site, urlOf, walk } from './registry.mjs';

const files = walk(OUT), fileSet = new Set(files);
const docs = new Map(files.filter((f) => f.endsWith('.html')).map((f) => [f, cheerio.load(fs.readFileSync(path.join(OUT, f), 'utf8'))]));
const slugOf = (f) => f.replace(/(\/index)?\.html$/, '');
const live = [...docs].filter(([f]) => indexable.some((p) => fileOf(p.slug) === f));
const R = () => ({ errors: [], warnings: [], info: {} });
// Addresses answered by PHP through .htaccess, not by a file with that name.
const DYNAMIC = [/^\/blog\/([a-z0-9-]+\/)?$/, /^\/sitemap-blogs\.xml$/];

function resolve(href, from) {
  let u; try { u = new URL(href, urlOf(slugOf(from))); } catch { return { bad: true }; }
  if (u.origin !== site.url) return { external: true, u };
  const p = decodeURIComponent(u.pathname);
  const file = p.slice(1) + (p.endsWith('/') ? 'index.html' : ''); // /about/ is answered by about/index.html
  return { u, p, file, ok: DYNAMIC.some((r) => r.test(p)) || fileSet.has(file) };
}
const dupes = (rows) => { const m = {}; for (const [f, v] of rows) if (v) (m[v] ??= []).push(f); return Object.entries(m).filter(([, l]) => l.length > 1); };

export function missingPages() {
  const r = R();
  for (const p of pages) if (!docs.has(fileOf(p.slug))) r.errors.push(`${fileOf(p.slug)} was not exported`);
  for (const f of docs.keys()) if (!pages.some((p) => fileOf(p.slug) === f)) r.errors.push(`${f} is exported but not in pages.json`);
  for (const f of ['.htaccess', 'robots.txt', 'sitemap.xml', '404.html', 'favicon.ico', 'enquiry.php', 'blog.php', 'blogs.php', 'blog-sitemap.php']) if (!fileSet.has(f)) r.errors.push(`${f} is missing`);
  for (const [f, $] of live) { const n = $('main').text().replace(/\s+/g, ' ').trim().length; if (n < 300) r.errors.push(`${f}: almost no text in the HTML (${n} characters)`); }
  r.info = { pages: pages.length, exported: docs.size, indexable: indexable.length };
  return r;
}
export function metadata() {
  const r = R(), T = [], D = [];
  for (const [f, $] of live) {
    const t = $('head title').text().trim(), d = $('meta[name=description]').attr('content')?.trim(), h = $('h1');
    T.push([f, t]); D.push([f, d]);
    if (!t) r.errors.push(`${f}: no title`); else if (t.length > 65 || t.length < 30) r.warnings.push(`${f}: title has ${t.length} characters`);
    if (!d) r.errors.push(`${f}: no description`); else if (d.length > 170 || d.length < 120) r.warnings.push(`${f}: description has ${d.length} characters`);
    if ($('head title').length > 1 || $('meta[name=description]').length > 1) r.errors.push(`${f}: title or description twice`);
    if (!h.length || !h.first().text().trim()) r.errors.push(`${f}: no H1`); if (h.length > 1) r.warnings.push(`${f}: ${h.length} H1 headings`);
    if ($('meta[name=robots],meta[name=googlebot]').toArray().some((e) => /noindex|none/i.test($(e).attr('content')))) r.errors.push(`${f}: unexpected noindex`);
    if ($('html').attr('lang') !== 'en') r.errors.push(`${f}: wrong lang`);
    for (const k of ['og:title', 'og:description', 'og:image', 'og:url']) if (!$(`meta[property="${k}"]`).attr('content')) r.errors.push(`${f}: no ${k}`);
    if (!$('meta[name="twitter:card"]').length) r.errors.push(`${f}: no twitter card`);
  }
  for (const [v, l] of dupes(T)) r.errors.push(`same title on ${l.join(', ')}: ${v}`);
  for (const [v, l] of dupes(D)) r.errors.push(`same description on ${l.join(', ')}: ${v.slice(0, 60)}...`);
  const $404 = docs.get('404.html');
  if ($404 && !/noindex/.test($404('meta[name=robots]').attr('content') || '')) r.errors.push('404.html is not noindex');
  return r;
}
export function canonicals() {
  const r = R();
  for (const [f, $] of live) {
    const c = $('link[rel=canonical]');
    if (c.length !== 1) r.errors.push(`${f}: ${c.length} canonical tags`);
    else if (c.attr('href').replace(/\/$/, '') !== urlOf(slugOf(f)).replace(/\/$/, '')) r.errors.push(`${f}: canonical is ${c.attr('href')}`);
    if (c.length === 1 && $('meta[property="og:url"]').attr('content') !== c.attr('href')) r.errors.push(`${f}: og:url differs from canonical`);
  }
  for (const [f, $] of docs) if (!live.some(([l]) => l === f) && $('link[rel=canonical]').length) r.errors.push(`${f}: canonical on a page that is not indexable`);
  return r;
}
export function hreflang() {
  const r = R(), map = {};
  for (const [f, $] of live) map[urlOf(slugOf(f))] = Object.fromEntries($('link[rel=alternate][hreflang]').toArray().map((e) => [$(e).attr('hreflang'), $(e).attr('href')]));
  for (const [u, l] of Object.entries(map)) for (const [code, t] of Object.entries(l)) {
    if (!/^(x-default|[a-z]{2}(-[A-Z]{2})?)$/.test(code)) r.errors.push(`${u}: wrong hreflang "${code}"`);
    if (!map[t]) r.errors.push(`${u}: hreflang points to a missing page ${t}`); else if (code !== 'x-default' && !Object.values(map[t]).includes(u)) r.errors.push(`${t}: no return hreflang to ${u}`);
  }
  r.info = { publishedLanguages: readJson('src/data/languages.json').filter((l) => l.published).map((l) => l.code), pagesWithHreflang: Object.values(map).filter((l) => Object.keys(l).length).length };
  return r;
}
export function schema() {
  const r = R(), count = {};
  for (const [f, $] of live) {
    const tags = $('script[type="application/ld+json"]'); if (!tags.length) { r.errors.push(`${f}: no JSON-LD`); continue; }
    tags.each((_, e) => {
      let j; try { j = JSON.parse($(e).text()); } catch (x) { r.errors.push(`${f}: broken JSON-LD (${x.message})`); return; }
      const g = j['@graph'] ?? [j], ids = new Set(g.map((n) => n['@id']));
      const refs = (n, top) => { if (n && typeof n === 'object') { const k = Object.keys(n); if (!top && k.length === 1 && k[0] === '@id' && !ids.has(n['@id'])) r.errors.push(`${f}: schema reference ${n['@id']} does not exist`); Object.values(n).forEach((v) => refs(v)); } };
      for (const n of g) {
        count[n['@type']] = (count[n['@type']] || 0) + 1; refs(n, true);
        if (n['@type'] === 'Product') {
          if (!n.name || !n.description || !n.image?.length) r.errors.push(`${f}: Product without name, description or image`);
          if ($('h1').text().trim() && !$('main').text().includes(n.name) && !$('h1').attr('data-machine')) r.errors.push(`${f}: Product name is not on the page`);
          const shown = $('[data-inr]').toArray().map((x) => Number($(x).attr('data-inr')));
          if (n.offers && !(shown.includes(n.offers.lowPrice) && shown.includes(n.offers.highPrice))) r.errors.push(`${f}: Offer price is not on the page`);
          if (n.aggregateRating || n.review) r.errors.push(`${f}: rating or review without a source`);
          if (!n.offers) (r.info.productsWithoutPrice ??= []).push(f);
        }
        if (n['@type'] === 'BreadcrumbList') n.itemListElement.forEach((i) => { if (!resolve(i.item, f).ok) r.errors.push(`${f}: breadcrumb to a missing page ${i.item}`); });
      }
    });
  }
  r.info.types = count;
  r.info.note = 'Valid structure only. Google shows Product rich results only with a price, review or rating, so quotation-only machines are not eligible.';
  return r;
}
export function links() {
  const r = R(), incoming = {}; let n = 0;
  for (const [f, $] of docs) $('a[href]').each((_, e) => {
    const h = $(e).attr('href'); if (/^(tel:|mailto:|viber:|javascript:)/i.test(h)) return;
    n++; const x = resolve(h, f);
    if (x.bad || (!x.external && !x.ok)) { r.errors.push(`${f}: broken link ${h}`); return; }
    if (x.external) { if (x.u.protocol !== 'https:') r.warnings.push(`${f}: link without https ${h}`); return; }
    if (/\.html$/.test(x.p)) r.errors.push(`${f}: links to ${x.p}, which redirects`);
    if (x.u.hash.length > 1) { const d = docs.get(x.file); if (d && !d(`[id="${x.u.hash.slice(1)}"]`).length) r.errors.push(`${f}: missing place on page ${h}`); }
    if (x.file !== f) (incoming[x.file] ??= new Set()).add(f);
  });
  for (const [f] of live) if (!incoming[f]) r.errors.push(`${f}: no other page links to it`);
  r.info = { linksChecked: n };
  return r;
}
export function assets() {
  const r = R(), seen = new Set(), missing = {};
  const check = (u, f) => { if (!u || /^(data:|https?:\/\/(?!www\.solventless))/.test(u)) return; const x = resolve(u, f); seen.add(x.p); if (!x.ok) (missing[x.p ?? u] ??= new Set()).add(f); };
  for (const [f, $] of docs) {
    $('img[src],script[src],source[src],video[src],iframe[src]').each((_, e) => check($(e).attr('src'), f));
    $('video[poster]').each((_, e) => check($(e).attr('poster'), f)); $('link[href]').not('[rel=canonical],[rel=alternate]').each((_, e) => check($(e).attr('href'), f));
    $('meta[property="og:image"],meta[name="twitter:image"]').each((_, e) => check($(e).attr('content'), f));
    const no = $('img:not([alt])').length; if (no) r.errors.push(`${f}: ${no} image(s) without alt`);
    $('main figure img[alt=""]').each((_, e) => { r.warnings.push(`${f}: empty alt on ${$(e).attr('src')}`); });
  }
  for (const f of files.filter((x) => x.startsWith('css/'))) for (const m of fs.readFileSync(path.join(OUT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    if (/^(data:|https?:|#)/.test(m[1])) continue;
    const p = path.posix.normalize(m[1].startsWith('/') ? m[1].slice(1) : path.posix.join('css', m[1])).replace(/[?#].*$/, ''); seen.add('/' + p); if (!fileSet.has(p)) (missing['/' + p] ??= new Set()).add(f);
  }
  const known = fs.existsSync('scripts/known-missing.json') ? readJson('scripts/known-missing.json') : {};
  for (const [p, l] of Object.entries(missing)) (known[p] ? r.warnings : r.errors).push(`missing file ${p} (used by ${[...l].join(', ')})${known[p] ? ' - ' + known[p] : ''}`);
  r.info = { filesChecked: seen.size };
  return r;
}
export function sitemap() {
  const r = R(), listed = [], parser = new XMLParser({ ignoreAttributes: false, isArray: (n) => ['url', 'sitemap', 'image:image'].includes(n) });
  const load = (f) => { const s = fs.readFileSync(path.join(OUT, f), 'utf8'), v = XMLValidator.validate(s); if (v !== true) { r.errors.push(`${f}: ${v.err.msg}`); return null; } if (!s.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) r.errors.push(`${f}: wrong XML header`); if (Buffer.byteLength(s) > 52428800) r.errors.push(`${f}: over 50 MB`); return parser.parse(s); };
  const idx = load('sitemap.xml')?.sitemapindex; if (!idx) { r.errors.push('sitemap.xml is not a sitemap index'); return r; }
  const NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'; if (idx['@_xmlns'] !== NS) r.errors.push('sitemap.xml: wrong namespace');
  const per = {};
  for (const s of idx.sitemap) {
    const f = s.loc.replace(site.url + '/', ''); if (f === 'sitemap-blogs.xml') { per[f] = 'live from the blog panel (PHP), test on the server'; continue; }
    if (!fileSet.has(f)) { r.errors.push(`sitemap.xml lists a missing file ${f}`); continue; }
    const u = load(f)?.urlset; if (!u) continue; if (u['@_xmlns'] !== NS) r.errors.push(`${f}: wrong namespace`);
    const list = u.url ?? []; per[f] = list.length; if (!list.length) r.errors.push(`${f} is empty`); if (list.length > 50000) r.errors.push(`${f}: over 50,000 addresses`);
    for (const e of list) {
      if (!e.loc.startsWith(site.url + '/') || /[?#]|localhost|127\.0\.0\.1/.test(e.loc)) r.errors.push(`${f}: wrong address ${e.loc}`);
      if (e.lastmod && !/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod)) r.errors.push(`${f}: wrong date ${e.lastmod}`);
      for (const i of e['image:image'] ?? []) if (!resolve(i['image:loc'], 'index.html').ok) r.errors.push(`${f}: missing image ${i['image:loc']}`);
      if (f !== 'sitemap-images.xml') listed.push(e.loc); else if (!indexable.some((p) => urlOf(p.slug) === e.loc)) r.errors.push(`${f}: unknown page ${e.loc}`);
    }
  }
  const want = new Set(indexable.map((p) => urlOf(p.slug)));
  for (const u of new Set(listed)) if (!want.has(u)) r.errors.push(`sitemap lists a page that is not indexable: ${u}`);
  for (const u of want) if (!listed.includes(u)) r.errors.push(`not in the sitemap: ${u}`);
  for (const [, l] of dupes(listed.map((u, i) => [i, u]))) r.errors.push(`address twice in the sitemaps: ${listed[l[0]]}`);
  const robots = fs.readFileSync(path.join(OUT, 'robots.txt'), 'utf8');
  if (/^\s*Disallow:\s*\S/im.test(robots)) r.errors.push('robots.txt blocks something'); if (!robots.includes(`Sitemap: ${site.url}/sitemap.xml`)) r.errors.push('robots.txt has no sitemap line');
  r.info = { totalPageUrls: listed.length, sitemaps: per };
  return r;
}
export function duplicates() {
  const r = R(), sets = live.map(([f, $]) => {
    const m = $('main').clone(); m.find('script,style,header,.page-header,.related-products,.product-item-list-box').remove();
    const w = m.text().toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean), s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return [f, s];
  });
  const pairs = [];
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) { const [a, A] = sets[i], [b, B] = sets[j]; let n = 0; for (const x of A) if (B.has(x)) n++; pairs.push({ a, b, same: Math.round(100 * n / Math.max(1, A.size + B.size - n)) }); }
  pairs.sort((x, y) => y.same - x.same);
  for (const p of pairs.filter((x) => x.same >= 50)) r.warnings.push(`${p.a} and ${p.b} share ${p.same}% of their text`);
  r.info = { mostSimilar: pairs.slice(0, 10) };
  return r;
}
export function data() {
  const r = R(), c = readJson('src/data/countries.json'), rate = readJson('src/data/exchange-rates.json'), cur = readJson('src/data/currencies.json');
  if (c.length !== 195) r.errors.push(`${c.length} countries instead of 195`); if (new Set(c.map((x) => x.alpha2)).size !== c.length) r.errors.push('a country is listed twice');
  for (const x of cur) if (!(rate.rates[x.code] > 0)) r.errors.push(`no rate for ${x.code}`);
  for (const x of c) if (!x.currencies.some((k) => rate.rates[k])) r.errors.push(`${x.name}: no currency with a rate`);
  const age = (Date.now() - Date.parse(rate.date)) / 864e5; if (age > 45) r.warnings.push(`fallback exchange rates are ${Math.round(age)} days old: npm run currency:update`);
  r.info = { countries: c.length, currencies: cur.length, rateDate: rate.date };
  return r;
}
export const checks = { missingPages, metadata, canonicals, hreflang, schema, links, assets, sitemap, duplicates, data };
export function run(...names) {
  let bad = 0;
  for (const n of names) { const r = checks[n](); bad += r.errors.length; console.log(`${n}: ${r.errors.length} errors, ${r.warnings.length} warnings`); r.errors.forEach((e) => console.log('  ERROR', e)); r.warnings.forEach((e) => console.log('  warning', e)); }
  process.exitCode = bad ? 1 : 0;
}
