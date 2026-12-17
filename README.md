# ScholarPath — Scholarship Discovery & Application Platform

A modern scholarship discovery and application management platform for high school and college students.

## Features

- **Personalized matching** — Compares student profile (GPA, major, state, activities, preferences) against real scholarship criteria and explains why a student matches.
- **Scholarship discovery** — Search and filter real scholarships (no essay, GPA requirements, amount, difficulty, match status).
- **Application tracker** — Statuses: Interested → Saved → Planning → In Progress → Submitted → Awaiting Results → Awarded / Not Awarded.
- **Deadline awareness** — Clear due dates and days remaining.
- **AI Scholarship Assistant** — Recommend matches, essay brainstorming, checklists, deadlines. Does **not** invent scholarships or guarantee awards.
- **Document center** — Essay drafts and reusable profile data.
- **Onboarding** — Multi-step academic, personal, and preference collection.
- **Auth (demo)** — Client-side signup/login with localStorage. Ready for Supabase Auth.

## Design

Minimal UI inspired by Linear, Notion, and Stripe. Clean white backgrounds, dark charcoal type, subtle borders, fully responsive.

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- React Context + localStorage (demo state)
- Seeded real scholarships from public sources (Niche, Sallie Mae, Scholarships360, Bold.org, College Board, etc.)

## Run locally

```bash
cd scholarpath
npm install
npm run dev
```

Open http://localhost:3000

Any email + password works for demo auth. Complete onboarding to see personalized matches.

## Important

1. No invented scholarships. Confirm all details on official provider sites.
2. Demo data lives in the browser. Production should use Supabase (or similar) with proper auth and privacy protections for minors.
3. AI assistant is rule-based over the local dataset. Connect a real LLM in production with strict no-fabrication prompts.

## Deploy

Best option: deploy to **Vercel** (free) — connect this repo and it will build automatically.

GitHub Pages is not ideal for this Next.js app (it needs a Node runtime or static export with limitations).
