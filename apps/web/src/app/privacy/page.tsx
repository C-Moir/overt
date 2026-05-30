import Link from "next/link";
import { SignalMark } from "@/components/SignalMark";

export const metadata = { title: "Privacy — Overt" };

export default function Privacy() {
  return (
    <div className="min-h-screen px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="flex items-center gap-2 mb-12">
          <SignalMark className="w-6 h-6" />
          <span className="text-sm font-semibold text-slate-400">overt</span>
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: May 2026</p>

        <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-white font-semibold">What we handle</h2>
            <p>
              When you upload a ChatGPT export, Overt reads it to extract your own
              messages and generate a report. The file is processed in memory for
              that single request and is not written to a database or long-term
              storage.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Third-party processing</h2>
            <p>
              To generate the report, a representative sample of your messages is
              sent to our model provider, Anthropic, via OpenRouter. They process
              it to return the report and are bound by their own terms. We do not
              use your conversations to train any model.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Payments</h2>
            <p>
              Payments are handled by Stripe. We never see or store your card
              details. We retain the Stripe checkout reference only to verify that
              a report was paid for.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Contact</h2>
            <p>
              Questions about your data:{" "}
              <a href="mailto:cameron.moir1990@gmail.com" className="text-indigo-400 hover:underline">
                cameron.moir1990@gmail.com
              </a>
              .
            </p>
          </section>

          <p className="text-slate-600 text-xs border-t border-slate-800 pt-6">
            This is a plain-language summary, not formal legal advice. It will be
            replaced with reviewed legal text before any wide launch.
          </p>
        </div>
      </div>
    </div>
  );
}
