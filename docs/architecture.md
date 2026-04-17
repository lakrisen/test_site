# Architecture Notes

## Why Separate The Testbed

`platform_cont` already proves the game-side concept:

- Phaser game loop exists
- questions are loaded into the game
- answer boxes are driven by question data

The missing part is the web product around the game:

- teacher creates content
- backend stores content
- students join by code
- results are saved

This testbed isolates those concerns so you can experiment freely.

## Mapping From `platform_cont`

Current source project:

- static CSV at `/Users/lakrisen/Coding/games/platform_cont/public/data/quiz.csv`
- question parsing in `/Users/lakrisen/Coding/games/platform_cont/src/scenes/Load.js`
- answer flow in `/Users/lakrisen/Coding/games/platform_cont/src/scenes/PlayScene.js`

Testbed target:

- API returns quiz/session JSON
- student app converts JSON into the same `questions` structure used by Phaser
- teacher dashboard creates quizzes and sessions

## Folder Responsibilities

### `apps/student-game`

Owns:

- Phaser runtime
- join flow before game start
- loading questions from the API
- submitting attempts

Should not own:

- quiz authoring
- persistent storage
- AI generation

### `apps/teacher-dashboard`

Owns:

- quiz creation/editing
- session creation
- result viewing

Should not own:

- game runtime
- answer validation rules embedded in Phaser

### `apps/api`

Owns:

- quiz/session/attempt endpoints
- persistence
- AI generation orchestration later
- validation and normalization

### `packages/shared`

Owns:

- shared request/response shapes
- validation helpers
- sample mock data shapes

## Suggested Runtime Shape

### Student flow

1. Student opens the site.
2. Student enters a session code or visits a QR URL.
3. Student app requests session data from API.
4. Student game starts with the returned questions.
5. Student finishes and submits score/answers.

### Teacher flow

1. Teacher creates a quiz.
2. Teacher creates a live session for that quiz.
3. Session generates a short join code.
4. Students join with that code.
5. Teacher views attempts and leaderboard.

## Data Shape To Keep Stable

Even if storage changes later, keep a stable game-facing question format:

```js
{
  question: "What is 2 + 2?",
  answer1: "3",
  answer2: "4",
  answer3: "5",
  answer4: "6",
  correct: 2
}
```

This lets you reuse your Phaser question logic with minimal changes.
