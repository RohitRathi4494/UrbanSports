import Link from 'next/link';
import { business, contact, SHOPS, type ShopId } from '@/lib/site';
import Gap from './Gap';
import ShopLink from './ShopLink';

export function NextDoor({ inside }: { inside: ShopId }) {
  return (
    <nav className="next" aria-label="Also from Urban Sports"><div className="in" style={{ paddingBlock: 'clamp(48px, 7vw, 88px)' }}>
      <h2 className="h2">Also from Urban Sports</h2>
      <div className="next-links">
        {SHOPS.filter((s) => s.id !== inside).map((s) => (
          <ShopLink key={s.id} shop={s.id}><span className={`tile ${s.tone}`}><img src={`/cutouts/${s.id}.webp`} width={s.size[0]} height={s.size[1]} alt="" loading="lazy" /></span><b>{s.name}</b><span>{s.line}</span></ShopLink>
        ))}
      </div>
    </div></nav>
  );
}

export default function Footer() {
  return (
    <footer className="foot"><p className="giant" aria-hidden="true">Urban Sports</p><div className="in" style={{ paddingBlock: 48, display: 'flex', flexWrap: 'wrap', gap: '14px 48px', justifyContent: 'space-between' }}>
      <div>
        <img className="foot-logo" src="/logo.webp" width={465} height={365} alt="Urban Sports" loading="lazy" />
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
