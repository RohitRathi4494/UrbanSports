'use client';

import { useState } from 'react';
import { SHOPS } from '@/lib/site';
import ShopLink from './ShopLink';
import ShopPhoto from './ShopPhoto';

/** Four ways in. Pointing at one widens it, and its name widens with it. */
export default function Panels() {
  const [open, setOpen] = useState(1);
  return (
    <ul className="panels" aria-label="What we do">
      {SHOPS.map((s, i) => (
        <li key={s.id} className={i === open ? 'open' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }} onFocus={() => setOpen(i)}>
          <ShopLink shop={s.id}>
            <span className="panel-photo"><ShopPhoto shop={s.id} alt="" eager /></span>
            <span className="panel-name"><b>{s.name}</b><span>{s.line}</span></span>
          </ShopLink>
        </li>
      ))}
    </ul>
  );
}
