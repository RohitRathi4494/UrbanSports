import getDb from './db';

export interface Category { id: string; name: string; slug: string; description: string; count: number }
export interface Item {
  id: string; slug: string; name: string; brand: string; price: number; mrp: number; stock: number;
  images: string[]; category: string; categorySlug: string; isNew: boolean;
}
export interface ItemDetail extends Item { sku: string; description: string; features: string[]; specs: [string, string][]; metaTitle: string; metaDescription: string; categoryId: string }

type Row = Record<string, unknown>;
const text = (v: unknown) => (v == null ? '' : String(v));
const json = <T,>(v: unknown, fallback: T): T => { try { return (JSON.parse(text(v)) as T) ?? fallback; } catch { return fallback; } };

// The first catalogue pointed at sample files that were never uploaded. Treat them as "no photo yet".
const photos = (v: unknown) => json<unknown[]>(v, []).filter((u): u is string => typeof u === 'string' && (/^https?:\/\//.test(u) || (u.startsWith('/') && !u.startsWith('/images/products/'))));

const toItem = (r: Row): Item => ({
  id: text(r.id), slug: text(r.slug), name: text(r.name), brand: text(r.brand), price: Number(r.price), mrp: Number(r.mrp), stock: Number(r.stock),
  images: photos(r.images), category: text(r.category_name), categorySlug: text(r.category_slug), isNew: !!Number(r.is_new_arrival),
});

const FROM = 'FROM products p LEFT JOIN categories c ON c.id = p.category_id';
const FIELDS = 'p.*, c.name AS category_name, c.slug AS category_slug';

export async function getCategories(): Promise<Category[]> {
  const rows = (await getDb().prepare(`SELECT c.id, c.name, c.slug, c.description, COUNT(p.id) AS n FROM categories c
    LEFT JOIN products p ON p.category_id = c.id AND p.status = 'active' WHERE c.is_active = 1 GROUP BY c.id ORDER BY c.display_order, c.name`).all()) as Row[];
  return rows.map((r) => ({ id: text(r.id), name: text(r.name), slug: text(r.slug), description: text(r.description), count: Number(r.n) }));
}

export const SORTS = { newest: 'p.created_at DESC', price_asc: 'p.price ASC', price_desc: 'p.price DESC', name: 'p.name ASC' } as const;
export interface Filter { category?: string; q?: string; brand?: string; sort?: string; stock?: boolean; limit?: number; featured?: boolean }

export async function getItems(f: Filter = {}): Promise<Item[]> {
  const where = ["p.status = 'active'"]; const args: (string | number)[] = [];
  if (f.category) { where.push('c.slug = ?'); args.push(f.category); }
  if (f.brand) { where.push('p.brand = ?'); args.push(f.brand); }
  if (f.stock) where.push('p.stock > 0');
  for (const word of (f.q ?? '').slice(0, 80).split(/\s+/).filter(Boolean).slice(0, 6)) {
    where.push("(p.name || ' ' || COALESCE(p.brand,'') || ' ' || COALESCE(p.tags,'') || ' ' || COALESCE(c.name,'')) LIKE ?");
    args.push(`%${word}%`);
  }
  const sort = SORTS[(f.sort as keyof typeof SORTS)] ?? (f.featured ? 'p.is_featured DESC, p.created_at DESC' : SORTS.newest);
  const rows = (await getDb().prepare(`SELECT ${FIELDS} ${FROM} WHERE ${where.join(' AND ')} ORDER BY (p.stock > 0) DESC, ${sort} LIMIT ?`).all(...args, f.limit ?? 200)) as Row[];
  return rows.map(toItem);
}

export async function getBrands(): Promise<string[]> {
  return ((await getDb().prepare("SELECT DISTINCT brand FROM products WHERE status = 'active' AND brand IS NOT NULL AND brand != '' ORDER BY brand").all()) as Row[]).map((r) => text(r.brand));
}

export async function getItem(slug: string): Promise<ItemDetail | null> {
  const r = (await getDb().prepare(`SELECT ${FIELDS} ${FROM} WHERE p.slug = ? AND p.status != 'inactive'`).get(slug)) as Row | undefined;
  if (!r) return null;
  return {
    ...toItem(r), categoryId: text(r.category_id), sku: text(r.sku), description: safeHtml(text(r.description)),
    features: json<unknown[]>(r.features, []).map(text).filter(Boolean),
    specs: Object.entries(json<Record<string, unknown>>(r.specifications, {})).map(([k, v]) => [k, text(v)]),
    metaTitle: text(r.meta_title), metaDescription: text(r.meta_description),
  };
}

export async function getDelivery() {
  const rows = (await getDb().prepare("SELECT key, value FROM settings WHERE key IN ('delivery_free_above','delivery_charge')").all()) as { key: string; value: string }[];
  const get = (k: string, d: number) => { const n = Number(rows.find((r) => r.key === k)?.value ?? NaN); return Number.isFinite(n) ? n : d; };
  return { freeAbove: get('delivery_free_above', 999), charge: get('delivery_charge', 79) };
}

const TAGS = new Set(['p', 'br', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'h3', 'h4']);
/** Keeps simple formatting and drops every attribute, script and other tag. */
export function safeHtml(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, '')
    .split(/(<\/?[a-z][a-z0-9]*\b[^<>]*>)/i)
    .map((part) => {
      const tag = /^<(\/?)([a-z][a-z0-9]*)\b[^<>]*>$/i.exec(part);
      if (tag) return TAGS.has(tag[2].toLowerCase()) ? `<${tag[1]}${tag[2].toLowerCase()}>` : '';
      return part.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    })
    .join('');
}
