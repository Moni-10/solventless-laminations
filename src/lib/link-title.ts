import pages from '@/data/pages.json';

const NAMES: Record<string, string> = {
  '/': 'Mohindra Mechanical Works - Home', '/about/': 'About Mohindra Mechanical Works', '/products/': 'All Lamination Machines',
  '/contact/': 'Contact Mohindra Mechanical Works', '/blog/': 'Mohindra Mechanical Works Blog', '/sitemap/': 'Website Sitemap',
  '/privacy-policy/': 'Privacy Policy', '/term-condition/': 'Terms and Conditions', '/disclaimer/': 'Website Disclaimer',
  '/solvent-free-lamination-machine-india/': 'Solvent Free Lamination Machine India',
};
const OUTSIDE: [RegExp, string][] = [
  [/^tel:/, 'Call Mohindra Mechanical Works'], [/^mailto:/, 'Email Mohindra Mechanical Works'], [/^https:\/\/wa\.me\//, 'WhatsApp Mohindra Mechanical Works'],
  [/^viber:/, 'Viber Mohindra Mechanical Works'], [/line\.me\//, 'LINE Mohindra Mechanical Works'], [/^https:\/\/t\.me\//, 'Telegram Mohindra Mechanical Works'],
  [/instagram\.com/, 'Mohindra Mechanical Works on Instagram'], [/facebook\.com/, 'Mohindra Mechanical Works on Facebook'],
  [/youtube\.com|youtu\.be/, 'Mohindra Mechanical Works on YouTube'], [/linkedin\.com/, 'Mohindra Mechanical Works on LinkedIn'],
  [/google\.[a-z.]+\/maps|maps\.google/, 'Open the factory location in Google Maps'], [/\.mp4/, 'Watch the lamination machine video'],
];
/** Title of a link: the name of the page it opens. Links to the contact page that ask for a price say so. */
export function linkTitle(href: string, text = ''): string {
  const path = href.split(/[?#]/)[0];
  if (path === '/contact/' && /enqui|quot|price/i.test(text)) return 'Send an enquiry to Mohindra Mechanical Works';
  return NAMES[path] ?? pages.find((p) => p.name && path === `/${p.slug}/`)?.name
    ?? OUTSIDE.find(([test]) => test.test(href))?.[1] ?? (text.replace(/\s+/g, ' ').trim() || 'Mohindra Mechanical Works');
}
