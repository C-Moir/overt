// POST /api/checkout
// Creates a Stripe Checkout session and returns the URL
// Body: { plan: 'report' | 'all-reports' | 'developer' | 'coach', addLive?: boolean }

import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Lazy Stripe instance — only created on first request so build doesn't throw
// without STRIPE_SECRET_KEY in the environment
let _stripe: Stripe | null = null;
function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
    _stripe = new Stripe(key, { apiVersion: "2026-05-27.dahlia" });
  }
  return _stripe;
}

const BASE_URL = process.env.NEXT_PUBLIC_URL || "https://overt.streamables.live";

// Price IDs — set these in .env.local after creating products in Stripe dashboard
// Format: STRIPE_PRICE_REPORT=price_xxx
function getPriceId(plan: string): string | undefined {
  const map: Record<string, string | undefined> = {
    report: process.env.STRIPE_PRICE_REPORT,
    "all-reports": process.env.STRIPE_PRICE_ALL_REPORTS,
    developer: process.env.STRIPE_PRICE_DEVELOPER,
    coach: process.env.STRIPE_PRICE_COACH,
    live: process.env.STRIPE_PRICE_LIVE,
  };
  return map[plan];
}

export async function POST(req: NextRequest) {
  try {
    const { plan, addLive = false } = await req.json();

    const priceId = getPriceId(plan);
    if (!priceId) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
      { price: priceId, quantity: 1 },
    ];

    // Live add-on: append if requested and plan isn't 'report' (one-time)
    const liveId = getPriceId("live");
    if (addLive && plan !== "report" && liveId) {
      lineItems.push({ price: liveId, quantity: 1 });
    }

    const isOneTime = plan === "report";
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode: isOneTime ? "payment" : "subscription",
      line_items: lineItems,
      success_url: `${BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${BASE_URL}/#pricing`,
      allow_promotion_codes: true,
      metadata: { plan },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
