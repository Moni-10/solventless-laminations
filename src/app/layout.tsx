import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import cssFiles from '@/lib/css-files.json';
import Analytics from '@/components/seo/Analytics';
import { CONSENT_DEFAULTS, GTAG_START } from '@/lib/google-tag';
import { siteConfig } from '@/lib/site-config';

/* Development: the separate files. Live site: the one small file that scripts/build-css.mjs makes from them. */
const CSS = process.env.NODE_ENV === 'production'
  ? [`site.css?v=${createHash('sha256').update(readFileSync('public/css/site.css')).digest('hex').slice(0, 10)}`]
  : cssFiles;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // No rel=author/publisher links: SEO tools then show this name instead of a URL
  authors: [{ name: 'MMW Machine' }],
  creator: 'MMW Machine',
  publisher: 'MMW Machine',
  icons: { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/img/favicon-192.png', type: 'image/png', sizes: '192x192' }], apple: '/img/apple-touch-icon.png' },
  verification: {
    google: siteConfig.googleVerification || undefined,
    other: siteConfig.bingVerification ? { 'msvalidate.01': siteConfig.bingVerification } : undefined,
  },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {(siteConfig.gtmId || siteConfig.gaId) && <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS }} />}
        {siteConfig.gtmId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${siteConfig.gtmId}`} />
            <script dangerouslySetInnerHTML={{ __html: GTAG_START }} />
          </>
        )}
        {['R', 'M', 'B'].map((w) => <link key={w} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={`/fonts/OPPOSans-${w}.woff2`} />)}
        {CSS.map((f) => <link key={f} rel="stylesheet" href={`/css/${f}`} />)}
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
