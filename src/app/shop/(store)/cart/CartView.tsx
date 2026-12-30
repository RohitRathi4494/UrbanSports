'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Quantity } from '@/components/shop/AddToCart';
import Photo from '@/components/shop/Photo';
import Totals from '@/components/shop/Totals';
import { useCart } from '@/lib/store';
import { useQuote } from '@/lib/use-quote';
import { formatPrice } from '@/lib/utils';

export default function CartView() {
  const { ready, items, promo, quote, error } = useQuote();
  const setQuantity = useCart((s) => s.setQuantity);
  const setPromo = useCart((s) => s.setPromo);
  const [code, setCode] = useState('');

  if (!ready) return <div className="in pad"><h1 className="h2">Your cart</h1></div>;
  if (!items.length) return <div className="in pad"><h1 className="h2">Your cart is empty</h1><Link className="btn" href="/shop" style={{ marginTop: 24 }}>Go to the shop</Link></div>;
  const line = (id: string) => quote?.lines.find((l) => l.product_id === id);

  return (
    <div className="in pad">
      <h1 className="h2" style={{ marginBottom: 28 }}>Your cart</h1>
      <div className="split">
        <div>
          {items.map((i) => {
            const now = line(i.product_id);
            const price = now?.price ?? i.price;
            return (
              <div className="cart-line" key={i.product_id}>
                <Photo src={i.image} name={i.name} category={i.category} width={200} />
                <div>
                  <Link href={`/shop/product/${i.slug}`} style={{ fontWeight: 700 }}>{i.name}</Link>
                  <p className="price">{formatPrice(price * i.quantity)}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', alignItems: 'center', marginTop: 6 }}>
                    <Quantity value={i.quantity} max={now?.stock ?? 200} name={i.name} onChange={(n) => setQuantity(i.product_id, n)} />
                    <button type="button" className="plain" onClick={() => setQuantity(i.product_id, 0)}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'grid', gap: 20 }}>
          {error && <p className="note" role="alert">{error}</p>}
          {quote?.problems.map((p) => <p className="note" role="alert" key={p}>{p}</p>)}
          {quote && <Totals of={quote} />}
          {quote && quote.delivery > 0 && <p>Add {formatPrice(quote.freeAbove - quote.subtotal)} more for free delivery.</p>}
          <form onSubmit={(e) => { e.preventDefault(); setPromo(code.trim().toUpperCase()); }} style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <label className="field" style={{ flex: 1, minWidth: 0 }}>Promo code<input value={code} onChange={(e) => setCode(e.target.value)} maxLength={40} autoCapitalize="characters" autoComplete="off" /></label>
            <button className="btn">Apply</button>
          </form>
          {promo && quote && <p role="status">{quote.promo ? `${quote.promo} applied.` : quote.promoMessage} <button type="button" className="plain" onClick={() => { setPromo(''); setCode(''); }}>Remove code</button></p>}
          {quote && !quote.problems.length ? <Link className="btn" href="/shop/checkout">Check out</Link> : <button type="button" className="btn" disabled>Check out</button>}
        </div>
      </div>
    </div>
  );
}
