import company from '@/data/company.json';
import written from '@/data/page-schema.json';
import { machineKey, priceRows } from '@/lib/prices';
import { isProduct, pages } from '@/lib/routes';
import { siteConfig } from '@/lib/site-config';
import type { PageData } from '@/types/page';
import { absoluteUrl, canonical } from '../canonical';

type Node = Record<string, unknown>;
const ORG = `${siteConfig.url}/#organization`;
const SITE = `${siteConfig.url}/#website`;

const organization = (): Node => ({
  '@type': 'Organization', '@id': ORG, name: company.name, url: `${siteConfig.url}/`, logo: absoluteUrl(company.logo),
  email: company.email, telephone: company.phone, sameAs: company.sameAs,
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: company.phone, email: company.email },
});
const website = (): Node => ({ '@type': 'WebSite', '@id': SITE, url: `${siteConfig.url}/`, name: company.name, publisher: { '@id': ORG }, inLanguage: 'en' });

function webPage(page: PageData): Node {
  const type = page.slug === 'contact' ? 'ContactPage' : page.slug === 'about' ? 'AboutPage' : page.type === 'collection' ? 'CollectionPage' : 'WebPage';
  const url = canonical(page.slug);
  return {
    '@type': type, '@id': `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: { '@id': SITE }, author: { '@id': ORG }, publisher: { '@id': ORG }, inLanguage: 'en', dateModified: page.dateModified,
    ...(page.breadcrumbs.length > 1 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(isProduct(page) ? { mainEntity: { '@id': `${url}#product` } } : {}),
  };
}
const breadcrumb = (page: PageData): Node => ({
  '@type': 'BreadcrumbList', '@id': `${canonical(page.slug)}#breadcrumb`,
  itemListElement: page.breadcrumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.href ? absoluteUrl(c.href) : canonical(page.slug) })),
});

/** Only facts shown on the page. The price range is added only where INR prices are shown publicly. No ratings, stock or SKU: none are known. */
function product(page: PageData): Node {
  const url = canonical(page.slug);
  const shown = page.type === 'sub-product' ? [] : priceRows(machineKey(page.name ?? ''));
  const amounts = shown.map((r) => r.amount);
  return {
    '@type': 'Product', '@id': `${url}#product`, name: page.name, description: page.description, url, image: [absoluteUrl(page.image)],
    brand: { '@type': 'Brand', name: company.name }, manufacturer: { '@id': ORG },
    ...(amounts.length ? { offers: { '@type': 'AggregateOffer', url, priceCurrency: 'INR', lowPrice: Math.min(...amounts), highPrice: Math.max(...amounts), offerCount: amounts.length, seller: { '@id': ORG } } } : {}),
  };
}
const machineList = (): Node => ({
  '@type': 'ItemList', name: 'Lamination machines',
  itemListElement: pages.filter(isProduct).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: canonical(p.slug) })),
});

/** Home, about, products and contact use the schema written by the owner in data/page-schema.json. Added here: the logo, and the company and website entries where a page only refers to them. */
function writtenSchema(slug: string): Node[] | undefined {
  const all = written as Record<string, Node[]>;
  if (!all[slug]) return undefined;
  const ids = new Set(all[slug].map((n) => n['@id']));
  const shared = all.index.filter((n) => (n['@id'] === ORG || n['@id'] === SITE) && !ids.has(n['@id']));
  return [...all[slug], ...shared].map((n) => (n['@id'] === ORG ? { ...n, logo: absoluteUrl(company.logo) } : n));
}

function builtSchema(page: PageData): Node[] {
  const graph = [organization(), website(), webPage(page)];
  if (page.breadcrumbs.length > 1) graph.push(breadcrumb(page));
  if (isProduct(page)) graph.push(product(page));
  if (page.type === 'collection') graph.push(machineList());
  return graph;
}

export function pageSchema(page: PageData): string {
  const graph = writtenSchema(page.slug) ?? builtSchema(page);
  // "<" is escaped so no text can close the script tag
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
