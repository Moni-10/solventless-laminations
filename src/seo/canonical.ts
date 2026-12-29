import { pagePath } from '@/lib/routes';
import { siteConfig } from '@/lib/site-config';

export const absoluteUrl = (path: string) => siteConfig.url + (path.startsWith('/') ? path : `/${path}`);
export const canonical = (slug: string) => absoluteUrl(pagePath(slug));
