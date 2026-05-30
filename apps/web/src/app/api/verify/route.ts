// GET /api/verify?session_id=cs_xxx
// Returns { paid: boolean } for the given Stripe Checkout session.

import { NextResponse } from 'next/server';
import { isSessionPaid } from '@/lib/verify-payment';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  const sessionId = new URL(req.url).searchParams.get('session_id');
  const paid = await isSessionPaid(sessionId);
  return NextResponse.json({ paid });
}
