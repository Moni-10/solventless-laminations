/* One-time migration: reads the old static site and writes page content, page data and the header/footer components.
   Usage: node scripts/import-html.mjs <old-site-folder>
   Do not run it again after editing content in this project: it overwrites src/content/pages and src/data/pages.json. */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const OLD = process.argv[2];
if (!OLD) throw new Error('Give the old site folder');
const TODAY = '2026-12-28';
const files = fs.readdirSync(OLD).filter((f) => f.endsWith('.html')).sort();
const MAIN = ['solventless-lamination-machine', 'combi-lamination-machine-manufacturer', 'registered-lamination-machine-manufacturer', 'eco-solventless-lamination-machine'];
const CATEGORY = ['solvent-free-lamination-machine'];

const abs = (u) => {
  if (!u || /^([a-z]+:|\/|#)/i.test(u)) return u;
  if (u === 'index.html') return '/';
  return '/' + u;
};
function fixUrls($) {
  for (const a of ['href', 'src', 'poster', 'action']) $(`[${a}]`).each((_, e) => { $(e).attr(a, abs($(e).attr(a))); });
}

const pages = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(OLD, f), 'utf8').replace(/\r\n/g, '\n');
  const slug = f === 'index.html' ? 'index' : f.replace(/\.html$/, '');
  let body = t.slice(t.indexOf('</header>') + 9, t.indexOf('<footer')).replace(/<!--[\s\S]*?-->/g, '').replace(/\n[ \t]*(?=\n)/g, '').trim();
  // Only the addresses change; everything else stays as it was typed.
  body = body.replace(/\b(href|src|poster|action)="([^"]*)"/g, (_, a, u) => `${a}="${abs(u)}"`);
  fs.writeFileSync(`src/content/pages/${slug}.html`, body + '\n');
  const $ = cheerio.load(t);
  const crumbs = $('.breadcrumb .breadcrumb-item').toArray().map((e) => {
    const a = $(e).find('a').attr('href');
    return { name: $(e).text().trim().replace(/^home$/, 'Home'), ...(a ? { href: abs(a) } : {}) };
  });
  const machine = $('.product-single-title h1');
  const type = slug === 'index' ? 'home' : slug === '404' ? 'error' : machine.length ? (MAIN.includes(slug) ? 'main-product' : CATEGORY.includes(slug) ? 'category-product' : 'sub-product') : slug === 'products' ? 'collection' : 'page';
  pages.push({
    slug, type, published: true, indexable: slug !== '404',
    title: $('title').first().text().trim(),
    description: $('meta[name=description]').attr('content') || '',
    keywords: ($('meta[name=keywords]').attr('content') || '').split(',').map((s) => s.trim()).filter(Boolean),
    ...(machine.length ? { name: (machine.attr('data-machine') || machine.text()).trim() } : {}),
    breadcrumbs: crumbs,
    image: abs(machine.length ? $('.product-single-image-item img').first().attr('src') : $('main img, .page-header ~ * img').first().attr('src')) || '',
    dateModified: TODAY,
  });
}
fs.writeFileSync('src/data/pages.json', JSON.stringify(pages, null, 2) + '\n');

/* Header and footer -> React components with the same markup */
const NAMES = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', autocomplete: 'autoComplete', maxlength: 'maxLength' };
const VOID = new Set(['img', 'input', 'br', 'hr']);
const INLINE = new Set(['a', 'span', 'i', 'b', 'strong', 'em', 'small', 'img', 'button', 'input']);
const isInline = (n) => n && (n.type === 'text' ? n.data.trim() !== '' : INLINE.has(n.name));
const esc = (s) => s.replace(/[{}<>]/g, (c) => `{'${c}'}`).replace(/&/g, '&amp;').replace(/\u00a0/g, '&nbsp;');
function jsx(n, d) {
  const pad = '  '.repeat(d);
  if (n.type === 'comment') return '';
  if (n.type === 'text') {
    const s = n.data.replace(/[ \t\n]+/g, ' ');
    if (s.trim() === '') return isInline(n.prev) && isInline(n.next) ? `${pad}{' '}\n` : '';
    const L = /^ /.test(s) && isInline(n.prev) ? "{' '}" : '', R = / $/.test(s) && isInline(n.next) ? "{' '}" : '';
    return `${pad}${L}${esc(s.trim())}${R}\n`;
  }
  const attrs = Object.entries(n.attribs).map(([k, v]) => ` ${NAMES[k] || k}=${/["&\n]/.test(v) ? `{${JSON.stringify(v)}}` : `"${v}"`}`).join('');
  if (['responsive-menu', 'navbar-toggle'].includes(n.attribs.class)) return `${pad}{/* js/jquery.slicknav.js fills this box; React must leave it alone */}\n${pad}<div className="${n.attribs.class}" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />\n`;
  if (VOID.has(n.name)) return `${pad}<${n.name}${attrs} />\n`;
  const kids = n.children.map((c) => jsx(c, d + 1)).join('');
  return kids ? `${pad}<${n.name}${attrs}>\n${kids}${pad}</${n.name}>\n` : `${pad}<${n.name}${attrs}></${n.name}>\n`;
}
{
  const t = fs.readFileSync(path.join(OLD, 'about.html'), 'utf8').replace(/\r\n/g, '\n');
  const $ = cheerio.load(t); fixUrls($);
  $('.lam-whatsapp-btn').removeClass('x');
  const w = (name, el, hyd = '') => fs.writeFileSync(`src/components/layout/${name}.tsx`, `export default function ${name}() {\n  return (\n${jsx(el, 2).replace(/^(\s*<\w+)/, `$1${hyd}`)}  );\n}\n`);
  w('Header', $('header')[0], ' suppressHydrationWarning'); w('Footer', $('footer')[0]); w('WhatsAppButton', $('.lam-whatsapp-btn')[0], ' suppressHydrationWarning');
}
console.log(pages.length, 'pages');
for (const p of pages) console.log(p.type.padEnd(17), p.slug, '|', p.breadcrumbs.map((c) => c.name).join(' > '), '|', p.image);
