import type { Metadata } from 'next';
import Link from 'next/link';
import Filters from '@/components/shop/Filters';
import Goods from '@/components/shop/Goods';
import Search from '@/components/shop/Search';
import { getBrands, getItems } from '@/lib/catalog';

export const metadata: Metadata = { title: 'All cricket gear', alternates: { canonical: '/shop/products' } };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function ProductsPage({ searchParams }: PageProps<'/shop/products'>) {
  const s = await searchParams;
  const filter = { q: one(s.q), brand: one(s.brand), sort: one(s.sort), stock: one(s.stock) === '1' };
  const [items, brands] = await Promise.all([getItems(filter), getBrands()]);
  return (
    <div className="in pad">
      <h1 className="h2">{filter.q ? `Results for “${filter.q}”` : 'Everything in the shop'}</h1>
      <div style={{ marginTop: 24 }}><Search q={filter.q} /></div>
      <Filters key={JSON.stringify(filter)} brands={brands} value={filter} />
      {items.length ? <Goods items={items} /> : <p>Nothing matches. <Link className="plain" href="/shop/products">Show everything</Link></p>}
    </div>
  );
}
