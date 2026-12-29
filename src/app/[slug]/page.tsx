import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import { getPage, pages } from '@/lib/routes';
import { pageMetadata } from '@/seo/metadata';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => pages.filter((p) => p.type !== 'home' && p.type !== 'error').map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { return pageMetadata(getPage((await params).slug)); }
export default async function Page({ params }: Props) { return <PageShell page={getPage((await params).slug)} />; }
