import type { UserMessage } from './parsers/types';

// Pick a representative, DETERMINISTIC sample so the same upload always yields
// the same report. 70% weighting to the most recent messages, 30% evenly
// spaced across the older history for longitudinal signal. Capped at maxChars.
export function selectSample(messages: UserMessage[], maxChars = 60_000): UserMessage[] {
  if (messages.length === 0) return [];

  const recentCount = Math.floor(messages.length * 0.7);
  const recent = messages.slice(0, recentCount);
  const older = messages.slice(recentCount);

  // Evenly-spaced stride sample of the older set (deterministic, no shuffle).
  const olderTake = Math.ceil(messages.length * 0.3);
  const olderSample: UserMessage[] = [];
  if (older.length > 0) {
    const step = older.length > olderTake ? older.length / olderTake : 1;
    for (let i = 0; i < older.length && olderSample.length < olderTake; i += step) {
      olderSample.push(older[Math.floor(i)]);
    }
  }

  const pool = [...recent, ...olderSample];

  const out: UserMessage[] = [];
  let chars = 0;
  for (const m of pool) {
    if (chars + m.text.length > maxChars) break;
    out.push(m);
    chars += m.text.length;
  }
  return out;
}
