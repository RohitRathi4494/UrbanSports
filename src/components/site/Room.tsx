import type { ReactNode } from 'react';
import type { ShopId } from '@/lib/site';
import Footer, { NextDoor } from './Footer';
import Header from './Header';
import Page from './Page';

export default function Room({ shop, children }: { shop: ShopId; children: ReactNode }) {
  return (
    <div className="site">
      <Header inside={shop} />
      <Page><main id="main">{children}</main></Page>
      <NextDoor inside={shop} />
      <Footer />
    </div>
  );
}
