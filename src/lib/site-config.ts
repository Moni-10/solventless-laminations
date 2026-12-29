import site from '@/data/site.json';

export const siteConfig = {
  ...site,
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-M69LTMC6',
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || 'hyB4JKcMLMqEkaMDcQznjbmPOHU-Uc5bxFx0fM9c2C4',
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || 'ABC542CEAA8D39AB3DE7CE42D3A31179',
};
