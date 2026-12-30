import Link from 'next/link';
import { business, contact, SHOPS, type ShopId } from '@/lib/site';
import Gap from './Gap';
import { ShopLink } from './Shutter';

export function NextDoor({ inside }: { inside: ShopId }) {
  return (
    <nav className="next" aria-label="Next door"><div className="in" style={{ paddingBlock: '36px 44px' }}>
      <h2 className="h3">Next door</h2>
      <div className="next-links">
        {SHOPS.filter((s) => s.id !== inside).map((s) => (
          <ShopLink key={s.id} shop={s.id} className="btn" style={{ background: s.bg, color: s.ink }}>{s.name}</ShopLink>
        ))}
      </div>
    </div></nav>
  );
}

export default function Footer() {
  return (
    <footer className="foot"><div className="in" style={{ paddingBlock: 32, display: 'flex', flexWrap: 'wrap', gap: '14px 48px', justifyContent: 'space-between' }}>
      <div>
        <p style={{ paddingBlock: 8 }}>{business.legalName || 'Urban Sports Studio'}, {contact.city}<Gap show={!business.legalName}>legal business name</Gap></p>
        {business.gstin && <p>GSTIN {business.gstin}</p>}
      </div>
      <nav aria-label="Policies">
        <Link href="/policies/shipping">Shipping</Link>
        <Link href="/policies/refunds">Refunds</Link>
        <Link href="/policies/terms">Terms</Link>
        <Link href="/policies/privacy">Privacy</Link>
        <Link href="/policies/help">Help and complaints</Link>
      </nav>
    </div></footer>
  );
}
