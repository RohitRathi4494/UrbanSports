import type { MetadataRoute } from 'next';
import { getCategories, getItems } from '@/lib/catalog';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/shop', '/shop/products', '/sportswear', '/auction-house', '/policies/shipping', '/policies/refunds', '/policies/terms', '/policies/privacy', '/policies/help'];
  try {
    const [categories, items] = await Promise.all([getCategories(), getItems({ limit: 5000 })]);
    pages.push(...categories.filter((c) => c.count).map((c) => `/shop/category/${c.slug}`), ...items.map((i) => `/shop/product/${i.slug}`));
  } catch (error) { console.error('Sitemap without products:', error); }
  return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
