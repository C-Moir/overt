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
          <div className="px-8 py-6 space-y-8 text-sm leading-relaxed">

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Primary pattern
              </h4>
              <p className="text-slate-300">
                You consistently abandon projects at the same inflection point: once the
                interesting problem is solved and pure execution begins. This is a specific
                cognitive profile that finds problems intrinsically rewarding and execution
                intrinsically aversive. The pattern is present across 28 of 34 identified projects.
              </p>
              <div className="space-y-2 pl-3 border-l border-slate-700">
                <p className="text-xs text-slate-500 italic">
                  "Okay I think I've solved the hard part — the auth flow works. Now I just need to build
                  out the rest of the dashboard, the billing page, the onboarding flow..."
                  <span className="not-italic text-slate-600"> — conversation 41, project later abandoned</span>
                </p>
                <p className="text-xs text-slate-500 italic">
                  "This is getting boring. Let's start a new one."
                  <span className="not-italic text-slate-600"> — said 14 times across 14 different projects</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Credential-establishing behaviour
              </h4>
              <p className="text-slate-300">
                You open a significant proportion of requests with professional history framing.
                The credentials are real — but the frequency suggests you're doing it to influence
                the AI, which doesn't need to be convinced of your credibility. Worth noticing.
              </p>
              <div className="space-y-2 pl-3 border-l border-slate-700">
                <p className="text-xs text-slate-500 italic">
                  "I have 20 years in hospitality and have run multiple venues so I know what
                  operators need — build me a..."
                  <span className="not-italic text-slate-600"> — appears in 31 conversations, often in the opening line</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Passive income cognition gap
              </h4>
              <p className="text-slate-300">
                Seventeen conversations explicitly state "passive income" as a goal. The
                projects being built during this period — B2B SaaS requiring active client
                management, a content platform requiring ongoing publishing — require active
                involvement. The gap between stated goal and chosen projects is consistent.
              </p>
              <div className="space-y-2 pl-3 border-l border-slate-700">
                <p className="text-xs text-slate-500 italic">
                  "I want something that just runs itself while I sleep."
                  <span className="not-italic text-slate-600"> — conversation 12</span>
                </p>
                <p className="text-xs text-slate-500 italic">
                  "Can you help me build a client onboarding workflow and a monthly reporting
                  dashboard for my agency customers?"
                  <span className="not-italic text-slate-600"> — conversation 13, same week</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Security audit pattern
              </h4>
              <p className="text-slate-300">
                Seventeen conversations in the last 90 days were security-focused — RLS
                policy reviews, auth flow audits, penetration testing scenarios. Unusually
                high for a solo developer. Correlates with conversations expressing concern
                about personal liability for a breach. Worth distinguishing genuine security
                practice from anxiety-driven over-checking.
              </p>
              <div className="space-y-2 pl-3 border-l border-slate-700">
                <p className="text-xs text-slate-500 italic">
                  "If someone exploits this and I lose a client's data — like, that's on me right?
                  Can you check this again?"
                  <span className="not-italic text-slate-600"> — conversation 88, third review of the same policy</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 border border-slate-800 rounded-lg p-4 bg-slate-950/40">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Signals assessed - not weighted
              </h4>
              <p className="text-slate-400 text-xs">
                The following were observed but judged insufficient for a finding on their own.
              </p>
              <div className="space-y-3 pl-3 border-l border-slate-700">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    "OKAY SO I JUST WANT TO UNDERSTAND WHY THIS KEEPS FAILING. CAPS LOCK IS STUCK ON,
                    NOT YELLING, WILL FIX IN A SEC."
                    <span className="not-italic text-slate-600"> — conversation 103</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Message is in caps due to keyboard state, explicitly stated in the message.
                    No emotional signal — not weighted.
                  </p>
                </div>
              </div>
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
