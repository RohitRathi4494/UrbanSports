import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export const SESSION_COOKIE = 'us_admin';
export const SESSION_SECONDS = 60 * 60 * 12;

const same = (a: string, b: string) => {
  // Hash first so the comparison takes the same time whatever the lengths are.
  const h = (v: string) => createHmac('sha256', 'compare').update(v).digest();
  return timingSafeEqual(h(a), h(b));
};

/** All three must be set in the environment. There are no fallback credentials. */
function config() {
  const email = process.env.ADMIN_EMAIL_AUTH;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!email || !password || !secret || secret.length < 32) return null;
  return { email, password, secret };
}

export const adminConfigured = () => config() !== null;

// The password is part of the key, so changing it signs every admin out.
const sign = (expires: string, c: { secret: string; password: string }) =>
  createHmac('sha256', `${c.secret}:${c.password}`).update(`admin.${expires}`).digest('base64url');

export function checkCredentials(email: unknown, password: unknown): boolean {
  const c = config();
  if (!c || typeof email !== 'string' || typeof password !== 'string') return false;
  const okEmail = same(email.trim().toLowerCase(), c.email.trim().toLowerCase());
  const okPassword = same(password, c.password);
  return okEmail && okPassword;
}

export function createSession(): string {
  const c = config();
  if (!c) throw new Error('Admin sign-in is not configured');
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, c)}`;
}

export function isAdmin(request: NextRequest): boolean {
  const c = config();
  const [expires, signature] = (request.cookies.get(SESSION_COOKIE)?.value ?? '').split('.');
  if (!c || !expires || !signature || !(Number(expires) > Date.now())) return false;
  return same(signature, sign(expires, c));
}

/** Put this first in every admin-only route: returns a 401 response, or null when signed in. */
export function requireAdmin(request: NextRequest): NextResponse | null {
  return isAdmin(request) ? null : NextResponse.json({ error: 'Please sign in as admin' }, { status: 401 });
}
