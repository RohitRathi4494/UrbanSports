import Footer, { NextDoor } from '@/components/gali/Footer';
import Header from '@/components/gali/Header';
import CartLink from '@/components/shop/CartLink';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Header inside="shop" end={<CartLink />} />
      <main id="main" className="room store">{children}</main>
      <NextDoor inside="shop" />
      <Footer />
    </div>
  );
}
