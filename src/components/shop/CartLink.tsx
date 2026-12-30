'use client';

import Link from 'next/link';
import { useCart, useReady } from '@/lib/store';

export default function CartLink() {
  const ready = useReady();
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const n = ready ? count : 0;
  return <Link className="btn small" href="/shop/cart" style={{ whiteSpace: 'nowrap' }}>Cart{n > 0 && ` (${n})`}</Link>;
}
