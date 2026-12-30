import { randomInt, randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import getDb, { transaction } from '@/lib/db';
import { requireAdmin } from '@/lib/admin-session';
import { fromTx, priceOrder, readItems } from '@/lib/pricing';
import { tooMany } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  try {
    const search = request.nextUrl.searchParams;
    const where: string[] = []; const args: string[] = [];
    for (const key of ['fulfillment_status', 'payment_status']) {
      const value = search.get(key);
      if (value) { where.push(`${key} = ?`); args.push(value); }
    }
    const rows = (await getDb().prepare(`SELECT * FROM orders ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC`).all(...args)) as Record<string, unknown>[];
    return NextResponse.json({
      orders: rows.map((o) => ({ ...o, shipping_address: JSON.parse(String(o.shipping_address || '{}')), items: JSON.parse(String(o.items || '[]')) })),
    });
  } catch (error) {
    console.error('Orders API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
// No 0/O or 1/I, so a number can be read out on a call. Random, so orders can't be counted or guessed.
const orderNumber = () => `US-${Array.from({ length: 6 }, () => '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[randomInt(32)]).join('')}`;

class OrderProblem extends Error {}

export async function POST(request: NextRequest) {
  if (tooMany(request, 'order', 10, 60 * 60_000)) {
    return NextResponse.json({ error: 'Too many orders from this connection. Please message us instead.' }, { status: 429 });
  }
  const body = await request.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ error: 'Failed to place order' }, { status: 400 }); // hidden field that only bots fill

  const name = text(body.customer_name, 100);
  const email = text(body.customer_email, 150);
  const digits = text(body.customer_phone, 20).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const a = body.shipping_address ?? {};
  const address = { address: text(a.address, 400), city: text(a.city, 80), state: text(a.state, 80), pincode: text(a.pincode, 6) };
  if (!name || !address.address || !address.city || !address.state) return NextResponse.json({ error: 'Please fill in your name and full address' }, { status: 400 });
  if (!/^[6-9]\d{9}$/.test(digits)) return NextResponse.json({ error: 'Please enter a 10-digit Indian mobile number' }, { status: 400 });
  if (!/^[1-9]\d{5}$/.test(address.pincode)) return NextResponse.json({ error: 'Please enter a 6-digit pincode' }, { status: 400 });
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Please check your email address' }, { status: 400 });
  const items = readItems(body.items);
  if (!items) return NextResponse.json({ error: 'Your cart is empty' }, { status: 400 });

  const id = randomUUID(); const number = orderNumber();
  try {
    const total = await transaction(async (tx) => {
      const quote = await priceOrder(items, body.promo_code, fromTx(tx));
      if (quote.problems.length) throw new OrderProblem(quote.problems[0]);
      if (Number.isFinite(body.expected_total) && body.expected_total !== quote.total) {
        throw new OrderProblem('A price changed since you opened this page. Please check the new total and try again.');
      }
      for (const line of quote.lines) {
        const done = await tx.execute({ sql: 'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?', args: [line.quantity, line.product_id, line.quantity] });
        if (done.rowsAffected !== 1) throw new OrderProblem(`${line.name} just sold out.`);
      }
      if (quote.promo) await tx.execute({ sql: 'UPDATE promo_codes SET usage_count = usage_count + 1 WHERE code = ?', args: [quote.promo] });
      await tx.execute({
        sql: `INSERT INTO orders (id, order_number, customer_name, customer_email, customer_phone, shipping_address, items, subtotal, delivery_charge, discount, total, promo_code, payment_method, payment_status, fulfillment_status)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'whatsapp_cod', 'pending', 'pending')`,
        args: [id, number, name, email || null, `+91${digits}`, JSON.stringify(address), JSON.stringify(quote.lines.map((l) => ({ product_id: l.product_id, name: l.name, price: l.price, mrp: l.mrp, quantity: l.quantity, image: l.image }))), quote.subtotal, quote.delivery, quote.discount, quote.total, quote.promo],
      });
      return quote.total;
    });
    return NextResponse.json({ id, order_number: number, total }, { status: 201 });
  } catch (error) {
    if (error instanceof OrderProblem) return NextResponse.json({ error: error.message, refresh: true }, { status: 409 });
    console.error('Create order error:', error);
    return NextResponse.json({ error: 'Your order was not placed. Please try again or message us.' }, { status: 500 });
  }
}
