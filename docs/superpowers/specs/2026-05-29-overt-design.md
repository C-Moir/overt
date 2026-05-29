# Overt - Design Spec
**Date:** 2026-05-29  
**Status:** Approved (decisions locked in brainstorming session 37a86ec2)

---

## What It Is

Overt is a hosted SaaS product at `overt.streamables.live` that processes multi-provider AI conversation exports and generates behavioural insight reports.

Core value: you've been having thousands of AI conversations across ChatGPT, Claude, Gemini, and Grok. Overt reads all of them and tells you something true about yourself that you couldn't see from inside any one provider.

The underlying engine is llm-archive (OSS, MIT). Overt is the hosted productisation of it.

---

## Brand

- **Name**: Overt
- **Domain**: `overt.streamables.live`
- **Brand parent**: streamables.live
- **Logo**: Signal mark (radiating arcs), #6366F1 indigo on slate
- **Wordmark**: "overt" lowercase, system-ui 600

---

## Reports (8 + psychosis rating)

| Report | Model | Description |
|--------|-------|-------------|
| Psych Review | Sonnet | Behavioural patterns, cognitive tells, specific and uncomfortable |
| Psychosis Score | Sonnet | 0-100 score with tier label and headline quote |
| Skills Inventory | Sonnet | Not what you claim - what you've actually done, evidenced |
| Completion Tracker | Flash | Projects started vs shipped vs abandoned, with pattern |
| AI ROI | Flash | Estimated hours/cost saved via AI assistance |
| Employer Profile | Sonnet | Evidence-backed capability profile, shareable link |
| Coaching Report | Sonnet | Pre-session brief: patterns, blockers, momentum signals |
| Growth Tracking | Flash | Quarterly delta - are you getting better or grinding in place |

---

## Pricing

| Tier | Price | Included |
|------|-------|----------|
| Report | $20 one-time | Psych Review generated from uploaded data |
| Live | $5/month add-on | Auto-sync from Claude Code + semantic search |
| All Reports | $35/month | All 8 reports + live sync + search |
| Developer | $50/month | All reports + hosted MCP server + API key + priority processing |
| Coach | $250/month | Up to 20 client profiles, all report types, PDF exports |
| Enterprise | Custom (~$1,000+/mo) | Unlimited profiles, white-label, SSO/SAML, SLA, data residency |

Notes:
- No free tier. Sample report on landing page is pre-generated from anonymised data.
- Live ($5/month) stacks on any paid plan - converts one-time buyers to recurring.
- Coach has hard ceiling at 20 profiles - forces enterprise upgrade for teams.

---

## Architecture

```
D:/AI/candour/
  apps/
    web/          # Next.js 15 - landing, auth, dashboard, report viewer
    worker/       # Node.js - ZIP processing, report generation background jobs
  packages/
    core/         # Processing library - parsers, report generators, llm bridge
    db/           # Supabase schema, migrations, typed client
```

### Tech Stack
- **Frontend**: Next.js 15, App Router, Tailwind CSS
- **Auth**: Supabase Auth (email + OAuth)
- **Database**: Supabase (Postgres + pgvector for search)
- **Payments**: Stripe (subscriptions + one-time)
- **Deployment**: Vercel (web) + dedicated worker process
- **LLM**: OpenRouter (same as llm-archive - Flash for bulk, Sonnet for career-stakes reports)
- **File storage**: Supabase Storage (uploaded ZIPs, processing temp files)
- **Queue**: Supabase-native (pg_cron + table polling) - no Bull/Redis to manage

### Data Flow

1. User uploads ZIP → Supabase Storage → job row inserted
2. Worker polls job table → pulls ZIP → runs llm-archive parsers → inserts conversations
3. Worker queues report generation jobs (one per report type)
4. Report jobs call OpenRouter with user's conversation data → store output in reports table
5. Web app reads report rows → renders

### Live Sync (Developer tier)
- User installs local daemon (npm package: `overt-sync`)
- Daemon watches `~/.claude/projects/` for new JSONL files
- Diffs against last sync timestamp, pushes incremental updates to `/api/sync` using sync token
- Worker processes incremental updates → triggers report regeneration pass

---

## Landing Page Structure

1. **Hero**: "What do your AI conversations say about you?" - brief, no jargon
2. **Sample report**: Pre-generated Psych Review from anonymised data - shows quality
3. **How it works**: Upload → Process → Read (3 steps)
4. **Reports grid**: 8 cards, one per report type with teaser quote
5. **Pricing table**: All 6 tiers, Report tier prominent as entry point
6. **FAQ**: Privacy, data handling, provider support, what "live sync" means
7. **CTA**: Get your report ($20)

---

## Privacy Architecture

- User data encrypted at rest in Supabase
- No aggregate analytics on user content without explicit opt-in consent at signup
- Data deleted within 30 days of account cancellation (retained until then for re-processing)
- LLM processing disclosure: reports require sending conversation content to OpenRouter/Anthropic. Users consent explicitly at upload.
- Australian Privacy Act + GDPR baseline

---

## Build Order

**Sub-project 1: packages/core** (nothing else depends on anything else - build this first)
- Port llm-archive parsers (chatgpt, claude, gemini, grok)
- Report generator functions (one per report type)
- OpenRouter client wrapper

**Sub-project 2: packages/db**
- Supabase schema: users, jobs, conversations, messages, reports
- Migrations
- TypeScript types

**Sub-project 3: apps/web - landing + pricing**
- Landing page with pricing table
- Stripe checkout integration
- Sign up / sign in

**Sub-project 4: apps/worker**
- Job polling loop
- ZIP processing pipeline
- Report generation dispatch

**Sub-project 5: apps/web - dashboard**
- Upload flow
- Report viewer
- Employer Profile shareable link

---

## Marketing Plan

1. **Product-led virality**: Psych Report shareable card - users post theirs, reaches their followers
2. **In-person**: Brisbane tech events (River City Labs, QUT, AWS UG) - QR card: *"What do 400 AI conversations say about how you think?"*
3. **LinkedIn**: B2B angle - employer profiles, coaching
4. **Influencer seeding**: 15-20 AI/indie hacker accounts, free access, let the product sell itself
