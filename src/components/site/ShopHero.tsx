import type { ReactNode } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';
import { Colour, Cutout } from './Cutout';

export default function ShopHero({ shop, alt, title, children }: { shop: ShopId; alt: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className={`hero on-${SHOPS[shopIndex(shop)].tone}`}>
      <Colour shop={shop} />
      <div className="hero-text"><h1 className="h1">{title}</h1>{children}</div>
      <div className="hero-photo"><Cutout shop={shop} alt={alt} /></div>
    </section>
  );
}
