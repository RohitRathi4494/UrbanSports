/** Returns what is wrong with a product form, or null when it can be saved. */
export function checkProduct(body: Record<string, unknown>): string | null {
  if (typeof body.name !== 'string' || !body.name.trim()) return 'The product needs a name';
  if (typeof body.slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(body.slug)) return 'The slug can only have small letters, numbers and single dashes';
  for (const key of ['price', 'mrp'] as const) if (!(typeof body[key] === 'number' && Number.isFinite(body[key]) && (body[key] as number) > 0)) return `Enter the ${key === 'mrp' ? 'MRP' : 'price'} in rupees`;
  if ((body.price as number) > (body.mrp as number)) return 'The price cannot be more than the MRP';
  if (body.stock != null && !(Number.isInteger(body.stock) && (body.stock as number) >= 0)) return 'Stock must be 0 or more';
  return null;
}
