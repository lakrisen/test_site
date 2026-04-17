# Testbed Roadmap

## Phase 1

Goal: replace local CSV with API-driven quiz loading.

Build:

- API route for `GET /api/sessions/:code/questions`
- student join page
- Phaser loader using remote data

## Phase 2

Goal: create teacher-controlled sessions.

Build:

- teacher quiz form
- session code generation
- teacher session view

## Phase 3

Goal: save and inspect results.

Build:

- attempt submission endpoint
- leaderboard endpoint
- teacher results page

## Phase 4

Goal: AI-assisted quiz creation.

Build:

- teacher enters syllabus topic
- backend generates draft questions
- teacher reviews before publishing

Do not put AI directly inside the game client. Keep it server-side.
