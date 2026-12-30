'use client';

import { useEffect, useState } from 'react';
import type { Quote } from './pricing';
import { useCart, useReady } from './store';

/** Asks the server for the real total of the current cart. */
export function useQuote() {
  const ready = useReady();
  const items = useCart((s) => s.items);
  const promo = useCart((s) => s.promo);
  const [again, setAgain] = useState(0);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!items.length) return;
    const stop = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch('/api/quote', { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: items.map(({ product_id, quantity }) => ({ product_id, quantity })), promo_code: promo }) });
        const data = await res.json();
        if (res.ok) { setQuote(data); setError(''); } else setError(data.error);
      } catch { if (!stop.signal.aborted) setError('Prices could not be loaded. Check your connection.'); }
    }, 150);
    return () => { clearTimeout(t); stop.abort(); };
  }, [items, promo, again]);

  return { ready, items, promo, quote, error, refresh: () => setAgain((n) => n + 1) };
}
