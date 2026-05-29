// POST /api/generate
// Body: { messages: UserMessage[], stats: Stats, model?: string }
// Streams the raw markdown report text back to the client.

import { streamCompletion, MODELS } from '@/lib/openrouter';
import { buildPsychReviewPrompt } from '@/lib/prompts/psych-review';
import type { UserMessage } from '@/lib/parsers/types';

export const maxDuration = 60;

interface RequestBody {
  messages: UserMessage[];
  stats: {
    totalMessages: number;
    totalConversations: number;
    oldestDate: string;
    newestDate: string;
  };
  model?: string;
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

  const { messages, stats, model } = body;

  if (!messages?.length) {
    return new Response('No messages provided', { status: 400 });
  }

  const prompt = buildPsychReviewPrompt(messages, stats);
  const chosenModel = model ?? MODELS.opus;

  const stream = streamCompletion(prompt, chosenModel, apiKey);

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no',
    },
  });
}
