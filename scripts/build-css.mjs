/* One small stylesheet for the live site: all files of src/lib/css-files.json joined, rules no page uses taken out, and minified.
   Also cuts the Font Awesome fonts down to the icons in use. "npm run dev" keeps using the separate files, so edit those. */
import fs from 'node:fs';
import { PurgeCSS } from 'purgecss';
import { transform } from 'lightningcss';
import subsetFont from 'subset-font';

const files = JSON.parse(fs.readFileSync('src/lib/css-files.json', 'utf8')).map((f) => f.split('?')[0]);
const css = files.map((f) => fs.readFileSync(`public/css/${f}`, 'utf8').replace(/@charset[^;]+;/g, '')).join('\n');
// The menu, slider and popup scripts put class names together from pieces, so all of theirs stay.
// Every word in these files counts as "used", so a class that a script adds is kept too.
const content = ['src/content/pages/*.html', 'src/**/*.{ts,tsx}', 'public/js/*.js'];
const [{ css: used }] = await new PurgeCSS().purge({
  content, css: [{ raw: css }], defaultExtractor: (t) => t.match(/[\w-/:%]+(?<!:)/g) ?? [],
  safelist: { standard: ['html', 'body', ':is', ':where', ':has', ':not'], greedy: [/slicknav/, /swiper/, /mfp/, /lenis/, /:is\(/, /:where\(/, /:has\(/, /:not\(/] },
});

const icons = [...new Set([...used.matchAll(/["']\\(f[0-9a-f]{3}|e[0-9a-f]{3}|\+|2b|[0-9a-f]{2,4})["']/gi)].map((m) => (m[1] === '+' ? '+' : String.fromCodePoint(parseInt(m[1], 16)))))].join('');
let out = used;
for (const f of ['fa-solid-900', 'fa-brands-400', 'fa-regular-400']) {
  fs.writeFileSync(`public/webfonts/site-${f}.woff2`, await subsetFont(fs.readFileSync(`public/webfonts/${f}.woff2`), icons, { targetFormat: 'woff2' }));
  out = out.replaceAll(`webfonts/${f}.woff2`, `webfonts/site-${f}.woff2`);
}
const { code } = transform({ filename: 'site.css', code: Buffer.from(out), minify: true, errorRecovery: true });
// The machine cards on the home page are the first thing on a phone: their small background drawings travel inside the stylesheet.
const site = code.toString().replace(/url\(["']?\.\.\/(img\/range\/card-[\w-]+\.svg)[^)]*\)/g, (_, f) => `url("data:image/svg+xml;base64,${fs.readFileSync(`public/${f}`).toString('base64')}")`);
fs.writeFileSync('public/css/site.css', site);
console.log(`css: ${Math.round(css.length / 1024)} KB joined into site.css, ${Math.round(code.length / 1024)} KB; ${[...icons].length} icons kept`);
