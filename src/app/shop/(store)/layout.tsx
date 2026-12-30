import Footer, { NextDoor } from '@/components/site/Footer';
import Header from '@/components/site/Header';
import Page from '@/components/site/Page';
import CartLink from '@/components/shop/CartLink';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Header inside="shop" end={<CartLink />} />
      <Page><main id="main" className="store">{children}</main></Page>
      <NextDoor inside="shop" />
      <Footer />
    </div>
  );
}
