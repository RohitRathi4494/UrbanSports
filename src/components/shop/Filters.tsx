'use client';

import { useRef } from 'react';

/** Plain form, so it works before the page's script loads. Changing a menu submits it. */
export default function Filters({ brands, value }: { brands: string[]; value: { q?: string; brand?: string; sort?: string; stock?: boolean } }) {
  const form = useRef<HTMLFormElement>(null);
  const send = () => form.current?.requestSubmit();
  return (
    <form ref={form} className="fields" style={{ margin: '28px 0 36px', alignItems: 'end' }}>
      {value.q && <input type="hidden" name="q" value={value.q} />}
      {brands.length > 1 && <label className="field">Brand<select name="brand" defaultValue={value.brand ?? ''} onChange={send}><option value="">All brands</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></label>}
      <label className="field">Sort by<select name="sort" defaultValue={value.sort ?? 'newest'} onChange={send}><option value="newest">Newest</option><option value="price_asc">Price, low to high</option><option value="price_desc">Price, high to low</option><option value="name">Name</option></select></label>
      <label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 52, fontWeight: 700 }}><input type="checkbox" name="stock" value="1" defaultChecked={value.stock} onChange={send} style={{ width: 24, height: 24, accentColor: '#131a3a' }} />In stock only</label>
      <noscript><button className="btn">Show</button></noscript>
    </form>
  );
}
