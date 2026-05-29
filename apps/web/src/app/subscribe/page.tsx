// /subscribe?plan=all-reports|developer|coach — subscription checkout entry point
// Reads `plan` and optional `addon=live` from URL params

"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { SignalMark } from "@/components/SignalMark";
import Link from "next/link";

const PLAN_META: Record<
  string,
  { name: string; price: number; desc: string; features: string[] }
> = {
  "all-reports": {
    name: "All Reports",
    price: 35,
    desc: "All 8 reports + live sync + shareable Employer Profile.",
    features: [
      "All 8 reports + Psychosis Score",
      "Live sync from Claude Code",
      "Semantic search",
      "Shareable Employer Profile link",
    ],
  },
  developer: {
    name: "Developer",
    price: 50,
    desc: "Everything in All Reports, plus a hosted MCP server always pointed at your data.",
    features: [
      "Everything in All Reports",
      "Hosted MCP server",
      "Personal API key",
      "Priority processing",
    ],
  },
  coach: {
    name: "Coach",
    price: 250,
    desc: "Up to 20 client profiles, all reports, PDF exports. No client accounts needed.",
    features: [
      "Up to 20 client profiles",
      "All 8 reports per client",
      "PDF exports",
      "Client does not need an account",
    ],
  },
};

function SubscribeInner() {
  const params = useSearchParams();
  const planKey = params.get("plan") || "all-reports";
  const addLiveParam = params.get("addon") === "live";

  const [addLive, setAddLive] = useState(addLiveParam);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const meta = PLAN_META[planKey];

  if (!meta) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Unknown plan. <Link href="/#pricing" className="ml-2 text-indigo-400 underline">Back to pricing.</Link>
      </div>
    );
  }

  const total = meta.price + (addLive ? 5 : 0);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey, addLive }),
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
        <Link href="/" className="flex items-center gap-2 mb-12">
          <SignalMark className="w-6 h-6" />
          <span className="text-sm font-semibold text-slate-400">overt</span>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-2">{meta.name}</h1>
        <p className="text-slate-400 text-sm mb-8">{meta.desc}</p>

        <div className="border border-slate-800 rounded-xl p-5 mb-6 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-white text-sm font-medium">{meta.name}</div>
              <ul className="mt-1 space-y-0.5">
                {meta.features.map((f) => (
                  <li key={f} className="text-xs text-slate-500">
                    ✓ {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-white font-semibold text-sm shrink-0 ml-4">
              ${meta.price}/mo
            </div>
          </div>

          {/* Live add-on */}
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
                    Live sync add-on
                  </span>
                  <span className="text-sm text-slate-400">{addLive ? "+$5/mo" : "$5/mo"}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Auto-syncs Claude Code sessions. No ZIP uploads needed.
                </p>
              </div>
            </label>
          </div>

          <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
            <span className="text-sm text-slate-400">Monthly total</span>
            <span className="text-white font-bold">${total}/month</span>
          </div>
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
          {loading ? "Redirecting..." : `Subscribe — $${total}/month`}
        </button>

        <p className="text-center text-xs text-slate-600 mt-4">
          Cancel any time. Data deleted within 30 days of cancellation.{" "}
          <Link href="/terms" className="hover:text-slate-400 underline">Terms</Link>
          {" & "}
          <Link href="/privacy" className="hover:text-slate-400 underline">Privacy</Link>.
        </p>
      </div>
    </div>
  );
}

export default function Subscribe() {
  return (
    <Suspense>
      <SubscribeInner />
    </Suspense>
  );
}
