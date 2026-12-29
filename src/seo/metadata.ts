import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import type { PageData } from '@/types/page';
import { absoluteUrl, canonical } from './canonical';
import { languageAlternates } from './hreflang';

export function pageMetadata(page: PageData): Metadata {
  const url = canonical(page.slug);
  const description = page.description || undefined;
  const images = [{ url: absoluteUrl(page.image), alt: page.name ?? siteConfig.name }];
  // Next.js marks the 404 page noindex itself
  if (!page.indexable) return { title: page.title, description, robots: page.type === 'error' ? undefined : { index: false, follow: true } };
  return {
    title: page.title,
    description,
    keywords: page.keywords.length ? page.keywords : undefined,
    alternates: { canonical: url, languages: languageAlternates(page.slug) },
    robots: { index: true, follow: true, 'max-image-preview': 'large', ...(page.type === 'home' ? { 'max-snippet': -1, 'max-video-preview': -1 } : {}) },
    openGraph: { type: 'website', url, title: page.title, description: page.ogDescription ?? description, siteName: siteConfig.name, locale: 'en_IN', images },
    twitter: { card: 'summary_large_image', title: page.title, description, images: images.map((i) => i.url) },
  };
}
