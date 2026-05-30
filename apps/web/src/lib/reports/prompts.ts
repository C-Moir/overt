import type { UserMessage } from '../parsers/types';
import type { CorpusStats } from './types';

// Shared formatting + header used by every report prompt.
function corpus(messages: UserMessage[], stats: CorpusStats): string {
  const formatted = messages.map(m => `[${m.date}] ${m.text}`).join('\n\n---\n\n');
  return `CORPUS STATISTICS:
- User messages in corpus: ${stats.totalMessages} (showing ${messages.length} representative messages below)
- Conversations: ${stats.totalConversations}
- Date range: ${stats.oldestDate} to ${stats.newestDate}

USER MESSAGES (chronological sample, newest first):
${formatted}`;
}

const CAPS_RULE =
  'If a message is in ALL CAPS but the same message or nearby context explains it as a keyboard state (e.g. "caps lock is on/stuck/broken"), treat it as neutral — do not read it as emotional intensity or aggression.';

// ---------------- Psych Review ----------------
export function psychReview(messages: UserMessage[], stats: CorpusStats): string {
  return `You are generating a psychological profile of a person from their AI conversation history.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Generate a Psychological Profile. Every finding must be backed by at least one direct quote.

Rules:
- Be specific and evidenced. "You abandon projects" is weak; "You abandoned work at the same inflection point across 8 conversations — when problem-solving ends and execution starts" is strong.
- Take a position. No hedging.
- ${CAPS_RULE}
- The report is read by the person themselves. Direct, not cruel.
- Cite quotes in italics: *"exact quote"*

OUTPUT FORMAT (use these exact ## headers, no others):

## Primary Pattern
2-3 sentences, then 1-2 supporting quotes.

## Secondary Patterns
### [Pattern name]
1-2 sentences + 1 quote.
### [Pattern name]
1-2 sentences + 1 quote.
### [Pattern name]
1-2 sentences + 1 quote.

## Communication Style
How they write to AI and what it reveals. 2-3 sentences + 1 quote.

## Blind Spots
What they don't see about themselves. 2-3 sentences.`;
}

// ---------------- Psychosis Score ----------------
export function psychosisScore(messages: UserMessage[], stats: CorpusStats): string {
  return `You are scoring how deep a person's relationship with AI tools has become, from their conversation history.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Produce a single "AI Psychosis Score" from 0-100. Higher = more all-consuming, more pronounced patterns, lower self-awareness. This is a cultural-commentary score, NOT a clinical diagnosis.

Rules:
- Anchor the number in evidence — volume, dependency language, identity fusion with the tools, inability to disengage.
- ${CAPS_RULE}
- Cite quotes in italics: *"exact quote"*

OUTPUT FORMAT (use these exact ## headers, no others):

## Score
[NUMBER]/100 — [TIER]
[One sentence headline that captures the dominant pattern.]

## Why
3-4 sentences justifying the number, with 1-2 quotes.

Tiers: 0–30 Healthy · 31–50 Notable · 51–70 Significant · 71–85 Advanced Case · 86–100 Critical`;
}

// ---------------- Skills Inventory ----------------
export function skillsInventory(messages: UserMessage[], stats: CorpusStats): string {
  return `You are auditing what a person has ACTUALLY done, based on their AI conversation history. Not what they claim — what the evidence shows.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Produce a Skills Inventory. Count and evidence real, demonstrated capability. Distinguish "asked about X" from "actually did X".

Rules:
- Be concrete and countable. "Wrote SQL" is weak; "Wrote and debugged 12 distinct SQL queries including 3 with window functions" is strong.
- Only credit skills with evidence in the messages. Cite quotes in italics: *"exact quote"*.
- ${CAPS_RULE}

OUTPUT FORMAT (use these exact ## headers, no others):

## Demonstrated Skills
A markdown list. Each item: **Skill** — what they did + evidence count.

## Strongest Area
2-3 sentences naming where the evidence is deepest + 1 quote.

## Claimed But Not Evidenced
Skills they reference having but show no working evidence of. 1-2 sentences. If none, say so.`;
}

// ---------------- Completion Tracker ----------------
export function completionTracker(messages: UserMessage[], stats: CorpusStats): string {
  return `You are analysing a person's project follow-through from their AI conversation history.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Identify distinct projects/initiatives and classify each as Shipped, Abandoned, or In Progress based on the evidence. Find the pattern in what stalls.

Rules:
- A project is "shipped" only with evidence of completion/launch/users. Default to "abandoned" or "in progress" otherwise.
- ${CAPS_RULE}
- Cite quotes in italics: *"exact quote"*

OUTPUT FORMAT (use these exact ## headers, no others):

## Tally
Started: [N] · Shipped: [N] · Abandoned: [N] · In progress: [N]

## Projects
A markdown list. Each: **Project** — status — one-line evidence.

## The Pattern
Where abandonment clusters — the common failure point. 2-3 sentences + 1 quote.`;
}

// ---------------- AI ROI ----------------
export function aiRoi(messages: UserMessage[], stats: CorpusStats): string {
  return `You are estimating the return on investment a person gets from AI tools, based on their conversation history.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Estimate hours and rough dollar value of work accomplished via AI assistance. Compare what they think they use it for vs what the evidence shows.

Rules:
- Be transparent about estimation method. Give ranges, not false precision.
- ${CAPS_RULE}

OUTPUT FORMAT (use these exact ## headers, no others):

## Estimated Value
Hours saved: [range] · Est. value: [range] (state the hourly rate assumed)

## What You Actually Use It For
Ranked list of real use categories by volume, with rough percentages.

## Perception Gap
What they say they use AI for vs the evidence. 2-3 sentences + 1 quote.`;
}

// ---------------- Employer Profile ----------------
export function employerProfile(messages: UserMessage[], stats: CorpusStats): string {
  return `You are writing a capability profile for a potential employer, based on a candidate's AI conversation history. This is shareable and high-stakes — be fair and evidence-bound.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Write an Employer Profile: evidence of how this person solves problems, what they have shipped, how they handle blockers. NOT a resume — behavioural evidence.

Rules:
- Professional, third-person, fair. No armchair psychology, no personal/sensitive inferences.
- Every claim evidenced. Cite quotes in italics: *"exact quote"*.
- ${CAPS_RULE}

OUTPUT FORMAT (use these exact ## headers, no others):

## Summary
3-4 sentences: what this person is demonstrably good at.

## How They Work
Problem-solving approach, with evidence. 3-4 sentences + 1-2 quotes.

## Strengths
A markdown list, each evidenced.

## Watch-Outs
Fair, professional flags an employer would want to know. 1-2 items. No cruelty.`;
}

// ---------------- Coaching Report ----------------
export function coachingReport(messages: UserMessage[], stats: CorpusStats): string {
  return `You are preparing a coaching brief about a CLIENT for their COACH, based on the client's AI conversation history. The coach will use this to deliver value in their sessions.

${corpus(messages, stats)}

---

INSTRUCTIONS:
Write a Coaching Report the coach can act on. Surface patterns, blockers, momentum, and concrete angles for intervention.

Rules:
- Address the coach, about the client. Practical and actionable.
- Every observation evidenced. Cite quotes in italics: *"exact quote"*.
- ${CAPS_RULE}

OUTPUT FORMAT (use these exact ## headers, no others):

## Client Snapshot
3-4 sentences: where this client is, in plain terms.

## Patterns To Work With
A markdown list of behavioural patterns relevant to coaching, each with evidence.

## Blockers
What's holding them back, evidenced. 2-3 sentences + 1 quote.

## Suggested Focus
3-4 concrete angles the coach could open with.`;
}

// ---------------- Growth Tracking ----------------
export function growthTracking(messages: UserMessage[], stats: CorpusStats, prior?: string): string {
  const priorBlock = prior
    ? `PREVIOUS REPORT (for delta comparison):\n${prior}\n\n---\n\n`
    : `No previous report exists yet — this is the baseline. Note that, and describe the current state as the starting point.\n\n`;

  return `You are tracking how a person is changing over time, based on their AI conversation history and a previous report.

${priorBlock}${corpus(messages, stats)}

---

INSTRUCTIONS:
Produce a Growth Tracking report. If a previous report exists, focus on the DELTA — what changed, improved, or regressed. If this is the baseline, set the starting markers.

Rules:
- Be specific about change. "You're improving" is weak; "In the earlier period you asked for solutions; now you frame the problem yourself first" is strong.
- ${CAPS_RULE}
- Cite quotes in italics: *"exact quote"*

OUTPUT FORMAT (use these exact ## headers, no others):

## Direction
One line: Improving · Holding · Slipping — plus a one-sentence why.

## What Changed
A markdown list of specific shifts, each with evidence. If baseline, list the markers being set.

## What To Watch
2-3 sentences on what the next report should check for.`;
}
