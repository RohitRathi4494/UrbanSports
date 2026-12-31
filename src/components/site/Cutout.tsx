import { ViewTransition } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';

/** A shop's cut-out photo. Home and shop page share the name, so it travels from one to the other. */
export function Cutout({ shop, alt }: { shop: ShopId; alt: string }) {
  const { size } = SHOPS[shopIndex(shop)];
  return (
    <ViewTransition name={`cutout-${shop}`} share="cutout" default="none">
      <img className="cutout" src={`/cutouts/${shop}.webp`} width={size[0]} height={size[1]} alt={alt} fetchPriority="high" draggable={false} />
    </ViewTransition>
  );
}

/** The flat colour behind it, which floods out to fill the top of the next page. */
export function Colour({ shop }: { shop: ShopId }) {
  return <ViewTransition name={`colour-${shop}`} share="colour" default="none"><span className={`colour ${SHOPS[shopIndex(shop)].tone}`} /></ViewTransition>;
}
