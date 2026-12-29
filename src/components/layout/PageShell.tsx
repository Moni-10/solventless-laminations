import CurrencySelector from '@/components/currency/CurrencySelector';
import { getContent } from '@/lib/content';
import { pageSchema } from '@/seo/schemas';
import type { PageData } from '@/types/page';
import Footer from './Footer';
import Header from './Header';
import SiteScripts from './SiteScripts';
import SideContacts from './SideContacts';

export default function PageShell({ page }: { page: PageData }) {
  const html = getContent(page.slug);
  const bare = page.slug === 'thank-you'; // no header and footer
  return (
    <>
      {page.indexable && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSchema(page) }} />}
      {!bare && <Header />}
      <main dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
      {!bare && <Footer />}
      <SideContacts />
      <SiteScripts prices={page.type !== 'page' && page.type !== 'error'} search={page.slug === 'products'} />
      {html.includes('id="lam-currency"') && <CurrencySelector />}
    </>
  );
}
