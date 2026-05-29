export interface UserMessage {
  date: string;       // YYYY-MM-DD
  text: string;
  convTitle?: string;
}

export interface ParseResult {
  messages: UserMessage[];
  stats: {
    totalMessages: number;
    totalConversations: number;
    oldestDate: string;
    newestDate: string;
    provider: 'chatgpt' | 'claude' | 'unknown';
  };
}
