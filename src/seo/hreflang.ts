import languages from '@/data/languages.json';
import { canonical } from './canonical';

/** hreflang is only written when a page exists in two or more published languages. Only English is published now.
    To add a language: publish real translations, set "published" in languages.json and add its pages' addresses here. */
export function languageAlternates(slug: string): Record<string, string> | undefined {
  const published = languages.filter((l) => l.published);
  if (published.length < 2) return undefined;
  throw new Error(`Add the translated address of "${slug}" for: ${published.map((l) => l.code).join(', ')} (${canonical(slug)})`);
}
