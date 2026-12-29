/* src/data/pages.json is the one list of pages. The page templates, canonicals, sitemaps and checks all read it. */
import data from '@/data/pages.json';
import type { PageData } from '@/types/page';

export const pages = (data as PageData[]).filter((p) => p.published);
export const pagePath = (slug: string) => (slug === 'index' ? '/' : `/${slug}/`);
export const isProduct = (p: PageData) => p.type.endsWith('-product');
export function getPage(slug: string): PageData {
  const page = pages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Page "${slug}" is not in src/data/pages.json`);
  return page;
}
