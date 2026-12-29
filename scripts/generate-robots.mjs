import path from 'node:path';
import { OUT, site, write } from './lib/registry.mjs';
write(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('robots.txt written');
