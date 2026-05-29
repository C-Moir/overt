// Pricing table — all 6 tiers
// Report ($20 one-time) is the entry point, prominently featured
// Live ($5/mo) is an add-on callout beneath the main table

import Link from "next/link";

interface Tier {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
  badge?: string;
}

const tiers: Tier[] = [
  {
    name: "Report",
    price: "$20",
    period: "one-time",
    desc: "Your Psych Review, generated from your uploads. No subscription, no account lock-in.",
    features: [
      "Psych Review report",
      "Psychosis Score (0–100 + tier label)",
      "Up to 4 providers in a single report",
      "PDF download",
      "Data deleted after 30 days",
    ],
    cta: "Get your report",
    href: "/get-report",
    badge: "Most popular",
    highlight: true,
  },
  {
    name: "All Reports",
    price: "$35",
    period: "/ month",
    desc: "Every report type, live sync, and a shareable Employer Profile.",
    features: [
      "All 8 reports + Psychosis Score",
      "Live sync from Claude Code",
      "Semantic search across all conversations",
      "Shareable Employer Profile link",
      "Reports regenerate monthly",
    ],
    cta: "Start All Reports",
    href: "/subscribe?plan=all-reports",
  },
  {
    name: "Developer",
    price: "$50",
    period: "/ month",
    desc: "Hosted MCP server so every new AI session automatically has context about who you are.",
    features: [
      "Everything in All Reports",
      "Hosted MCP server (always live)",
      "Personal API key",
      "Priority processing",
      "Reports regenerate after every sync",
    ],
    cta: "Start Developer",
    href: "/subscribe?plan=developer",
  },
  {
    name: "Coach",
    price: "$250",
    period: "/ month",
    desc: "Up to 20 client profiles. Skip the intake form — walk in knowing exactly who you're talking to.",
    features: [
      "Up to 20 client profiles",
      "All 8 reports per client",
      "PDF exports for all reports",
      "Client does not need an account",
      "Hard ceiling at 20 — contact for Enterprise",
    ],
    cta: "Start Coach",
    href: "/subscribe?plan=coach",
  },
];

export function PricingTable() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Pricing</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Start with one report. Add live sync when you want it to stay current.
            Scale to a full subscription when you want all eight.
          </p>
        </div>

        {/* Live sync add-on callout */}
        <div className="mb-8 flex items-center gap-4 bg-indigo-950/50 border border-indigo-800/50 rounded-xl px-6 py-4">
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse shrink-0" />
          <div className="flex-1 min-w-0">
            <span className="text-white text-sm font-medium">+ Live sync — $5/month</span>
            <span className="text-slate-400 text-sm ml-2">
              Add-on for any plan. Auto-syncs new Claude Code sessions to Overt
              — no ZIP exports needed. Reports stay current automatically.
            </span>
          </div>
          <Link
            href="/subscribe?addon=live"
            className="shrink-0 text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors whitespace-nowrap"
          >
            Add to any plan →
          </Link>
        </div>

        {/* Main tier grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative border rounded-2xl p-6 flex flex-col gap-4 ${
                t.highlight
                  ? "border-indigo-500 bg-indigo-950/30"
                  : "border-slate-800 bg-slate-900/50"
              }`}
            >
              {t.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="text-xs font-semibold text-indigo-300 bg-indigo-600 rounded-full px-3 py-1">
                    {t.badge}
                  </span>
                </div>
              )}

              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">
                  {t.name}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{t.price}</span>
                  <span className="text-slate-500 text-sm">{t.period}</span>
                </div>
              </div>

              <p className="text-slate-400 text-xs leading-relaxed">{t.desc}</p>

              <ul className="space-y-2 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="text-indigo-400 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={t.href}
                className={`text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${
                  t.highlight
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                    : "border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Enterprise row */}
        <div className="mt-5 border border-slate-800 rounded-xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/30">
          <div>
            <div className="text-sm font-medium text-white mb-1">Enterprise</div>
            <p className="text-slate-400 text-sm">
              Unlimited client profiles, white-label reports, SSO/SAML, API access,
              SLA, dedicated support, and data residency options. Floor ~$1,000/month.
            </p>
          </div>
          <a
            href="mailto:cameron.moir1990@gmail.com?subject=Overt%20Enterprise"
            className="shrink-0 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            Contact us
          </a>
        </div>

        <p className="text-center text-xs text-slate-600 mt-8">
          All prices in USD. Subscriptions billed monthly. Cancel any time.
          Data deleted within 30 days of cancellation.
        </p>
      </div>
    </section>
  );
}
