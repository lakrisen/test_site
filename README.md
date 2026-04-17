# Quiz Platform Testbed

Separate sandbox for learning the web stack around `/Users/lakrisen/Coding/games/platform_cont` without touching the main project.

## Goal

Use this workspace to practice:

- loading quiz data from an API instead of a local CSV
- building a teacher-facing web UI
- creating session codes for students
- storing attempts and scores
- swapping manual quiz entry for AI generation later

## Proposed Structure

```text
website/
├── apps/
│   ├── api/
│   ├── student-game/
│   └── teacher-dashboard/
├── docs/
│   ├── architecture.md
│   └── roadmap.md
├── packages/
│   └── shared/
└── README.md
```

## What Each App Does

### `apps/student-game`

Phaser-based student game. This should stay conceptually close to `platform_cont`.

First milestone:

- show a join screen
- accept a session code
- fetch question data from the API
- inject the question set into Phaser

### `apps/teacher-dashboard`

Teacher-facing web app.

First milestone:

- create a quiz manually
- create a session code
- view session leaderboard

### `apps/api`

Backend for quiz data, sessions, and attempt storage.

First milestone:

- return one hardcoded quiz for one hardcoded session code
- accept a score submission

### `packages/shared`

Shared data contracts.

Use this for:

- quiz object shapes
- session response shapes
- validation helpers

Keeping these shared reduces frontend/backend drift.

## Recommended Build Order

1. Build `apps/api` with one hardcoded session.
2. Connect `apps/student-game` to fetch questions by session code.
3. Add a minimal teacher dashboard.
4. Add persistence.
5. Add AI generation after the manual flow works.

## Relationship To `platform_cont`

This is not a rewrite. It is a safe sandbox.

The main transfer path later is:

- move Phaser scene logic and assets into `apps/student-game`
- replace local CSV loading with API fetching
- keep question rendering and answer collision logic from `platform_cont`

See [docs/architecture.md](/Users/lakrisen/Coding/website/docs/architecture.md) for the detailed map.
