const BASE_URL = 'https://openrouter.ai/api/v1';

// Model tiers. Judgment-heavy reports run on Opus 4.8 (the contextual reasoning
// the Psych Review relies on, e.g. discounting caps-lock as non-signal). Cheaper
// models handle counting and summarising. Each overridable via env.
export const MODELS = {
  opus:   process.env.OPENROUTER_MODEL_OPUS   || 'anthropic/claude-opus-4.8',
  sonnet: process.env.OPENROUTER_MODEL_SONNET || 'anthropic/claude-sonnet-4.5',
  flash:  process.env.OPENROUTER_MODEL_FLASH  || 'google/gemini-2.0-flash-001',
} as const;

export type ModelTier = keyof typeof MODELS;

// Back-compat default for any single-report path.
export const REPORT_MODEL = MODELS.opus;

interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// Returns a ReadableStream of text chunks (decoded SSE delta content).
export function streamCompletion(
  prompt: string,
  model: string = REPORT_MODEL,
  apiKey: string,
): ReadableStream<Uint8Array> {
  const messages: OpenRouterMessage[] = [
    { role: 'user', content: prompt },
  ];

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      let res: Response;
      try {
        res = await fetch(`${BASE_URL}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://overt.streamables.live',
            'X-Title': 'Overt',
          },
          body: JSON.stringify({
            model,
            messages,
            stream: true,
            max_tokens: 4000,
          }),
        });
      } catch (err) {
        controller.error(err);
        return;
      }

      if (!res.ok) {
        const body = await res.text();
        controller.error(new Error(`OpenRouter ${res.status}: ${body}`));
        return;
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';   // keep incomplete line in buffer

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            controller.close();
            return;
          }
          try {
            const json = JSON.parse(data);
            const text: string = json.choices?.[0]?.delta?.content ?? '';
            if (text) controller.enqueue(encoder.encode(text));
          } catch {
            // malformed chunk — skip
          }
        }
      }

      controller.close();
    },
  });
}
