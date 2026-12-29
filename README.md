# Solventless Lamination Machines website (Next.js static export)

`npm install` once, then `npm run build`. The finished website is the `out` folder. Node.js is needed only on the computer that builds it.
Upload steps: see `DEPLOYMENT.md`. `npm run dev` shows the site at http://localhost:3000 (the blog and the enquiry form need PHP, so they work only on the hosting).

After a fresh download from GitHub, first copy `examples/mail-config.example.php` to `public/mail-config.php` and fill in the real addresses. Without it the enquiry form does not work.

## Where things are
| What | Where |
|---|---|
| Page text | `src/content/pages/<page>.html` |
| Page list, meta title, description, keywords | `src/data/pages.json` |
| Machine sizes and INR prices | `src/data/prices.json` |
| Menu, footer, WhatsApp button | `src/components/layout/` (the blog gets the same menu and footer during the build) |
| Countries (client's names and order), currencies, spare exchange rates | `src/data/country-order.txt`, `countries.json`, `currencies.json`, `exchange-rates.json` |
| Site address, company details | `src/data/site.json`, `company.json` |
| Images, styles, scripts, blog PHP files, `.htaccess` | `public/` |
| Analytics and search console codes | copy `.env.example` to `.env.local` |

## Add a machine
1. Copy the most similar file in `src/content/pages/`, rename it to the new address (`my-machine.html` becomes `/my-machine/`) and write its own text. Copying another machine's text creates duplicate content.
2. Put its photos in `public/img/machine/` and `public/img/sample-images/`.
3. Copy a similar entry in `src/data/pages.json` and change `slug`, `title`, `description`, `keywords`, `name`, `breadcrumbs`, `image`.
4. Link to it from `products.html`, `sitemap.html` and its category page in `src/content/pages/`.
5. If the public should see sizes and prices, add it to `src/data/prices.json`; `""` means "Price on Request".
6. `npm run build`. Sitemap, canonical, schema and dates are made automatically. The build stops if a link, image or SEO field is missing.

## Change a price or SEO text
Edit `src/data/prices.json` (whole rupees, `5500000`) or `src/data/pages.json`, then `npm run build` and upload `out` again.
`npm run currency:update` refreshes the spare exchange rates used when the live rate service is down.

## Checks
Every build writes `reports/` (open `reports/seo-audit.html`). Single checks: `npm run seo:links`, `seo:sitemap`, `seo:metadata`, `seo:canonical`, `seo:schema`, `seo:hreflang`, `seo:assets`, `seo:pages`, `seo:duplicates`.

## Decisions that differ from the brief
- **Addresses end in a slash** (`/products/`, `trailingSlash: true`), as chosen by the client. `.htaccess` redirects the old `.html` addresses (301).
- **Blog and enquiry form use small PHP files.** Blogs come from the blog panel without a new build, and a static page cannot send e-mail. GoDaddy cPanel runs PHP; no Node.js or database is needed.
- **No Tailwind.** Its class names (`container`, `collapse`) clash with the existing design's Bootstrap classes and would change the layout.
- **Only English is published.** The other nine languages are listed in `languages.json` but have no pages until real translations exist. Hreflang is written only when a second language is published.
- **No country or industry pages.** There is no verified content for them yet.
- **Page text stays as HTML files**, so the existing design is reproduced exactly.
- `scripts/import-html.mjs` made the first copy from the old site. Do not run it again: it overwrites the page text.
