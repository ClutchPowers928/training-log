# Training log

A personal workout tracker that installs on an iPhone Home Screen and works offline.

- Gym lifts (weight × reps), calisthenics reps and timed holds, rest timer
- Calisthenics skill ladders (planche, front lever, muscle-up and more) that unlock as goals are hit
- Progress charts, history, Hevy CSV import
- Bodyweight, calories and protein
- Suggested workout, next-weight targets, muscle recovery and pattern spotting, all worked out on the phone
- Export for Claude (More tab) and an optional AI review of each workout

## How it works

- Plain HTML/JS, no build step. Main code is in `index.html`.
- Saves to the phone first (localStorage), then syncs to a Supabase table (`schema.sql`) when online.
- `sw.js` caches the app so it opens with no signal. Bump `VERSION` in `sw.js` when shipping changes.
- `config.js` holds the Supabase project URL and publishable key. Row-level security keeps each account's rows private.
- Hosted with GitHub Pages from the `main` branch.
- `supabase/functions/workout-ai` is the Edge Function behind the AI review. It uses the project's `GEMINI_API_KEY` secret.
