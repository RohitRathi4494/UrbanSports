'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';

const FALL = 430; // how long the shutter takes to fall, matches gali.css

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Walk = createContext<(shop: ShopId) => void>(() => {});

/** Pulls a shutter down over the page, changes the address behind it, then lifts it. */
export function ShutterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [face, setFace] = useState(0);
  const [down, setDown] = useState(false);
  const target = useRef<string | null>(null);

  const lift = useCallback(() => { target.current = null; setDown(false); }, []);

  const walk = useCallback((shop: ShopId) => {
    const { href } = SHOPS[shopIndex(shop)];
    if (target.current) return;
    if (shop === 'uscl') { window.location.assign(href); return; } // the league is its own website
    if (calm()) { router.push(href); return; }
    target.current = href;
    setFace(shopIndex(shop));
    setDown(true);
    setTimeout(() => router.push(href), FALL);
    setTimeout(() => { if (target.current === href) lift(); }, 5000); // never leave anyone behind a shut shutter
  }, [router, lift]);

  useEffect(() => {
    if (!target.current || pathname !== target.current) return;
    const t = setTimeout(lift, 120);
    return () => clearTimeout(t);
  }, [pathname, lift]);

  const shop = SHOPS[face];
  return (
    <Walk.Provider value={walk}>
      {children}
      <div aria-hidden="true" className={`shutter${down ? ' down' : ''}`} style={{ background: shop.bg, color: shop.ink }}><span>{shop.name}</span></div>
    </Walk.Provider>
  );
}

/** A normal link to a shop that also plays the shutter. New-tab clicks and no-JavaScript visits work as usual. */
export function ShopLink({ shop, children, ...rest }: { shop: ShopId; children: ReactNode; className?: string; style?: React.CSSProperties; 'aria-current'?: 'page' }) {
  const walk = useContext(Walk);
  const { href } = SHOPS[shopIndex(shop)];
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    walk(shop);
  };
  if (shop === 'uscl') return <a href={href} {...rest}>{children}</a>;
  return <Link href={href} onClick={onClick} {...rest}>{children}</Link>;
}
