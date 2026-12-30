import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Totals from '@/components/shop/Totals';
import getDb from '@/lib/db';
import { chatApp, messageLink } from '@/lib/site';
import { formatPrice, type OrderItem } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Your order', robots: { index: false }, referrer: 'no-referrer' };

const STATUS: Record<string, string> = {
  pending: 'Waiting for us to confirm', confirmed: 'Confirmed', packed: 'Packed', shipped: 'On its way', delivered: 'Delivered', cancelled: 'Cancelled',
};

export default async function OrderPage({ params }: PageProps<'/shop/order/[id]'>) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound(); // the long private id only, never the short order number
  const o = (await getDb().prepare('SELECT * FROM orders WHERE id = ?').get(id)) as Record<string, string | number> | undefined;
  if (!o) notFound();
  const items = JSON.parse(String(o.items)) as OrderItem[];
  const a = JSON.parse(String(o.shipping_address)) as Record<string, string>;
  const text = [`Hi Urban Sports, I placed order ${o.order_number}.`, ...items.map((i) => `${i.name} x ${i.quantity}`), `Total ${formatPrice(Number(o.total))}`, `${o.customer_name}, ${a.city} ${a.pincode}`].join('\n');
  const fresh = o.fulfillment_status === 'pending';
  return (
    <div className="in pad">
      <h1 className="h2">{fresh ? 'One step left' : STATUS[String(o.fulfillment_status)]}</h1>
      {fresh && <><p style={{ margin: '14px 0 22px', maxWidth: 560 }}>We have your order. Send it to us on {chatApp} too, so we can confirm delivery and payment in the same chat.</p>
        <a className="btn" href={messageLink(text, `Order ${o.order_number}`)}>Send order on {chatApp}</a></>}
      <div className="split" style={{ marginTop: 48 }}>
        <div>
          <h2 className="h3" style={{ marginBottom: 14 }}>Order {o.order_number}</h2>
          <ul className="rules">{items.map((i) => <li key={i.product_id} style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}><span>{i.name}{"\u00a0×\u00a0"}{i.quantity}</span><b>{formatPrice(i.price * i.quantity)}</b></li>)}</ul>
          <div style={{ marginTop: 14 }}><Totals of={{ subtotal: Number(o.subtotal), delivery: Number(o.delivery_charge), discount: Number(o.discount), total: Number(o.total), promo: String(o.promo_code ?? '') }} /></div>
        </div>
        <div>
          <h2 className="h3" style={{ marginBottom: 14 }}>Going to</h2>
          <address style={{ fontStyle: 'normal' }}>{o.customer_name}<br />{a.address}<br />{a.city}, {a.state} {a.pincode}</address>
          <p style={{ marginTop: 14 }}>Save this page to check your order later. Anyone with the link can see it.</p>
          <Link className="plain" href="/shop">Back to the shop</Link>
        </div>
      </div>
    </div>
  );
}
