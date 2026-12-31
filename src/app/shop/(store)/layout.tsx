import Footer, { NextDoor } from '@/components/site/Footer';
import Header from '@/components/site/Header';
import CartLink from '@/components/shop/CartLink';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Header inside="shop" end={<CartLink />} />
      <main id="main" className="store" style={{ viewTransitionName: 'page-shop' }}>{children}</main>
      <NextDoor inside="shop" />
      <Footer />
    </div>
  );
}
