import type { NextConfig } from 'next';

// Addresses end in a slash: /<slug>/ is exported as <slug>/index.html. Old .html addresses are redirected (public/.htaccess does it on the hosting).
const production = process.env.NODE_ENV === 'production';

const config: NextConfig = {
  ...(production ? { output: 'export' as const } : {
    async redirects() {
      return [
        { source: '/index.html', destination: '/', permanent: false },
        { source: '/:slug([a-z0-9-]+).html', destination: '/:slug/', permanent: false },
      ];
    },
  }),
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;
