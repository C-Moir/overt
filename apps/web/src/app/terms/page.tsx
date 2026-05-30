import Link from "next/link";
import { SignalMark } from "@/components/SignalMark";

export const metadata = { title: "Terms — Overt" };

export default function Terms() {
  return (
    <div className="min-h-screen px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="flex items-center gap-2 mb-12">
          <SignalMark className="w-6 h-6" />
          <span className="text-sm font-semibold text-slate-400">overt</span>
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Terms of Use</h1>
        <p className="text-slate-500 text-sm mb-10">Last updated: May 2026</p>

        <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-white font-semibold">What you get</h2>
            <p>
              For a one-time $20 payment, Overt generates a single Psych Review
              report from the ChatGPT export you upload. The report is an
              AI-generated interpretation, not professional, medical, or
              psychological advice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Use it sensibly</h2>
            <p>
              The score and findings are a mirror, not a diagnosis. Don't treat
              the output as clinical fact. Upload only data that's yours to
              upload.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Refunds</h2>
            <p>
              If generation fails on our end and we can't produce a report, email
              us and we'll refund the payment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white font-semibold">Contact</h2>
            <p>
              <a href="mailto:cameron.moir1990@gmail.com" className="text-indigo-400 hover:underline">
                cameron.moir1990@gmail.com
              </a>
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
