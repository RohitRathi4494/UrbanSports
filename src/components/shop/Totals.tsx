import { formatPrice } from '@/lib/utils';

export default function Totals({ of: q }: { of: { subtotal: number; delivery: number; discount: number; total: number; promo?: string | null } }) {
  return (
    <dl className="sum">
      <div><dt>Items</dt><dd>{formatPrice(q.subtotal)}</dd></div>
      {q.discount > 0 && <div><dt>Discount {q.promo}</dt><dd>−{formatPrice(q.discount)}</dd></div>}
      <div><dt>Delivery</dt><dd>{q.delivery ? formatPrice(q.delivery) : 'Free'}</dd></div>
      <div className="tot"><dt>Total</dt><dd>{formatPrice(q.total)}</dd></div>
    </dl>
  );
}
