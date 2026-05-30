'use client';

import { useEffect, useRef, useState } from 'react';
import type { ParseResult } from '@/lib/parsers/types';

type Stage = 'checking' | 'unpaid' | 'idle' | 'parsing' | 'generating' | 'done' | 'error';

// ---------- markdown rendering ----------

function formatInline(text: string, keyBase: string) {
  const nodes: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) {
      nodes.push(<strong key={`${keyBase}-${i++}`} className="font-semibold text-white">{tok.slice(2, -2)}</strong>);
    } else {
      nodes.push(<em key={`${keyBase}-${i++}`} className="text-slate-400">{tok.slice(1, -1)}</em>);
    }
    last = regex.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function isQuoteBlock(block: string) {
  const stripped = block.replace(/^\*|\*$/g, '').trim();
  return /^["“'].+["”']$/.test(stripped);
}

function SectionBody({ body }: { body: string }) {
  const blocks = body.split(/\n{2,}/).map(b => b.trim()).filter(Boolean);

  return (
    <div className="space-y-3">
      {blocks.map((block, i) => {
        if (block.startsWith('### ')) {
          const nl = block.indexOf('\n');
          const heading = nl === -1 ? block.slice(4) : block.slice(4, nl);
          const rest = nl === -1 ? '' : block.slice(nl + 1).trim();
          return (
            <div key={i} className="space-y-1.5 pt-1">
              <h5 className="text-sm font-semibold text-indigo-300">{heading}</h5>
              {rest && <p className="text-slate-300 text-sm leading-relaxed">{formatInline(rest, `b${i}`)}</p>}
            </div>
          );
        }
        if (isQuoteBlock(block)) {
          const clean = block.replace(/^\*|\*$/g, '').trim();
          return (
            <blockquote key={i} className="border-l-2 border-indigo-600 pl-4 text-slate-400 italic text-sm">
              {clean}
            </blockquote>
          );
        }
        return (
          <p key={i} className="text-slate-300 text-sm leading-relaxed">
            {formatInline(block, `b${i}`)}
          </p>
        );
      })}
    </div>
  );
}

function parseReport(raw: string) {
  const sections: { title: string; body: string }[] = [];
  for (const part of raw.split(/^## /m).filter(Boolean)) {
    const nl = part.indexOf('\n');
    if (nl === -1) continue;
    sections.push({ title: part.slice(0, nl).trim(), body: part.slice(nl + 1).trim() });
  }
  return sections;
}

const TIER_COLOUR: Record<string, string> = {
  healthy: 'text-emerald-400',
  notable: 'text-slate-300',
  significant: 'text-amber-400',
  'advanced case': 'text-orange-400',
  critical: 'text-red-400',
};

function ScoreBlock({ raw }: { raw: string }) {
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  const scoreLine = lines[0] ?? '';
  const quote = lines.slice(1).join(' ').trim();

  const scoreMatch = scoreLine.match(/(\d+)\s*\/\s*100/);
  const score = scoreMatch ? parseInt(scoreMatch[1]) : null;

  const tierMatch = scoreLine.match(/\d+\s*\/\s*100\s*[—-]\s*(.+)$/);
  const tier = tierMatch ? tierMatch[1].trim() : '';
  const tierColour = TIER_COLOUR[tier.toLowerCase()] ?? 'text-indigo-400';

  return (
    <div className="flex items-center gap-6">
      {score !== null && (
        <div className="shrink-0 text-center">
          <div className={`text-6xl font-bold ${tierColour}`}>{score}</div>
          <div className="text-xs text-slate-500 mt-0.5">/ 100</div>
        </div>
      )}
      <div className="min-w-0">
        {tier && <div className={`text-sm font-semibold uppercase tracking-wider ${tierColour}`}>{tier}</div>}
        {quote && (
          <p className="text-slate-300 italic text-base mt-1.5 leading-snug">
            “{quote.replace(/^["'“]|["'”]$/g, '')}”
          </p>
        )}
      </div>
    </div>
  );
}

// ---------- page ----------

const GENERATING_NOTES = [
  'Reading your conversations…',
  'Finding the patterns you repeat…',
  'Pulling the receipts…',
  'Working out what you avoid…',
  'Scoring it…',
];

export default function Dashboard() {
  const [stage, setStage] = useState<Stage>('checking');
  const [error, setError] = useState('');
  const [parseResult, setParseResult] = useState<ParseResult | null>(null);
  const [reportRaw, setReportRaw] = useState('');
  const [note, setNote] = useState(GENERATING_NOTES[0]);
  const sessionIdRef = useRef<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Verify payment on load.
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get('session_id');
    sessionIdRef.current = sessionId;

    fetch(`/api/verify?session_id=${encodeURIComponent(sessionId ?? '')}`)
      .then(r => r.json())
      .then(({ paid }) => setStage(paid ? 'idle' : 'unpaid'))
      .catch(() => setStage('unpaid'));
  }, []);

  // Rotate the status line while generating.
  useEffect(() => {
    if (stage !== 'generating') return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % GENERATING_NOTES.length;
      setNote(GENERATING_NOTES[i]);
    }, 4000);
    return () => clearInterval(id);
  }, [stage]);

  async function handleFile(file: File) {
    setStage('parsing');
    setError('');
    setReportRaw('');

    try {
      const fd = new FormData();
      fd.append('file', file);
      const parseRes = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!parseRes.ok) {
        const err = await parseRes.json();
        throw new Error(err.error ?? 'Upload failed');
      }
      const parsed: ParseResult = await parseRes.json();
      setParseResult(parsed);

      setStage('generating');
      const genRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: parsed.messages,
          stats: parsed.stats,
          sessionId: sessionIdRef.current,
        }),
      });

      if (!genRes.ok) {
        throw new Error(
          genRes.status === 402
            ? 'Payment could not be verified. Refresh from your checkout link.'
            : `Generation failed (${genRes.status}).`,
        );
      }

      const reader = genRes.body!.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setReportRaw(acc);
      }
      setStage('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStage('error');
    }
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  }
  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }

  const sections = parseReport(reportRaw);
  const scoreSection = sections.find(s => s.title === 'Score');
  const bodySections = sections.filter(s => s.title !== 'Score');

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-2xl mx-auto space-y-10">

        {/* Header */}
        <div>
          <div className="text-xs text-slate-500 font-mono mb-2 tracking-widest">OVERT · PSYCH REVIEW</div>
          <h1 className="text-3xl font-bold tracking-tight">Your report</h1>
          {parseResult && (stage === 'generating' || stage === 'done') && (
            <p className="text-slate-500 text-sm mt-2">
              {parseResult.stats.totalMessages.toLocaleString()} messages ·{' '}
              {parseResult.stats.totalConversations.toLocaleString()} conversations ·{' '}
              {parseResult.stats.oldestDate} → {parseResult.stats.newestDate}
            </p>
          )}
        </div>

        {/* Checking payment */}
        {stage === 'checking' && (
          <div className="text-center py-20 text-slate-500 text-sm animate-pulse">Verifying…</div>
        )}

        {/* Unpaid gate */}
        {stage === 'unpaid' && (
          <div className="border border-slate-800 rounded-2xl bg-slate-900/50 p-10 text-center space-y-4">
            <div className="text-4xl">🔒</div>
            <h2 className="text-xl font-semibold">Payment required</h2>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              Your report is one payment away. Once you check out you’ll land back here to upload your export.
            </p>
            <a
              href="/get-report"
              className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              Get your report — $20
            </a>
          </div>
        )}

        {/* Upload (paid, ready) */}
        {(stage === 'idle' || stage === 'error') && (
          <div className="space-y-6">
            <div
              className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center cursor-pointer hover:border-indigo-600 hover:bg-slate-900/40 transition-colors"
              onClick={() => fileRef.current?.click()}
              onDrop={onDrop}
              onDragOver={e => e.preventDefault()}
            >
              <div className="text-4xl mb-4">📁</div>
              <p className="text-slate-200 font-medium">Drop your ChatGPT export here</p>
              <p className="text-slate-500 text-sm mt-1">or click to browse — the <span className="font-mono">.zip</span> file</p>
              <input ref={fileRef} type="file" accept=".zip" className="hidden" onChange={onFileChange} />
            </div>

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}

            <p className="text-xs text-slate-600 text-center">
              Don’t have it yet?{' '}
              <a href="https://chat.openai.com/#settings/DataControls" target="_blank" rel="noreferrer" className="underline">
                ChatGPT → Settings → Data Controls → Export data
              </a>
              . The download link arrives by email.
            </p>
          </div>
        )}

        {/* Parsing */}
        {stage === 'parsing' && (
          <div className="text-center py-20">
            <div className="text-2xl mb-4 animate-pulse">📂</div>
            <p className="text-slate-400 text-sm">Reading your export…</p>
          </div>
        )}

        {/* Generating / done */}
        {(stage === 'generating' || stage === 'done') && (
          <div className="border border-indigo-800/40 rounded-2xl bg-slate-900 overflow-hidden shadow-2xl shadow-indigo-950/30">
            {scoreSection && (
              <div className="border-b border-slate-800 px-8 py-7 bg-gradient-to-br from-slate-900 to-slate-950">
                <ScoreBlock raw={scoreSection.body} />
              </div>
            )}

            <div className="px-8 py-7 space-y-8">
              {bodySections.map(s => (
                <div key={s.title} className="space-y-3">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{s.title}</h4>
                  <SectionBody body={s.body} />
                </div>
              ))}

              {stage === 'generating' && (
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <span className="inline-block w-2 h-4 bg-indigo-400 animate-pulse" />
                  {note}
                </div>
              )}
            </div>

            {stage === 'done' && (
              <div className="border-t border-slate-800 px-8 py-5 bg-slate-950/50 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-600">Generated from your data. Not stored.</p>
                <button
                  onClick={() => { setStage('idle'); setParseResult(null); setReportRaw(''); }}
                  className="text-xs text-slate-400 hover:text-white transition-colors underline"
                >
                  Run again
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
