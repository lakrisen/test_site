# Teacher Dashboard App

Minimal teacher-facing dashboard for inspecting quiz sessions.

## Run

```bash
npm install
npm run dev
```

## Environment

Optional:

```bash
VITE_API_BASE_URL=http://localhost:3001
```

## Current Scope

- look up a session by code
- show session metadata
- show quiz questions
- show leaderboard

This app does not create quizzes yet because the current API does not support writes for teacher content.
