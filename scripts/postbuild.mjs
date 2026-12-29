/* Runs after "next build": tidies the out folder and gives the PHP blog the same header and footer as the other pages. */
import fs from 'node:fs';
import path from 'node:path';
import { OUT, walk } from './lib/registry.mjs';

// Files for Next.js client navigation. All links here are ordinary links, so nothing asks for them.
let removed = 0;
for (const f of walk(OUT)) if (f.endsWith('.txt') && f !== 'robots.txt' && !f.startsWith('_next/')) { fs.rmSync(path.join(OUT, f)); removed++; }
const dropEmpty = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) { const d = path.join(dir, e.name); if (walk(d).length) dropEmpty(d); else fs.rmSync(d, { recursive: true }); } };
for (const f of ['_not-found.html', '_not-found', '404']) fs.rmSync(path.join(OUT, f), { recursive: true, force: true }); // only 404.html is used
dropEmpty(OUT);

const page = fs.readFileSync(path.join(OUT, 'about/index.html'), 'utf8');
for (const [file, tag] of [['blog-header.php', 'header'], ['blog-footer.php', 'footer']]) {
  const re = new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`);
  const part = page.match(re)?.[0], target = path.join(OUT, file), php = fs.readFileSync(target, 'utf8');
  if (!part || !re.test(php)) throw new Error(`${file}: <${tag}> not found`);
  fs.writeFileSync(target, php.replace(re, () => part));
}
if (!fs.existsSync(path.join(OUT, '.htaccess'))) fs.copyFileSync('public/.htaccess', path.join(OUT, '.htaccess'));
console.log(`postbuild: ${removed} unused files removed, blog header and footer updated`);
