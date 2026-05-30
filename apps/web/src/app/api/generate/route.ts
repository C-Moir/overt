// POST /api/generate
// Body: { reportId, messages, stats, sessionId, prior? }
// Verifies payment, routes to the right model for the report, streams markdown.

import { streamCompletion, MODELS } from '@/lib/openrouter';
import { getReport } from '@/lib/reports/registry';
import { isSessionPaid } from '@/lib/verify-payment';
import type { UserMessage } from '@/lib/parsers/types';
import type { CorpusStats } from '@/lib/reports/types';

export const runtime = 'nodejs';
export const maxDuration = 60;

interface RequestBody {
  reportId?: string;
  messages: UserMessage[];
  stats: CorpusStats;
  sessionId?: string;
  prior?: string;
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return new Response('OPENROUTER_API_KEY not configured', { status: 500 });

  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  // Payment gate — re-verified server-side so the API can't be called directly.
  if (!(await isSessionPaid(body.sessionId))) {
    return new Response('Payment required', { status: 402 });
  }

  const report = getReport(body.reportId ?? 'psych-review');
  if (!report) return new Response('Unknown report', { status: 400 });

  // NOTE: entry-tier sessions unlock 'entry' reports. 'all' reports require a
  // subscription entitlement — enforced once accounts/subscriptions land.

  if (!body.messages?.length) return new Response('No messages provided', { status: 400 });

  const prompt = report.buildPrompt(body.messages, body.stats, body.prior);
  const stream = streamCompletion(prompt, MODELS[report.model], apiKey);

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no',
    },
  });
}
