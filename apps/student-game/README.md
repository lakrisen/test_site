# Student Game App

Minimal Phaser-based student client for the testbed.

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

## Flow

1. Student enters a session code and name.
2. App fetches session metadata and questions from the API.
3. Phaser starts a simple one-screen quiz arena.
4. App submits the result to the API.

No art assets are required yet. The current version uses Phaser graphics and text.
