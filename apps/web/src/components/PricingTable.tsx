// Single-tier pricing — one $20 Psych Review. No subscriptions (yet).
import Link from "next/link";

const INCLUDED = [
  "Primary behavioural pattern, evidenced with quotes",
  "Three secondary patterns from your own words",
  "Communication style read",
  "Blind spots you can't see yourself",
  "0–100 score with a headline that stings",
];

export function PricingTable() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">One report. Twenty bucks.</h2>
          <p className="text-slate-400 text-sm">
            No subscription, no account. Pay, upload, read.
          </p>
        </div>

        <div className="border border-indigo-700/60 rounded-2xl bg-slate-900 p-8 shadow-2xl shadow-indigo-950/30">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-bold text-white">$20</span>
            <span className="text-slate-500 text-sm">one-time</span>
          </div>
          <p className="text-slate-400 text-sm mb-6">Psych Review of your ChatGPT history.</p>

          <ul className="space-y-3 mb-8">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <span className="text-indigo-400 mt-0.5 shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/get-report"
            className="block text-center bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 rounded-xl font-semibold transition-colors"
          >
            Get your report
          </Link>
        </div>
      </div>
    </section>
  );
}
