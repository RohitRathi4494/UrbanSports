import type { ReactNode } from 'react';
import type { ShopId } from '@/lib/site';
import Footer, { NextDoor } from './Footer';
import Header from './Header';

export default function Room({ shop, children }: { shop: ShopId; children: ReactNode }) {
  return (
    <div className="site">
      <Header inside={shop} />
      <main id="main" style={{ viewTransitionName: `page-${shop}` }}>{children}</main>
      <NextDoor inside={shop} />
      <Footer />
    </div>
  );
}
