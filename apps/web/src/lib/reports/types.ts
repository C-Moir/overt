import type { UserMessage } from '../parsers/types';
import type { ModelTier } from '../openrouter';

export interface CorpusStats {
  totalMessages: number;
  totalConversations: number;
  oldestDate: string;
  newestDate: string;
}

// Minimum plan that unlocks a report.
//   entry = the $20 one-time Report
//   all   = All Reports subscription and above
export type ReportAccess = 'entry' | 'all';

export interface ReportDef {
  id: string;
  name: string;
  access: ReportAccess;
  model: ModelTier;
  blurb: string;
  // Builds the full prompt. `prior` is an optional previous run of the same
  // report (used by Growth Tracking to compute a delta).
  buildPrompt: (messages: UserMessage[], stats: CorpusStats, prior?: string) => string;
}
