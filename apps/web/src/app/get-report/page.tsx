// /get-report — entry-point purchase page for the $20 Report tier
// No account required. Stripe Checkout handles payment.
// After payment: redirected to /dashboard?session_id=xxx where account is created.

"use client";

import { useState } from "react";
import { SignalMark } from "@/components/SignalMark";
import Link from "next/link";

export default function GetReport() {
  const [addLive, setAddLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = 20 + (addLive ? 5 : 0);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "report", addLive }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Try again.");
      }
    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-12">
          <SignalMark className="w-6 h-6" />
          <span className="text-sm font-semibold text-slate-400">overt</span>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-2">
          Get your Psych Report
        </h1>
        <p className="text-slate-400 text-sm mb-8">
          One-time payment. Upload your AI conversation exports after checkout.
          Report generated within 10 minutes.
        </p>

        {/* Order summary */}
        <div className="border border-slate-800 rounded-xl p-5 mb-6 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-white text-sm font-medium">Psych Report</div>
              <div className="text-slate-500 text-xs mt-0.5">
                Psych Review + Psychosis Score · one-time
              </div>
            </div>
            <div className="text-white font-semibold text-sm">$20</div>
          </div>

          {/* Live add-on toggle */}
          <div className="border-t border-slate-800 pt-3">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={addLive}
                onChange={(e) => setAddLive(e.target.checked)}
                className="mt-0.5 accent-indigo-500"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                    Add Live sync — $5/month
                  </span>
                  <span className="text-sm text-slate-400">
                    {addLive ? "+$5/mo" : ""}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Auto-syncs new Claude Code sessions. Reports stay current
                  without uploading ZIPs again.
                </p>
              </div>
            </label>
          </div>

          {/* Total */}
          <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
            <span className="text-sm text-slate-400">
              {addLive ? "Today + $5/month ongoing" : "One-time total"}
            </span>
            <span className="text-white font-bold">
              ${total}
              {addLive ? " + $5/mo" : ""}
            </span>
          </div>
        </div>

        {/* What happens next */}
        <div className="text-xs text-slate-600 space-y-1 mb-6">
          <div>✓ Secure checkout via Stripe</div>
          <div>✓ Upload your export ZIPs after payment</div>
          <div>✓ Report ready within 10 minutes</div>
          <div>✓ Data deleted after 30 days</div>
        </div>

        {error && (
          <div className="text-sm text-red-400 bg-red-950/50 border border-red-800 rounded-lg px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold text-base transition-colors"
        >
          {loading ? "Redirecting to checkout..." : `Pay $${total} — get your report`}
        </button>

        <p className="text-center text-xs text-slate-600 mt-4">
          By continuing you agree to our{" "}
          <Link href="/terms" className="hover:text-slate-400 underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="hover:text-slate-400 underline">
            Privacy Policy
          </Link>
          , including that your conversation content will be processed by an LLM
          to generate your report.
        </p>
      </div>
    </div>
  );
}
