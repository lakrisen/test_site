# API App

Mock backend for quiz sessions, questions, and student attempts.

## Scripts

- `npm run dev`
- `npm start`

## Endpoints

- `GET /api/health`
- `GET /api/sessions/:code`
- `GET /api/sessions/:code/questions`
- `GET /api/sessions/:code/leaderboard`
- `POST /api/attempts`

## Notes

This app uses in-memory mock data on purpose. Restarting the server resets quizzes, sessions, and attempts.
