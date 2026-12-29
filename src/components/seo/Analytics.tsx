'use client';
import { useEffect } from 'react';
import { siteConfig } from '@/lib/site-config';

declare global { interface Window { dataLayer?: unknown[] } }
const { gaId, gtmId } = siteConfig;

/** Clicks and page views for Google. The tag itself and the cookie defaults are in the <head>: src/lib/google-tag.ts. Events carry only the page and the kind of click, never personal data. */
export default function Analytics() {
  useEffect(() => {
    if (!gaId && !gtmId) return;
    window.dataLayer = window.dataLayer || [];
    // gtag.js needs the arguments object itself, not an array
    const gtag: (...a: unknown[]) => void = function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
    const load = (src: string) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
    if (gaId) { if (!gtmId) gtag('js', new Date()); gtag('config', gaId); load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`); }
    const send = (name: string, value = '') => gtag('event', name, { value_label: value, page_path: location.pathname });
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (href.startsWith('https://wa.me/')) send('whatsapp_click');
      else if (href.startsWith('tel:')) send('phone_click');
      else if (href.startsWith('mailto:')) send('email_click');
      else if (a?.matches('.lam-enquire, .lam-btn-gold')) send('enquiry_click');
      else if (/\.pdf($|\?)/i.test(href)) send('catalogue_download');
    };
    const custom = (e: Event) => { const d = (e as CustomEvent<{ event: string; value: string }>).detail; send(d.event, d.value); };
    if (document.querySelector('.product-single-title')) send('product_view');
    document.addEventListener('click', click);
    document.addEventListener('mmw:track', custom);
    return () => { document.removeEventListener('click', click); document.removeEventListener('mmw:track', custom); };
  }, []);
  return null;
}
