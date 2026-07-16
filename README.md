# Ogadental — Learn Dentistry

A mobile-first dentistry learning academy for Ogabek: explore modules, follow a flexible path, practice with a five-card daily review, and optionally sync progress across devices with a private PIN.

## Features

- 6 modules / 46 topics with compact media-rich lessons
- Interactive tooth chart, anatomy hotspots, explorers, and procedure steppers
- Recommended learning path (never locked)
- Daily flashcard review with gentle streaks
- Optional module quizzes
- Offline-first progress with PIN unlock sync (Supabase)
- Images and short captioned clips stored in `public/`

## Develop

```bash
npm install
cp .env.example .env.local   # fill secrets
npm run dev
```

## Sync PIN

Owner-set PIN for cross-device sync is configured via the `LEARNER_PIN` environment variable (4 digits).

## Deploy

Connected to GitHub → Vercel. Production: [ogadental.vercel.app](https://ogadental.vercel.app)

Required Vercel env vars:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SYNC_SECRET`
- `SESSION_SECRET`
- `LEARNER_PIN`

## Note

Educational content for beginners — not professional clinical advice.
