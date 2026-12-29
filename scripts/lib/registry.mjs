/* Shared by all scripts: the page list, the exported files and small helpers. */
import fs from 'node:fs';
import path from 'node:path';
export const OUT = 'out';
export const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
export const site = readJson('src/data/site.json');
export const pages = readJson('src/data/pages.json').filter((p) => p.published);
export const indexable = pages.filter((p) => p.indexable);
export const fileOf = (slug) => (slug === 'index' || slug === '404' ? `${slug}.html` : `${slug}/index.html`);
export const urlOf = (slug) => site.url + (slug === 'index' ? '/' : `/${slug}/`);
export const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p, base) : [path.relative(base, p).replace(/\\/g, '/')];
});
export const xml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
export const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
