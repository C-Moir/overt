import Link from "next/link";
import { SignalMark } from "@/components/SignalMark";
import { PricingTable } from "@/components/PricingTable";
import { ReportsGrid } from "@/components/ReportsGrid";
import { SampleReport } from "@/components/SampleReport";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <ReportsGrid />
        <SampleReport />
        <PricingTable />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="border-b border-slate-800 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <SignalMark className="w-7 h-7" />
          <span className="text-lg font-semibold tracking-tight text-white">
            overt
          </span>
        </Link>
        <Link
          href="/get-report"
          className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Get your report — $20
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="px-6 py-24 text-center">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-400 bg-indigo-950 border border-indigo-800 rounded-full px-3 py-1 mb-8">
          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
          Reads your ChatGPT history
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
          What do your AI conversations
          <br />
          <span className="text-indigo-400">say about you?</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
          Upload your ChatGPT export. Overt reads what you actually said and
          writes one report that tells you something true about how you think,
          work, and get stuck.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/get-report"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            Get your Psych Report — $20
          </Link>
          <a
            href="#sample"
            className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            See a sample report
          </a>
        </div>
        <p className="text-sm text-slate-600 mt-4">
          One-time payment. No account required until you upload.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Export your data",
      body: "In ChatGPT: Settings → Data Controls → Export data. The download link arrives by email, usually within a few minutes.",
    },
    {
      n: "02",
      title: "Pay and upload",
      body: "Twenty dollars, no account. Drop the export ZIP into Overt. It's processed in memory to generate your report and not stored afterwards.",
    },
    {
      n: "03",
      title: "Read it",
      body: "One LLM-generated report: behavioural patterns, communication style, blind spots, and a score. Specific and evidence-backed — not a personality quiz.",
    },
  ];

  return (
    <section className="px-6 py-20 bg-slate-900/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          How it works
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="text-5xl font-bold text-slate-800 mb-4 font-mono">
                {s.n}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {s.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "What do I need to upload?",
      a: "Your ChatGPT export ZIP. In ChatGPT go to Settings → Data Controls → Export data, then upload the file that lands in your email. That's it.",
    },
    {
      q: "Is my data stored?",
      a: "No. Your export is parsed in memory to generate the report and discarded after the request. Generating the report does require sending a representative sample of your messages to an LLM provider (Anthropic, via OpenRouter) — you consent to this explicitly at checkout.",
    },
    {
      q: "How long does it take?",
      a: "About a minute. The report streams in as it's written, so you start reading before it's finished.",
    },
    {
      q: "Which model writes the report?",
      a: "Claude Opus — Anthropic's most capable model. It's the one that can hold context properly, like discounting a message that's in caps because you said your caps lock was stuck.",
    },
    {
      q: "Will it be nice to me?",
      a: "No. It's direct and evidence-backed — every claim is tied to something you actually wrote. If you want flattery, this isn't it.",
    },
    {
      q: "What about Claude, Gemini, Grok?",
      a: "ChatGPT only for now. Other providers are coming once the core report is proven. If you want one, get the ChatGPT report first and tell us.",
    },
  ];

  return (
    <section className="px-6 py-20 bg-slate-900/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          Questions
        </h2>
        <div className="space-y-8">
          {items.map((item) => (
            <div key={item.q} className="border-b border-slate-800 pb-8">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <SignalMark className="w-5 h-5 opacity-50" />
          <span className="text-sm text-slate-600">
            Overt by{" "}
            <a
              href="https://streamables.live"
              className="hover:text-slate-400 transition-colors"
            >
              streamables.live
            </a>
          </span>
        </div>
        <div className="flex gap-6 text-sm text-slate-600">
          <Link href="/privacy" className="hover:text-slate-400 transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-slate-400 transition-colors">
            Terms
          </Link>
          <a
            href="https://github.com/C-Moir/llm-archive"
            className="hover:text-slate-400 transition-colors"
          >
            OSS Engine
          </a>
        </div>
      </div>
    </footer>
  );
}
