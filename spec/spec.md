# Roomies Product Spec

## Problem
Roommates struggle to keep chores fair and consistent. Motivation fades without feedback or recognition.

## Goals
- Make chore management simple, fair, and engaging.
- Provide transparency and history to reduce conflicts.
- Reward consistency with gamification elements.

## Users
- Household Admin: creates/joins a household, invites members, configures chores.
- Roommate: views assignments, completes chores, earns points.

## Core Features (MVP)
1. Household setup and invites
2. Chore catalog and schedule (daily/weekly/monthly)
3. Assignment engine that balances effort over time
4. Completion flow with optional proof (note/photo placeholder)
5. Gamification: points, streaks, simple leaderboard
6. History and basic analytics per roommate and per chore

## Non-Goals (MVP)
- Real-time chat
- Advanced identity provider integration
- Mobile apps (responsive web only for MVP)

## Success Metrics
- Weekly active households
- Percentage of chores completed on time
- Chore distribution fairness over 30 days

## Constraints & Assumptions
- Frontend-first MVP hosted on GitHub Pages
- Backend optional for MVP (local storage); future: serverless API
- Works on modern evergreen browsers
