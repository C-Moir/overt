import type { ReportDef } from './types';
import * as p from './prompts';

// The eight reports. `access` gates by plan; `model` routes to a tier.
export const REPORTS: ReportDef[] = [
  {
    id: 'psych-review',
    name: 'Psych Review',
    access: 'entry',
    model: 'opus',
    blurb: 'Behavioural patterns, cognitive tells, what you avoid, how you collapse under pressure.',
    buildPrompt: p.psychReview,
  },
  {
    id: 'psychosis-score',
    name: 'Psychosis Score',
    access: 'entry',
    model: 'opus',
    blurb: '0–100 rating with a tier label and a single headline quote.',
    buildPrompt: p.psychosisScore,
  },
  {
    id: 'skills-inventory',
    name: 'Skills Inventory',
    access: 'all',
    model: 'sonnet',
    blurb: 'Not what you claim — what you have actually done. Evidenced and countable.',
    buildPrompt: p.skillsInventory,
  },
  {
    id: 'completion-tracker',
    name: 'Completion Tracker',
    access: 'all',
    model: 'sonnet',
    blurb: 'Projects started vs shipped vs abandoned, and where they stall.',
    buildPrompt: p.completionTracker,
  },
  {
    id: 'ai-roi',
    name: 'AI ROI',
    access: 'all',
    model: 'flash',
    blurb: 'Estimated hours and cost saved via AI assistance.',
    buildPrompt: p.aiRoi,
  },
  {
    id: 'employer-profile',
    name: 'Employer Profile',
    access: 'all',
    model: 'opus',
    blurb: 'Evidence of capability for a potential employer. Shareable.',
    buildPrompt: p.employerProfile,
  },
  {
    id: 'coaching-report',
    name: 'Coaching Report',
    access: 'all',
    model: 'opus',
    blurb: 'A brief about a client, for their coach to act on.',
    buildPrompt: p.coachingReport,
  },
  {
    id: 'growth-tracking',
    name: 'Growth Tracking',
    access: 'all',
    model: 'sonnet',
    blurb: 'Quarterly delta — are you getting better or grinding in place?',
    buildPrompt: p.growthTracking,
  },
];

export const REPORTS_BY_ID: Record<string, ReportDef> = Object.fromEntries(
  REPORTS.map(r => [r.id, r]),
);

export function getReport(id: string): ReportDef | undefined {
  return REPORTS_BY_ID[id];
}
