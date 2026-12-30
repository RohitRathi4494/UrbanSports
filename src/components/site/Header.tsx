'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { chatApp, messageLink, SHOPS, type ShopId } from '@/lib/site';
import Logo from './Logo';
import ShopLink from './ShopLink';

/** Home links jump to sections. Inside a shop the links go to the other shops. */
export default function Header({ inside, sections, end }: { inside?: ShopId; sections?: [string, string][]; end?: ReactNode }) {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [menu]);

  const items = sections
    ? sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)
    : SHOPS.map((s) => <ShopLink key={s.id} shop={s.id} aria-current={s.id === inside ? 'page' : undefined}>{s.name}</ShopLink>);

  return (
    <header className="top" style={{ viewTransitionName: 'site-header' }}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="top-row">
        <Link href="/" className="brand" aria-label="Urban Sports, home"><Logo /></Link>
        <nav className="links" aria-label="Main">{items}</nav>
        {end ?? <a className="btn small" href={messageLink('Hi Urban Sports, ')}>{chatApp === 'WhatsApp' ? 'WhatsApp' : 'Email us'}</a>}
        <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </div>
      {menu && <nav id="menu" className="drop" aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); }}>{!sections && <Link href="/">Home</Link>}{items}</nav>}
    </header>
  );
}
