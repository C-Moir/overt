const BASE_URL = 'https://openrouter.ai/api/v1';

// Report generation model. Opus 4.8 is the flagship — needed for the contextual
// judgment the Psych Review relies on (e.g. discounting caps-lock as non-signal).
// Overridable via env without a code change.
export const REPORT_MODEL = process.env.OPENROUTER_MODEL || 'anthropic/claude-opus-4.8';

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
