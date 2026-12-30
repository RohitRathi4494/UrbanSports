import { NextRequest, NextResponse } from 'next/server';
import { priceOrder, readItems } from '@/lib/pricing';

/** The real total for a cart, worked out from the database. */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const items = readItems(body.items);
  if (!items) return NextResponse.json({ error: 'Your cart could not be read' }, { status: 400 });
  try {
    return NextResponse.json(await priceOrder(items, body.promo_code));
  } catch (error) {
    console.error('Quote error:', error);
    return NextResponse.json({ error: 'Prices could not be loaded. Please try again.' }, { status: 500 });
  }
}
