export type PageType = 'home' | 'page' | 'collection' | 'main-product' | 'category-product' | 'sub-product' | 'error';
export interface Crumb { name: string; href?: string }
export interface PageData {
  slug: string; type: PageType; published: boolean; indexable: boolean;
  title: string; description: string; ogDescription?: string; keywords: string[];
  name?: string; breadcrumbs: Crumb[]; image: string; dateModified: string;
}
