import type { UserMessage } from '../parsers/types';

interface Stats {
  totalMessages: number;
  totalConversations: number;
  oldestDate: string;
  newestDate: string;
}

// Builds the Psych Review prompt. `messages` is the already-sampled set the
// caller wants analysed; `stats` describes the full corpus it was drawn from.
export function buildPsychReviewPrompt(messages: UserMessage[], stats: Stats): string {
  const formatted = messages
    .map(m => `[${m.date}] ${m.text}`)
    .join('\n\n---\n\n');

  return `You are generating a psychological profile of a person based on their AI conversation history.

CORPUS STATISTICS:
- User messages in corpus: ${stats.totalMessages} (showing ${messages.length} representative messages below)
- Conversations: ${stats.totalConversations}
- Date range: ${stats.oldestDate} to ${stats.newestDate}

USER MESSAGES (chronological sample, newest first):
${formatted}

---

INSTRUCTIONS:
Generate a Psychological Profile. Every finding must be backed by at least one direct quote from the messages above.

Rules:
- Be specific and evidenced. "You abandon projects" is weak. "You abandoned work at the same inflection point across 8 conversations — when problem-solving ends and execution starts" is strong.
- Take a position. No hedging ("it seems like", "you might"). State what the data shows.
- If a message is in ALL CAPS but the same message or nearby context explains it as a keyboard state (e.g. "caps lock is on/stuck/broken"), treat it as neutral — do not flag it as emotional intensity or aggression.
- Score 0–100: higher = more pronounced patterns and lower self-awareness. This is not a pathology score.
- The report will be read by the person themselves. Be direct but not cruel.
- Cite quotes in italics like this: *"exact quote from their message"*

OUTPUT FORMAT (use these exact markdown headers, no others):

## Primary Pattern
2-3 sentences describing the dominant pattern. Then 1-2 supporting quotes.

## Secondary Patterns

### [Pattern name]
1-2 sentences + 1 quote.

### [Pattern name]
1-2 sentences + 1 quote.

### [Pattern name]
1-2 sentences + 1 quote.

## Communication Style
How they write to AI — formality, framing, what they reveal about themselves in the way they ask. 2-3 sentences + 1 quote.

## Blind Spots
What the data suggests they don't see about themselves. 2-3 sentences. No quotes needed here.

## Score
[NUMBER]/100 — [TIER]
[One sentence that captures the dominant pattern. This is the headline quote.]

Tiers: 0–30 Healthy · 31–50 Notable · 51–70 Significant · 71–85 Advanced Case · 86–100 Critical`;
}
