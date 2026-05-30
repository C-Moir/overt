// Claude.ai exports a single JSON file (no ZIP)
import type { ParseResult, UserMessage } from './types';

interface ClaudeMessage {
  uuid: string;
  text: string;
  sender: 'human' | 'assistant';
  created_at: string;
}

interface ClaudeConversation {
  uuid: string;
  name?: string;
  created_at: string;
  chat_messages: ClaudeMessage[];
}

export function parseClaudeJson(raw: string): ParseResult {
  const conversations: ClaudeConversation[] = JSON.parse(raw);

  const messages: UserMessage[] = [];

  for (const conv of conversations) {
    const title = conv.name || 'Untitled';
    for (const msg of conv.chat_messages ?? []) {
      if (msg.sender !== 'human') continue;
      const text = (msg.text ?? '').trim();
      if (!text || text.length < 15) continue;

      const date = msg.created_at
        ? msg.created_at.split('T')[0]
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
      provider: 'claude',
    },
  };
}
