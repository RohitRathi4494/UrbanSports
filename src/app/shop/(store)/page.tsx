import type { Metadata } from 'next';
import Link from 'next/link';
import Goods from '@/components/shop/Goods';
import Search from '@/components/shop/Search';
import ShopHero from '@/components/site/ShopHero';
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
      <ShopHero shop="shop" alt="Cricket bats, a kit bag, batting gloves, a helmet and a ball" title="Gear for your next match">
        <p>Bats, balls, pads, gloves, helmets and bags. Free delivery on orders of {formatPrice(delivery.freeAbove)} or more.</p>
        <Search />
      </ShopHero>
      <div className="in pad">
        <nav aria-label="Categories"><ul className="cats">
          {stocked.map((c) => <li key={c.id}><Link href={`/shop/category/${c.slug}`}>{c.name} <span>{c.count}</span></Link></li>)}
        </ul></nav>
        <div className="between"><h2 className="h2">In the shop now</h2><Link className="plain" href="/shop/products">See everything</Link></div>
        {items.length ? <Goods items={items} /> : <p>The first products are being added. Message us for what you need.</p>}
      </div>
      <section className="lime"><div className="in pad two">
        <h2 className="h2">Looking for a particular bat?</h2>
        <div><p style={{ marginBottom: 20 }}>Tell us the brand, size and budget. We also customise gear for teams.</p>
          <a className="btn" href={messageLink('Hi Urban Sports, I am looking for: ', 'Gear enquiry')}>Ask on {chatApp}</a></div>
      </div></section>
    </>
  );
}
