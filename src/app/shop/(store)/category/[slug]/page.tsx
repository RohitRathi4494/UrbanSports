import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Goods from '@/components/shop/Goods';
import { getCategories, getItems } from '@/lib/catalog';
import { chatApp, messageLink } from '@/lib/site';

export const dynamic = 'force-dynamic';
type Props = PageProps<'/shop/category/[slug]'>;
const find = async (slug: string) => (await getCategories()).find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await find(slug);
  return c ? { title: c.name, description: c.description || undefined, alternates: { canonical: `/shop/category/${slug}` } } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = await find(slug);
  if (!c) notFound();
  const items = await getItems({ category: slug });
  return (
    <div className="in pad">
      <Link className="plain" href="/shop">Shop</Link>
      <h1 className="h2" style={{ marginTop: 6 }}>{c.name}</h1>
      {c.description && <p style={{ margin: '12px 0 36px', maxWidth: 620 }}>{c.description}</p>}
      {items.length ? <Goods items={items} /> : <><p style={{ marginBottom: 20 }}>Nothing here right now. Ask us and we&apos;ll find it.</p><a className="btn" href={messageLink(`Hi Urban Sports, I am looking for ${c.name}: `, 'Gear enquiry')}>Ask on {chatApp}</a></>}
    </div>
  );
}
