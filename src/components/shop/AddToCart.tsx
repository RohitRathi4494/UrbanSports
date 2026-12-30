'use client';

import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useCart, type CartItem } from '@/lib/store';

export function Quantity({ value, max, onChange, name }: { value: number; max: number; onChange: (n: number) => void; name: string }) {
  return (
    <span className="qty" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" aria-label="One less" onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}

export default function AddToCart({ item, stock, full }: { item: Omit<CartItem, 'quantity'>; stock: number; full?: boolean }) {
  const [n, setN] = useState(1);
  const add = useCart((s) => s.add);
  const has = useCart((s) => s.items.find((i) => i.product_id === item.product_id)?.quantity ?? 0);
  if (stock < 1) return <button type="button" className="btn small" disabled>Out of stock</button>;

  const put = (quantity: number) => {
    if (has + quantity > stock) { toast.error(has ? `You already have ${has} in your cart. Only ${stock} left.` : `Only ${stock} left.`); return; }
    add(item, quantity);
    toast((t) => <span>In your cart. <Link href="/shop/cart" onClick={() => toast.dismiss(t.id)} style={{ textDecoration: 'underline', color: '#c1f44f' }}>Open cart</Link></span>);
  };
  if (!full) return <button type="button" className="btn small" onClick={() => put(1)} aria-label={`Add ${item.name} to cart`}>Add to cart</button>;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Quantity value={n} max={stock} name={item.name} onChange={(v) => setN(Math.max(1, v))} />
      <button type="button" className="btn" onClick={() => put(n)}>Add to cart</button>
    </div>
  );
}
