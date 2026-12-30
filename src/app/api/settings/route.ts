import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';
import { requireAdmin } from '@/lib/admin-session';

export const dynamic = 'force-dynamic';

const ALLOWED = ['delivery_free_above', 'delivery_charge'];

export async function GET(request: NextRequest) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  try {
    const db = getDb();
    const settings = await db.prepare("SELECT key, value FROM settings WHERE key IN ('delivery_free_above', 'delivery_charge')").all() as { key: string; value: string }[];
    const settingsObj: Record<string, string> = {};
    for (const s of settings) {
      settingsObj[s.key] = s.value;
    }
    return NextResponse.json({ settings: settingsObj });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  try {
    const db = getDb();
    const body = await request.json();

    const values: [string, string][] = [];
    for (const key of ALLOWED) {
      if (!(key in body)) continue;
      const amount = Number(body[key]);
      if (!Number.isFinite(amount) || amount < 0 || body[key] === '') return NextResponse.json({ error: 'Enter an amount in rupees' }, { status: 400 });
      values.push([key, String(amount)]);
    }
    for (const [key, value] of values) {
      await db.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now'))").run(key, value);
    }

    return NextResponse.json({ message: 'Settings updated' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
