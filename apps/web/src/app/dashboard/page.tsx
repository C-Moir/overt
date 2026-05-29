'use client';

import { useRef, useState } from 'react';
import type { ParseResult } from '@/lib/parsers/types';

type Stage = 'idle' | 'parsing' | 'generating' | 'done' | 'error';

const MODELS = [
  {
    id: 'anthropic/claude-opus-4',
    label: 'Claude Opus 4',
    tag: 'Best',
    note: 'Deepest analysis. ~60s.',
    tagClass: 'bg-indigo-900 text-indigo-300 border-indigo-700',
  },
  {
    id: 'anthropic/claude-sonnet-4-5',
    label: 'Claude Sonnet 4.5',
    tag: 'Fast',
    note: 'Good results. ~20s.',
    tagClass: 'bg-slate-800 text-slate-300 border-slate-700',
  },
  {
    id: 'google/gemini-2.5-pro',
    label: 'Gemini 2.5 Pro',
    tag: 'Alt',
    note: 'Google\'s best. ~30s.',
    tagClass: 'bg-slate-800 text-slate-300 border-slate-700',
  },
  {
    id: 'openai/gpt-4o',
    label: 'GPT-4o',
    tag: 'Alt',
    note: 'OpenAI. ~25s.',
    tagClass: 'bg-slate-800 text-slate-300 border-slate-700',
  },
] as const;

function ReportSection({ title, children }: { title: string; children: string }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</h4>
      <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{children}</div>
    </div>
  );
}

function parseReport(raw: string) {
  const sections: { title: string; body: string }[] = [];
  const parts = raw.split(/^## /m).filter(Boolean);
  for (const part of parts) {
    const newline = part.indexOf('\n');
    if (newline === -1) continue;
    const title = part.slice(0, newline).trim();
    const body = part.slice(newline + 1).trim();
    sections.push({ title, body });
  }
  return sections;
}

function ScoreBlock({ raw }: { raw: string }) {
  const lines = raw.split('\n').filter(Boolean);
  const scoreLine = lines[0] ?? '';
  const quote = lines.slice(1).join(' ').trim();
  const match = scoreLine.match(/(\d+)\s*\/\s*100/);
  const score = match ? parseInt(match[1]) : null;

  return (
    <div className="flex items-start gap-6">
      {score !== null && (
        <div className="shrink-0 text-center">
          <div className="text-5xl font-bold text-indigo-400">{score}</div>
          <div className="text-xs text-slate-500 mt-0.5">/ 100</div>
        </div>
      )}
      <div>
        <p className="text-slate-300 text-sm font-medium">{scoreLine}</p>
        {quote && (
          <p className="text-slate-400 italic text-sm mt-2">"{quote.replace(/^["']|["']$/g, '')}"</p>
        )}
      </div>
    </div>
  );
}

function ModelSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Model</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODELS.map(m => (
          <button
            key={m.id}
            onClick={() => onChange(m.id)}
            className={`rounded-xl border px-3 py-3 text-left transition-colors ${
              value === m.id
                ? 'border-indigo-600 bg-indigo-950/60'
                : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-xs font-medium text-white truncate">{m.label}</span>
              <span className={`shrink-0 text-xs border rounded-full px-1.5 py-px ${m.tagClass}`}>
                {m.tag}
              </span>
            </div>
            <p className="text-xs text-slate-500">{m.note}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stage, setStage] = useState<Stage>('idle');
  const [error, setError] = useState('');
  const [parseResult, setParseResult] = useState<ParseResult | null>(null);
  const [reportRaw, setReportRaw] = useState('');
  const [selectedModel, setSelectedModel] = useState<string>(MODELS[0].id);
  const fileRef = useRef<HTMLInputElement>(null);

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
          model: selectedModel,
        }),
      });

      if (!genRes.ok) {
        throw new Error(`Generation failed: ${genRes.status}`);
      }

      const reader = genRes.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setReportRaw(accumulated);
      }

      setStage('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStage('error');
    }
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  const sections = parseReport(reportRaw);
  const scoreSection = sections.find(s => s.title === 'Score');
  const bodySections = sections.filter(s => s.title !== 'Score');

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-3xl mx-auto space-y-10">

        <div>
          <div className="text-xs text-slate-500 font-mono mb-2">OVERT · PSYCH REVIEW</div>
          <h1 className="text-3xl font-bold">Your report</h1>
          {parseResult && (
            <p className="text-slate-400 text-sm mt-2">
              {parseResult.stats.totalMessages.toLocaleString()} messages ·{' '}
              {parseResult.stats.totalConversations.toLocaleString()} conversations ·{' '}
              {parseResult.stats.provider}
            </p>
          )}
        </div>

        {(stage === 'idle' || stage === 'error') && (
          <div className="space-y-6">
            <ModelSelector value={selectedModel} onChange={setSelectedModel} />

            <div
              className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center cursor-pointer hover:border-indigo-600 transition-colors"
              onClick={() => fileRef.current?.click()}
              onDrop={onDrop}
              onDragOver={e => e.preventDefault()}
            >
              <div className="text-4xl mb-4">📁</div>
              <p className="text-slate-300 font-medium">Drop your export here or click to browse</p>
              <p className="text-slate-500 text-sm mt-2">
                ChatGPT: <span className="font-mono">data-export.zip</span>
                &nbsp;·&nbsp;
                Claude: <span className="font-mono">conversations.json</span>
              </p>
              <input
                ref={fileRef}
                type="file"
                accept=".zip,.json"
                className="hidden"
                onChange={onFileChange}
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <div className="text-xs text-slate-600 text-center space-y-1">
              <p>
                <a href="https://chat.openai.com/#settings/DataControls" target="_blank" rel="noreferrer" className="underline">ChatGPT</a>
                {' '}→ Settings → Data Controls → Export data
              </p>
              <p>
                <a href="https://claude.ai/settings/account" target="_blank" rel="noreferrer" className="underline">Claude</a>
                {' '}→ Settings → Account → Export data
              </p>
            </div>
          </div>
        )}

        {stage === 'parsing' && (
          <div className="text-center py-16">
            <div className="text-2xl mb-4 animate-pulse">📂</div>
            <p className="text-slate-400">Parsing your export...</p>
          </div>
        )}

        {(stage === 'generating' || stage === 'done') && (
          <div className="border border-indigo-800/50 rounded-2xl bg-slate-900 overflow-hidden">

            {scoreSection && (
              <div className="border-b border-slate-800 px-8 py-6">
                <ScoreBlock raw={scoreSection.body} />
              </div>
            )}

            <div className="px-8 py-6 space-y-8">
              {bodySections.map(s => (
                <ReportSection key={s.title} title={s.title}>
                  {s.body}
                </ReportSection>
              ))}

              {stage === 'generating' && (
                <span className="inline-block w-2 h-4 bg-indigo-400 animate-pulse ml-1" />
              )}
            </div>

            {stage === 'done' && (
              <div className="border-t border-slate-800 px-8 py-5 bg-slate-950/50 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500">Generated from your data. Not stored.</p>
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
