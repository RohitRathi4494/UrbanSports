import type { ReactNode } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';
import ShopPhoto from './ShopPhoto';

export default function ShopHero({ shop, alt, title, children }: { shop: ShopId; alt: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className={`hero ${SHOPS[shopIndex(shop)].tone}`}>
      <div className="hero-text"><h1 className="h1">{title}</h1>{children}</div>
      <div className="hero-photo"><ShopPhoto shop={shop} alt={alt} eager /></div>
    </section>
  );
}
