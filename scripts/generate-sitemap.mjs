/* Writes the sitemaps into out/ from src/data/pages.json. The blog part (sitemap-blogs.xml) is answered live by
   blog-sitemap.php through .htaccess, because blogs are published from the blog panel without a new build. */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { OUT, fileOf, indexable, site, urlOf, write, xml } from './lib/registry.mjs';

const LIMIT = 50000, BYTES = 50 * 1024 * 1024;
for (const f of fs.readdirSync(OUT)) if (/^sitemap(-.*)?\.xml$/.test(f)) fs.rmSync(path.join(OUT, f));
const index = [];
function save(name, urls, ns = '') {
  if (!urls.length) return; // no empty sitemaps
  const chunks = [[]]; let size = 0;
  for (const u of urls) {
    const b = Buffer.byteLength(u.xml);
    if (chunks.at(-1).length >= LIMIT || size + b > BYTES - 1000) { chunks.push([]); size = 0; }
    chunks.at(-1).push(u); size += b;
  }
  chunks.forEach((c, i) => {
    const file = `sitemap-${name}${chunks.length > 1 ? `-${i + 1}` : ''}.xml`;
    write(path.join(OUT, file), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${ns}>\n${c.map((u) => u.xml).join('\n')}\n</urlset>\n`);
    index.push({ file, lastmod: c.map((u) => u.date).sort().at(-1) });
  });
}
const entry = (p, extra = '') => ({ date: p.dateModified, xml: `  <url><loc>${xml(urlOf(p.slug))}</loc>${extra || `<lastmod>${p.dateModified}</lastmod>`}</url>` });
const by = (...t) => indexable.filter((p) => t.includes(p.type));
save('pages', by('home', 'page', 'collection').map((p) => entry(p)));
save('main-products', by('main-product').map((p) => entry(p)));
save('category-products', by('category-product').map((p) => entry(p)));
save('sub-products', by('sub-product').map((p) => entry(p)));
// Every photo of the site: the gallery of a machine page, all photos of the other pages (no drawings, flags or logos)
save('images', indexable.map((p) => {
  const $ = cheerio.load(fs.readFileSync(path.join(OUT, fileOf(p.slug)), 'utf8'));
  const photos = p.type.endsWith('-product') ? $('.product-single-image-item img') : $('img, video[poster]');
  const src = [...new Set(photos.toArray().map((e) => $(e).attr('src') || $(e).attr('poster')).filter((s) => /^\/img\/(?!flags\/|w\/|logo)[^?]+\.(webp|png|jpe?g)/.test(s || '')))];
  return src.length && entry(p, src.map((s) => `<image:image><image:loc>${xml(site.url + s)}</image:loc></image:image>`).join(''));
}).filter(Boolean), ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
index.push({ file: 'sitemap-blogs.xml' });
write(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index.map((s) => `  <sitemap><loc>${xml(`${site.url}/${s.file}`)}</loc>${s.lastmod ? `<lastmod>${s.lastmod}</lastmod>` : ''}</sitemap>`).join('\n')}\n</sitemapindex>\n`);
console.log('sitemaps:', index.map((s) => s.file).join(', '));
