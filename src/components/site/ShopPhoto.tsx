import { ViewTransition } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';

/** The same photo on the home page and inside the shop. Sharing a name lets one grow into the other. */
export default function ShopPhoto({ shop, alt, eager }: { shop: ShopId; alt: string; eager?: boolean }) {
  const s = SHOPS[shopIndex(shop)];
  return (
    <ViewTransition name={`photo-${shop}`} share="morph" default="none">
      <img className="shop-photo" src={s.photo} alt={alt} fetchPriority={eager ? 'high' : undefined} style={{ objectPosition: s.focus }} />
    </ViewTransition>
  );
}
