// /get-report — the single $20 Psych Report purchase page.
// No account. Stripe Checkout handles payment, then redirects to /dashboard.

"use client";

import { useState } from "react";
import { SignalMark } from "@/components/SignalMark";
import Link from "next/link";

export default function GetReport() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "report" }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Try again.");
        setLoading(false);
      }
    } catch {
      setError("Network error. Try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 mb-12">
          <SignalMark className="w-6 h-6" />
          <span className="text-sm font-semibold text-slate-400">overt</span>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-2">Get your Psych Review</h1>
        <p className="text-slate-400 text-sm mb-8">
          One payment. Upload your ChatGPT export after checkout and your report
          generates in about a minute.
        </p>

        {/* Order summary */}
        <div className="border border-slate-800 rounded-xl p-5 mb-6 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-white text-sm font-medium">Psych Review</div>
              <div className="text-slate-500 text-xs mt-0.5">
                Behavioural patterns + score · one-time
              </div>
            </div>
            <div className="text-white font-semibold text-sm">$20</div>
          </div>
          <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
            <span className="text-sm text-slate-400">Total</span>
            <span className="text-white font-bold">$20</span>
          </div>
        </div>

        <div className="text-xs text-slate-600 space-y-1 mb-6">
          <div>✓ Secure checkout via Stripe</div>
          <div>✓ Upload your ChatGPT export after payment</div>
          <div>✓ Report generated in about a minute</div>
          <div>✓ Your conversations are processed, not stored</div>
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
          {loading ? "Redirecting to checkout…" : "Pay $20 — get your report"}
        </button>

        <p className="text-center text-xs text-slate-600 mt-4">
          By continuing you agree to our{" "}
          <Link href="/terms" className="hover:text-slate-400 underline">Terms</Link>{" "}
          and{" "}
          <Link href="/privacy" className="hover:text-slate-400 underline">Privacy Policy</Link>
          , including that your conversation content is sent to an LLM provider to
          generate your report.
        </p>
      </div>
    </div>
  );
}
