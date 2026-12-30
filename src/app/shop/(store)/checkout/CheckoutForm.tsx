'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import Totals from '@/components/shop/Totals';
import { chatApp } from '@/lib/site';
import { useCart } from '@/lib/store';
import { useQuote } from '@/lib/use-quote';
import { formatPrice } from '@/lib/utils';

const STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

export default function CheckoutForm() {
  const router = useRouter();
  const { ready, items, promo, quote, error, refresh } = useQuote();
  const clear = useCart((s) => s.clear);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [problem, setProblem] = useState('');

  if (!ready || done) return <div className="in pad"><h1 className="h2">{done ? 'Order placed' : 'Check out'}</h1></div>;
  if (!items.length) return <div className="in pad"><h1 className="h2">Your cart is empty</h1><Link className="btn" href="/shop" style={{ marginTop: 24 }}>Go to the shop</Link></div>;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || !quote) return;
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setSending(true); setProblem('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: f.name, customer_phone: f.phone, customer_email: f.email, website: f.website,
          shipping_address: { address: f.address, city: f.city, state: f.state, pincode: f.pincode },
          items: items.map(({ product_id, quantity }) => ({ product_id, quantity })), promo_code: promo, expected_total: quote.total,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setProblem(data.error); if (data.refresh) refresh(); setSending(false); return; }
      setDone(true);
      clear();
      router.push(`/shop/order/${data.id}`);
    } catch {
      setProblem('We could not reach the shop. Check your connection, then try again.');
      setSending(false);
    }
  };

  return (
    <div className="in pad">
      <h1 className="h2" style={{ marginBottom: 28 }}>Check out</h1>
      <form className="split" onSubmit={submit}>
        <div className="fields">
          <label className="field wide">Full name<input name="name" required maxLength={100} autoComplete="name" /></label>
          <label className="field">Mobile number<input name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="(\+?91[ \-]?|0)?[6-9][0-9 \-]{9,11}" title="A 10-digit Indian mobile number" /></label>
          <label className="field">Email (optional)<input name="email" type="email" autoComplete="email" /></label>
          <label className="field wide">House, street and area<input name="address" required maxLength={400} autoComplete="street-address" /></label>
          <label className="field">City<input name="city" required maxLength={80} autoComplete="address-level2" /></label>
          <label className="field">Pincode<input name="pincode" required inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} title="A 6-digit pincode" autoComplete="postal-code" /></label>
          <label className="field wide">State<select name="state" required defaultValue="" autoComplete="address-level1"><option value="" disabled>Choose a state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <div style={{ display: 'grid', gap: 20 }}>
          <ul className="rules">{(quote?.lines ?? []).map((l) => <li key={l.product_id} style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}><span>{l.name}{"\u00a0×\u00a0"}{l.quantity}</span><b>{formatPrice(l.price * l.quantity)}</b></li>)}</ul>
          {quote && <Totals of={quote} />}
          <p>You don&apos;t pay now. We confirm stock, delivery and payment with you on {chatApp === 'WhatsApp' ? 'WhatsApp' : 'the phone'} first.</p>
          {(problem || error || quote?.problems[0]) && <p className="note" role="alert">{problem || error || quote?.problems[0]}</p>}
          <button className="btn" disabled={sending || !quote || quote.problems.length > 0}>{sending ? 'Placing your order' : quote ? `Place order for ${formatPrice(quote.total)}` : 'Place order'}</button>
          <p style={{ fontSize: 16 }}>By ordering you accept our <Link href="/policies/terms" style={{ textDecoration: 'underline' }}>terms</Link> and <Link href="/policies/refunds" style={{ textDecoration: 'underline' }}>refund policy</Link>.</p>
        </div>
      </form>
    </div>
  );
}
