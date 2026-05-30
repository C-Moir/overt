// POST /api/generate
// Body: { messages, stats, sessionId }
// Verifies the Stripe session is paid, then streams the Psych Review markdown.

import { streamCompletion, REPORT_MODEL } from '@/lib/openrouter';
import { buildPsychReviewPrompt } from '@/lib/prompts/psych-review';
import { isSessionPaid } from '@/lib/verify-payment';
import type { UserMessage } from '@/lib/parsers/types';

export const runtime = 'nodejs';
export const maxDuration = 60;

interface RequestBody {
  messages: UserMessage[];
  stats: {
    totalMessages: number;
    totalConversations: number;
    oldestDate: string;
    newestDate: string;
  };
  sessionId?: string;
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response('OPENROUTER_API_KEY not configured', { status: 500 });
  }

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

  const { messages, stats } = body;
  if (!messages?.length) {
    return new Response('No messages provided', { status: 400 });
  }

  const prompt = buildPsychReviewPrompt(messages, stats);
  const stream = streamCompletion(prompt, REPORT_MODEL, apiKey);

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no',
    },
  });
}
