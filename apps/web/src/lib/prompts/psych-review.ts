import type { UserMessage } from '../parsers/types';

interface Stats {
  totalMessages: number;
  totalConversations: number;
  oldestDate: string;
  newestDate: string;
}

// Pick a representative sample: 70% most recent, 30% from older history.
// Cap at MAX_CHARS total.
const MAX_CHARS = 60_000;

function selectSample(messages: UserMessage[]): UserMessage[] {
  if (!messages.length) return [];

  const recent = messages.slice(0, Math.floor(messages.length * 0.7));
  const older  = messages.slice(Math.floor(messages.length * 0.7));

  // Shuffle older so we don't just take the newest of the old
  const shuffledOlder = [...older].sort(() => Math.random() - 0.5);

  const pool = [
    ...recent,
    ...shuffledOlder.slice(0, Math.ceil(messages.length * 0.3)),
  ];

  let chars = 0;
  const selected: UserMessage[] = [];
  for (const m of pool) {
    if (chars + m.text.length > MAX_CHARS) break;
    selected.push(m);
    chars += m.text.length;
  }
  return selected;
}

export function buildPsychReviewPrompt(messages: UserMessage[], stats: Stats): string {
  const sample = selectSample(messages);

  const formatted = sample
    .map(m => `[${m.date}] ${m.text}`)
    .join('\n\n---\n\n');

  return `You are generating a psychological profile of a person based on their AI conversation history.

CORPUS STATISTICS:
- User messages analysed: ${stats.totalMessages} (showing ${sample.length} in this prompt)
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
