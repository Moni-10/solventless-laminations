import PageShell from '@/components/layout/PageShell';
import { getPage } from '@/lib/routes';
import { pageMetadata } from '@/seo/metadata';

const page = getPage('index');
export const metadata = pageMetadata(page);
export default function Home() { return <PageShell page={page} />; }
