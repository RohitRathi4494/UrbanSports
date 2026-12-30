import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCart from '@/components/shop/AddToCart';
import Gallery from '@/components/shop/Gallery';
import Goods, { cartItem, Price } from '@/components/shop/Goods';
import { getDelivery, getItem, getItems } from '@/lib/catalog';
import { chatApp, messageLink, SITE_URL } from '@/lib/site';
import { calculateDiscount, formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';
type Props = PageProps<'/shop/product/[slug]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getItem(slug);
  if (!p) return {};
  const description = p.metaDescription || `${p.name} for ${formatPrice(p.price)} at Urban Sports Studio.`;
  return { title: p.name, description, alternates: { canonical: `/shop/product/${p.slug}` }, openGraph: { title: p.name, description, ...(p.images[0] && { images: [p.images[0]] }) } };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [p, delivery] = await Promise.all([getItem(slug), getDelivery()]);
  if (!p) notFound();
  const others = p.categorySlug ? (await getItems({ category: p.categorySlug, limit: 5 })).filter((i) => i.id !== p.id).slice(0, 4) : [];
  const url = `${SITE_URL}/shop/product/${p.slug}`;
  const off = calculateDiscount(p.mrp, p.price);
  const schema = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, ...(p.images.length && { image: p.images }), ...(p.sku && { sku: p.sku }), ...(p.brand && { brand: { '@type': 'Brand', name: p.brand } }),
    offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: p.price, availability: `https://schema.org/${p.stock > 0 ? 'InStock' : 'OutOfStock'}` },
  };
  return (
    <div className="in pad">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      {p.categorySlug && <Link className="plain" href={`/shop/category/${p.categorySlug}`}>{p.category}</Link>}
      <div className="split" style={{ marginTop: 12 }}>
        <Gallery images={p.images} name={p.name} category={p.category} />
        <div style={{ display: 'grid', gap: 18, justifyItems: 'start' }}>
          <h1 className="h3">{p.name}</h1>
          <div><Price item={p} />{off > 0 && <p>{off}% off MRP. Price includes taxes.</p>}</div>
          {p.stock > 0 && p.stock <= 5 && <p className="note">Only {p.stock} left</p>}
          <AddToCart item={cartItem(p)} stock={p.stock} full />
          <a className="btn line" href={messageLink(`Hi Urban Sports, is this available? ${p.name}, ${formatPrice(p.price)}. ${url}`, p.name)}>Ask about it on {chatApp}</a>
          <p>{p.price >= delivery.freeAbove ? 'Free delivery on this item.' : `Delivery ${formatPrice(delivery.charge)}, free on orders of ${formatPrice(delivery.freeAbove)} or more.`}</p>
          {p.features.length > 0 && <ul className="rules">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
        </div>
      </div>
      <div className="two" style={{ alignItems: 'flex-start', marginTop: 56 }}>
        {p.description && <div className="prose" dangerouslySetInnerHTML={{ __html: p.description }} />}
        {p.specs.length > 0 && <table className="spec"><tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>}
      </div>
      {others.length > 0 && <section style={{ marginTop: 72 }}><h2 className="h3" style={{ marginBottom: 24 }}>More in {p.category}</h2><Goods items={others} /></section>}
    </div>
  );
}
