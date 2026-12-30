import type { NextRequest } from 'next/server';

const hits = new Map<string, number[]>();

/**
 * A light brake on repeated requests from one address. It counts per server
 * instance, so it slows abuse down but is not a hard guarantee.
 */
export function tooMany(request: NextRequest, name: string, max: number, windowMs: number): boolean {
  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local';
  const key = `${name}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k);
  return recent.length > max;
}
