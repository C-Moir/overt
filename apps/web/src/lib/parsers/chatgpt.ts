import JSZip from 'jszip';
import type { ParseResult, UserMessage } from './types';

interface ChatGPTMapping {
  [nodeId: string]: {
    message?: {
      author?: { role: string };
      content?: { content_type: string; parts?: unknown[] };
      create_time?: number;
    };
  };
}

interface ChatGPTConversation {
  title?: string;
  mapping?: ChatGPTMapping;
}

export async function parseChatGPTZip(buffer: ArrayBuffer): Promise<ParseResult> {
  const zip = await JSZip.loadAsync(buffer);

  const convFile = zip.file('conversations.json');
  if (!convFile) throw new Error('conversations.json not found in ZIP');

  const raw = await convFile.async('string');
  const conversations: ChatGPTConversation[] = JSON.parse(raw);

  const messages: UserMessage[] = [];

  for (const conv of conversations) {
    const title = conv.title || 'Untitled';
    const mapping = conv.mapping || {};

    for (const node of Object.values(mapping)) {
      const msg = node.message;
      if (!msg) continue;
      if (msg.author?.role !== 'user') continue;

      const parts = msg.content?.parts ?? [];
      const text = parts
        .filter((p): p is string => typeof p === 'string')
        .join(' ')
        .trim();

      if (!text || text.length < 15) continue;

      const ts = msg.create_time;
      const date = ts
        ? new Date(ts * 1000).toISOString().split('T')[0]
        : '1970-01-01';

      messages.push({ date, text, convTitle: title });
    }
  }

  messages.sort((a, b) => b.date.localeCompare(a.date));

  const dates = messages.map(m => m.date).filter(Boolean);

  return {
    messages,
    stats: {
      totalMessages: messages.length,
      totalConversations: conversations.length,
      oldestDate: dates[dates.length - 1] ?? 'unknown',
      newestDate: dates[0] ?? 'unknown',
      provider: 'chatgpt',
    },
  };
}
