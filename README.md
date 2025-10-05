# Roomies

Roomies is a web app that helps roommates stay organized with daily and weekly chores by making it fun and fair. Built using Spec-Driven Development (SDD) with GitHub's Spec Kit.

## What you'll find here
- `spec/`: SDD artifacts (constitution, product spec, plan, tasks) used to guide development
- `apps/web/`: Vite + React + TypeScript frontend
- `.github/workflows/deploy.yml`: GitHub Pages deployment pipeline

## Requirements
- macOS/Linux with zsh
- Git
- Node.js 18+ and npm 9+ (for the frontend)
- Python 3.11+ and [uv](https://docs.astral.sh/uv/) (for Spec Kit CLI)

## Spec-Driven Development with Spec Kit
Spec Kit turns specs into executable plans and tasks the AI agent can follow. Core workflow:

1) Install Specify CLI (one-time)

```zsh
# install uv if you don't have it
curl -LsSf https://astral.sh/uv/install.sh | sh

# make sure your shell picks up uv (restart terminal if needed)
uv --version

# install the Specify CLI from the official repo
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# verify installation
specify check
```

2) Initialize the project structure (already done here; for reference):

```zsh
# If starting fresh elsewhere, this would initialize your folder
specify init roomies --ai copilot --script sh
```

3) Drive development via slash commands in your AI coding agent:
- `/constitution` — Define guiding principles
- `/specify` — Describe features & user stories (the what/why)
- `/clarify` — Resolve ambiguities
- `/plan` — Choose tech stack and architecture
- `/tasks` — Generate actionable tasks
- `/analyze` — Check coverage/consistency
- `/implement` — Execute tasks to build features

The current draft artifacts are under `spec/`. Iterate there first, then implement.

## Local development (frontend)
From repo root:

```zsh
# install dependencies for the web app using npm workspaces
npm install

# start dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

The app runs at http://localhost:5173 during development.

## Deploying to GitHub Pages
This repo includes a Pages workflow using Actions.

One-time repo setup:
1) Create a repository on GitHub (e.g., `your-username/roomies`).
2) Push this code to GitHub.
3) In the repo settings, go to Pages and set "Build and deployment" to "GitHub Actions".

On every push to `main`, the workflow will:
- Install Node
- Build the Vite app
- Upload the static site artifact
- Deploy it to GitHub Pages

Notes:
- Vite is configured with `base: './'` so it works under Pages subpaths.
- The published site URL will be `https://<your-username>.github.io/<repo>/`.

## Roadmap (initial)
- Authentication (invite roommates)
- Household setup and member management
- Chore catalog and scheduling
- Gamification: points, streaks, badges
- Fairness engine: balanced assignment over time
- Notifications/reminders
- History/audit and conflict resolution

## License
MIT