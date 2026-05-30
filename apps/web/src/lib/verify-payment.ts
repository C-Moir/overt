import { getStripe } from './stripe';

// Returns true only if the Stripe Checkout session exists and is paid.
// Dev-only escape hatch: sessionId "preview" passes outside production so the
// dashboard can be worked on locally without a live Stripe setup. This is
// inert in production.
export async function isSessionPaid(sessionId: string | null | undefined): Promise<boolean> {
  if (!sessionId) return false;

  if (process.env.NODE_ENV !== 'production' && sessionId === 'preview') {
    return true;
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return session.payment_status === 'paid';
  } catch {
    return false;
  }
}
