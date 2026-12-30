import type { Transaction } from '@libsql/client';
import getDb from './db';

export interface QuoteLine {
  product_id: string; slug: string; name: string; image: string;
  price: number; mrp: number; quantity: number; stock: number;
}
export interface Quote {
  lines: QuoteLine[];
  subtotal: number; delivery: number; discount: number; total: number;
  freeAbove: number;
  promo: string | null;
  promoMessage: string | null;
  problems: string[];
}
export type WantedItem = { product_id: string; quantity: number };

type Row = Record<string, unknown>;
type Read = (sql: string, ...args: (string | number)[]) => Promise<Row[]>;

const fromDb: Read = async (sql, ...args) => (await getDb().prepare(sql).all(...args)) as Row[];
export const fromTx = (tx: Transaction): Read => async (sql, ...args) => (await tx.execute({ sql, args })).rows as unknown as Row[];

/** Accepts only product ids and quantities. Anything else the browser sends is ignored. */
export function readItems(input: unknown): WantedItem[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > 50) return null;
  const merged = new Map<string, number>();
  for (const raw of input as Row[]) {
    const id = raw?.product_id; const quantity = Number(raw?.quantity);
    if (typeof id !== 'string' || !Number.isInteger(quantity) || quantity < 1 || quantity > 200) return null;
    merged.set(id, (merged.get(id) ?? 0) + quantity);
  }
  return [...merged].map(([product_id, quantity]) => ({ product_id, quantity }));
}

const firstImage = (json: unknown) => {
  try { const list = JSON.parse(String(json || '[]')); return typeof list[0] === 'string' ? list[0] : ''; } catch { return ''; }
};

/** The only place where money is worked out. Prices always come from the database. */
export async function priceOrder(items: WantedItem[], promoCode?: string | null, read: Read = fromDb): Promise<Quote> {
  const marks = items.map(() => '?').join(',');
  const rows = await read(`SELECT id, slug, name, images, price, mrp, stock FROM products WHERE status = 'active' AND id IN (${marks})`, ...items.map((i) => i.product_id));
  const byId = new Map(rows.map((r) => [String(r.id), r]));
  const problems: string[] = [];
  const lines: QuoteLine[] = [];
  for (const item of items) {
    const p = byId.get(item.product_id);
    if (!p) { problems.push('An item in your cart is no longer sold. Please remove it.'); continue; }
    const stock = Number(p.stock);
    if (stock < 1) problems.push(`${p.name} is out of stock.`);
    else if (item.quantity > stock) problems.push(`Only ${stock} of ${p.name} left.`);
    lines.push({ product_id: item.product_id, slug: String(p.slug), name: String(p.name), image: firstImage(p.images), price: Number(p.price), mrp: Number(p.mrp), quantity: item.quantity, stock });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  const settings = Object.fromEntries((await read("SELECT key, value FROM settings WHERE key IN ('delivery_free_above','delivery_charge')")).map((r) => [r.key, Number(r.value)]));
  const freeAbove = Number.isFinite(settings.delivery_free_above) ? settings.delivery_free_above : 999;
  const charge = Number.isFinite(settings.delivery_charge) ? settings.delivery_charge : 79;
  const delivery = subtotal === 0 || subtotal >= freeAbove ? 0 : charge;

  let discount = 0; let promo: string | null = null; let promoMessage: string | null = null;
  const code = typeof promoCode === 'string' ? promoCode.trim().toUpperCase().slice(0, 40) : '';
  if (code) {
    const [found] = await read('SELECT * FROM promo_codes WHERE code = ? AND is_active = 1', code);
    const ends = found?.expiry_date ? new Date(`${String(found.expiry_date).slice(0, 10)}T23:59:59+05:30`) : null;
    if (!found) promoMessage = 'This code is not valid.';
    else if (ends && ends < new Date()) promoMessage = 'This code has expired.';
    else if (Number(found.usage_limit) > 0 && Number(found.usage_count) >= Number(found.usage_limit)) promoMessage = 'This code has been fully used.';
    else if (subtotal < Number(found.min_order_value)) promoMessage = `This code works on orders of ₹${Number(found.min_order_value).toLocaleString('en-IN')} or more.`;
    else {
      const value = Number(found.discount_value);
      discount = Math.min(subtotal, Math.max(0, found.discount_type === 'percentage' ? Math.round((subtotal * value) / 100) : value));
      promo = code;
    }
  }
  return { lines, subtotal, delivery, discount, total: subtotal + delivery - discount, freeAbove, promo, promoMessage, problems };
}
