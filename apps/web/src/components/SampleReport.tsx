// Pre-generated anonymised sample Psych Review — shows product quality on landing page
// Not interactive — just renders the static sample

export function SampleReport() {
  return (
    <section id="sample" className="px-6 py-20 bg-slate-900/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Sample report</h2>
          <p className="text-slate-400 text-sm">
            Anonymised. Generated from a real corpus. This is the quality you get.
          </p>
        </div>

        <div className="border border-indigo-800/50 rounded-2xl bg-slate-900 overflow-hidden">
          {/* Report header */}
          <div className="border-b border-slate-800 px-8 py-6 flex items-start justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500 font-mono mb-1">
                OVERT · PSYCH REVIEW
              </div>
              <h3 className="text-xl font-bold text-white">
                Psychological Profile
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                469 conversations · 4 providers · Generated May 2026
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-4xl font-bold text-indigo-400">79</div>
              <div className="text-xs text-slate-500 mt-0.5">/ 100</div>
              <div className="text-xs font-medium text-amber-400 mt-1">Advanced Case</div>
            </div>
          </div>

          {/* Report body */}
          <div className="px-8 py-6 space-y-6 text-sm leading-relaxed">
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Primary pattern
              </h4>
              <p className="text-slate-300">
                You consistently abandon projects at the same inflection point: once the
                interesting problem is solved and pure execution begins. This is not
                laziness — it is a specific cognitive profile that finds problems
                intrinsically rewarding and execution intrinsically aversive. The pattern
                is present across 28 of 34 identified projects.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Credential-establishing behaviour
              </h4>
              <p className="text-slate-300">
                You open a significant proportion of requests with professional history
                framing: "20 years in hospitality," "I run three venues," "I have
                enterprise clients." This is not lying — the credentials are real — but
                the frequency suggests you are doing it to influence the AI, which does
                not need to be convinced of your credibility. Worth noticing.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Passive income cognition gap
              </h4>
              <p className="text-slate-300">
                Seventeen conversations explicitly state "passive income" as a goal. The
                projects being built during this period — B2B SaaS requiring active
                client management, a content platform requiring ongoing publishing, an
                AI consultancy requiring billable time — require active involvement. The
                gap between stated goal and chosen projects is consistent and
                significant.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Security audit pattern
              </h4>
              <p className="text-slate-300">
                Seventeen conversations in the last 90 days were security-focused — RLS
                policy reviews, auth flow audits, penetration testing scenarios. This is
                unusually high for a solo developer and correlates with conversations
                expressing concern about being held responsible for a breach. Worth
                distinguishing genuine security practice from anxiety-driven
                over-checking.
              </p>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <blockquote className="text-slate-400 italic border-l-2 border-indigo-600 pl-4 text-sm">
                "Doughboy is gone, but the digital obsession is real. The tool changes,
                the pattern does not."
              </blockquote>
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-slate-800 px-8 py-5 bg-slate-950/50 flex items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              This is an anonymised sample. Your report is generated from your data.
            </p>
            <a
              href="/get-report"
              className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Get yours — $20
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
