import PageShell from '@/components/layout/PageShell';
import { getPage } from '@/lib/routes';
import { pageMetadata } from '@/seo/metadata';

const page = getPage('404');
export const metadata = pageMetadata(page);
export default function NotFound() { return <PageShell page={page} />; }
