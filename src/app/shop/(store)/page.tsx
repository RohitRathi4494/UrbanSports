import type { Metadata } from 'next';
import Link from 'next/link';
import Goods from '@/components/shop/Goods';
import Search from '@/components/shop/Search';
import { getCategories, getDelivery, getItems } from '@/lib/catalog';
import { messageLink, chatApp } from '@/lib/site';
import { formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Cricket gear shop', description: 'Cricket bats, balls, pads, gloves, helmets and kit bags from Urban Sports Studio in Gurugram.', alternates: { canonical: '/shop' } };

export default async function ShopPage() {
  const [categories, items, delivery] = await Promise.all([getCategories(), getItems({ featured: true, limit: 8 }), getDelivery()]);
  const stocked = categories.filter((c) => c.count > 0);
  return (
    <>
      <img className="room-pic" src="/gali/shop.webp" fetchPriority="high" alt="Inside the shop: bats, balls, helmets and a kit bag" style={{ objectPosition: '50% 100%' }} />
      <div className="in pad">
        <h1 className="h1">Bats, balls and everything between</h1>
        <p style={{ margin: '16px 0 26px' }}>Free delivery on orders of {formatPrice(delivery.freeAbove)} or more.</p>
        <Search />
        <ul className="cats" style={{ marginTop: 40 }}>
          {stocked.map((c) => <li key={c.id}><Link href={`/shop/category/${c.slug}`}><span className="y">{c.name}</span><span style={{ fontWeight: 700 }}>{c.count}</span></Link></li>)}
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, margin: '64px 0 24px' }}>
          <h2 className="h2">On the counter</h2>
          <Link className="plain" href="/shop/products">See everything</Link>
        </div>
        {items.length ? <Goods items={items} /> : <p>The shelves are being filled.</p>}
      </div>
      <section style={{ background: 'var(--maroon)', color: 'var(--cream)' }}><div className="in pad two">
        <h2 className="h2">Can&apos;t find your bat?</h2>
        <div><p style={{ marginBottom: 20 }}>Tell us the brand, size and budget. We also customise gear for teams.</p>
          <a className="btn" style={{ background: 'var(--mustard)', color: 'var(--maroon)' }} href={messageLink('Hi Urban Sports, I am looking for: ', 'Gear enquiry')}>Ask on {chatApp}</a></div>
      </div></section>
    </>
  );
}
