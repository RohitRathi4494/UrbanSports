import { NextRequest, NextResponse } from 'next/server';
import { adminConfigured, checkCredentials, createSession, isAdmin, SESSION_COOKIE, SESSION_SECONDS } from '@/lib/admin-session';
import { tooMany } from '@/lib/rate-limit';

const cookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
};

export async function GET(request: NextRequest) {
  return NextResponse.json({ admin: isAdmin(request) });
}

export async function POST(request: NextRequest) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: 'Admin sign-in is not set up yet. Add ADMIN_EMAIL_AUTH, ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel.' }, { status: 503 });
  }
  if (tooMany(request, 'login', 8, 10 * 60_000)) {
    return NextResponse.json({ error: 'Too many tries. Please wait 10 minutes.' }, { status: 429 });
  }
  const body = await request.json().catch(() => ({}));
  if (!checkCredentials(body.email, body.password)) {
    return NextResponse.json({ error: 'Wrong email or password' }, { status: 401 });
  }
  const response = NextResponse.json({ admin: true });
  response.cookies.set(SESSION_COOKIE, createSession(), { ...cookie, maxAge: SESSION_SECONDS });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ admin: false });
  response.cookies.set(SESSION_COOKIE, '', { ...cookie, maxAge: 0 });
  return response;
}
