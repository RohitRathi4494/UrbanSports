import type { CSSProperties, ReactNode } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';
import Footer, { NextDoor } from './Footer';
import Header from './Header';

/** The inside of a shop: its picture, its colour, then the shops next door. */
export default function Room({ shop, image, alt, at, btn, btnInk, children }: { shop: ShopId; image: string; alt: string; at: string; btn: string; btnInk: string; children: ReactNode }) {
  const s = SHOPS[shopIndex(shop)];
  return (
    <div className="site">
      <Header inside={shop} />
      <main id="main" className="room" style={{ '--bg': s.bg, '--ink': s.ink, '--btn': btn, '--btn-ink': btnInk } as CSSProperties}>
        <img className="room-pic" src={image} alt={alt} fetchPriority="high" style={{ objectPosition: at }} />
        <div className="in pad">{children}</div>
      </main>
      <NextDoor inside={shop} />
      <Footer />
    </div>
  );
}
