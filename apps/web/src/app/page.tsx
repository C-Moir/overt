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
        <div className="flex items-center gap-4">
          <Link
            href="/sign-in"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/get-report"
            className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Get your report — $20
          </Link>
        </div>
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
          ChatGPT · Claude · Gemini · Grok
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
          What do your AI conversations
          <br />
          <span className="text-indigo-400">say about you?</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
          Upload your exports. Overt reads all of them — every provider, every
          account — and generates reports that tell you something true about how
          you think, work, and get stuck.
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
      body: "Download your conversation history from ChatGPT, Claude, Gemini, and Grok. Takes about 2 minutes per provider. All official export formats are supported.",
    },
    {
      n: "02",
      title: "Upload the ZIPs",
      body: "Drop one or more export files into Overt. Everything is processed on our servers, encrypted in transit and at rest. We do not train on your data.",
    },
    {
      n: "03",
      title: "Read your reports",
      body: "Eight LLM-generated reports across behaviour, skills, career readiness, and growth. Specific and evidence-backed — not generic personality profiling.",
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
      q: "What providers are supported?",
      a: "ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google Takeout), and Grok (xAI). Multi-account is supported — if you created multiple accounts to dodge rate limits, upload them all.",
    },
    {
      q: "Is my data private?",
      a: "Your data is encrypted at rest and in transit. We do not train on it and do not share it. Reports require sending your conversation content to an LLM provider (OpenRouter / Anthropic) — you consent to this explicitly at upload. Data is deleted within 30 days of account cancellation.",
    },
    {
      q: "What is live sync?",
      a: "Developer and All Reports subscribers can install a small local daemon (overt-sync) that watches their ~/.claude/projects/ directory. New Claude Code sessions flow into Overt automatically — no ZIP export needed. Reports regenerate on cadence.",
    },
    {
      q: "How accurate is the Gemini threading?",
      a: "Google Takeout's Gemini export has no conversation grouping — prompts are flat HTML. Overt clusters them by 15-minute time gaps. Accuracy is roughly 80%. This is disclosed in your report if Gemini data is present.",
    },
    {
      q: "Can I share my reports?",
      a: "The Employer Profile report on All Reports and above generates a shareable link. You control who sees it and can revoke access any time.",
    },
    {
      q: "What is the Coach tier for?",
      a: "Career coaches, productivity coaches, and anyone who consults on AI adoption. You get up to 20 client profiles with their own report suites and PDF exports. Clients do not need their own Overt account.",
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
