import { NextRequest, NextResponse } from 'next/server';
import getDb, { transaction } from '@/lib/db';
import { requireAdmin } from '@/lib/admin-session';

export const dynamic = 'force-dynamic';

type Context = { params: Promise<{ id: string }> };
const FULFILMENT = ['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
const PAYMENT = ['pending', 'paid', 'failed'];

export async function GET(request: NextRequest, { params }: Context) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  const order = (await getDb().prepare('SELECT * FROM orders WHERE id = ?').get(id)) as Record<string, unknown> | undefined;
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  return NextResponse.json({ order: { ...order, shipping_address: JSON.parse(String(order.shipping_address || '{}')), items: JSON.parse(String(order.items || '[]')) } });
}

export async function PUT(request: NextRequest, { params }: Context) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  if (body.fulfillment_status && !FULFILMENT.includes(body.fulfillment_status)) return NextResponse.json({ error: 'Unknown order status' }, { status: 400 });
  if (body.payment_status && !PAYMENT.includes(body.payment_status)) return NextResponse.json({ error: 'Unknown payment status' }, { status: 400 });
  try {
    const found = await transaction(async (tx) => {
      const [order] = (await tx.execute({ sql: 'SELECT fulfillment_status, items FROM orders WHERE id = ?', args: [id] })).rows;
      if (!order) return false;
      const next = body.fulfillment_status || String(order.fulfillment_status);
      const was = order.fulfillment_status === 'cancelled'; const now = next === 'cancelled';
      if (was !== now) {
        // Cancelling puts the items back in stock. Reopening a cancelled order takes them out again.
        for (const item of JSON.parse(String(order.items || '[]')) as { product_id: string; quantity: number }[]) {
          await tx.execute({ sql: 'UPDATE products SET stock = MAX(0, stock + ?) WHERE id = ?', args: [now ? item.quantity : -item.quantity, item.product_id] });
        }
      }
      await tx.execute({
        sql: "UPDATE orders SET fulfillment_status = ?, payment_status = COALESCE(?, payment_status), admin_notes = COALESCE(?, admin_notes), updated_at = datetime('now') WHERE id = ?",
        args: [next, body.payment_status || null, typeof body.admin_notes === 'string' ? body.admin_notes : null, id],
      });
      return true;
    });
    return found ? NextResponse.json({ message: 'Order updated' }) : NextResponse.json({ error: 'Order not found' }, { status: 404 });
  } catch (error) {
    console.error('Update order error:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
