// POST /api/checkout
// Creates a one-time Stripe Checkout session for the $20 Psych Report.

import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export const runtime = 'nodejs';

const BASE_URL = process.env.NEXT_PUBLIC_URL || 'https://overt.streamables.live';

export async function POST(_req: NextRequest) {
  try {
    const priceId = process.env.STRIPE_PRICE_REPORT;
    if (!priceId) {
      return NextResponse.json({ error: 'STRIPE_PRICE_REPORT is not set' }, { status: 500 });
    }

    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${BASE_URL}/get-report`,
      allow_promotion_codes: true,
      metadata: { plan: 'report' },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
