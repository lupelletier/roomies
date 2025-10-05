# Technical Implementation Plan

## Stack
- Frontend: Vite + React + TypeScript, CSS Modules
- State: lightweight (React state); later: Zustand/Redux if needed
- Storage: browser localStorage for MVP; interface designed to swap to API
- Deploy: GitHub Pages via Actions; Vite `base: './'`

## Architecture
- apps/web: SPA with routes (future), components for chores, roommates, points
- core modules: `lib/storage`, `lib/points`, `lib/scheduler` (MVP stubs)
- spec-driven: keep `spec/` as the source of truth, iterate specs first

## Security & Privacy
- No PII beyond usernames for MVP
- Local-only storage to avoid server data handling initially

## Accessibility
- Keyboard navigable, color-contrast friendly, semantic HTML

## Performance
- Lazy-load heavy routes later; MVP single bundle is fine

## Implementation Phases
1. Bootstrap app and CI/CD (this PR)
2. Static skeleton: pages and components placeholders
3. Local storage persistence for demo data
4. Points and leaderboard logic
5. Basic scheduler and fairness heuristic
6. Polish: styles, empty states, docs
