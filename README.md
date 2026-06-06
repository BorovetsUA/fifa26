# World Cup USD Predictor

Telegram Mini App для бесплатных прогнозов точного счёта на ЧМ-2026 с призовым фондом `$50,000 USD`, рейтингами, инвайтами, лигами друзей, Telegram-ботом, API, админкой и Postgres seed-данными.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Drizzle ORM schema for Postgres
- Vercel Functions for API routes and Telegram bot webhook
- Server-side Telegram `initData` validation
- Seed-backed demo mode when `DATABASE_URL` is not configured

## Assets

GPT-generated production PNG assets:

- `public/assets/app-icon-gpt.png`
- `public/assets/trophy-hero-gpt.png`
- `public/assets/neon-football-gpt.png`

SVG fallbacks remain in `public/assets` for stadium strip and avatars. See `public/assets/asset-manifest.json` and `docs/asset-prompts.md`.

## Run

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` for production-like auth and database behavior.

Production setup is in `docs/production-setup.md`.
GitHub + DigitalOcean deployment steps are in `docs/digitalocean-deploy.md`.

For a new Postgres database, apply `drizzle/0001_initial.sql` and `drizzle/0002_seed_core.sql` first. Regenerate `0002_seed_core.sql` from `src/lib/fixture-data.ts` with:

```bash
npm run seed:sql
```

## Routes

- `/app` - Telegram Mini App public UI
- `/admin` - desktop admin panel shell
- `/api/telegram/auth` - Telegram Mini App auth and user bootstrap
- `/api/telegram/webhook` - Telegram bot webhook
- `/api/app/bootstrap` - public app bootstrap data
- `/api/matches` - match list
- `/api/predictions/draft` and `/api/predictions/confirm` - prediction flow
- `/api/leaderboards` - public leaderboards without hidden fields
- `/api/invites`, `/api/friend-leagues`, `/api/profile`
- `/api/admin/actions` - admin mutations for results, playoff publication, USD prize review, and notifications
- `/api/admin/login` and `/api/admin/logout` - cookie session endpoints

## Prize Model

USD prizes are tournament rewards. They are not a balance, stake, payment instrument, purchase flow, or prerequisite for predictions. Predictions remain free; final USD winners require admin review and publication.

## Fixture Data

Group A-L seed data includes all 48 teams, emoji flags, venues, match numbers, and kickoff display fixed to GMT+1. Fixture rows were checked against FIFA public schedule materials and the June 2026 schedule PDF; store and UI use `matchDatetimeGmt1` / `formatGmt1DateTime` so the user’s device timezone does not change visible kickoff time.

## Admin Action Examples

```bash
curl -X POST http://localhost:3000/api/admin/actions \
  -H "content-type: application/json" \
  -d "{\"action\":\"enter_match_result\",\"matchId\":2,\"homeScore\":2,\"awayScore\":1}"
```

```bash
curl -X POST http://localhost:3000/api/admin/actions \
  -H "content-type: application/json" \
  -d "{\"action\":\"publish_playoff_bracket\",\"payload\":{\"source\":\"manual\"}}"
```

```bash
curl -X POST http://localhost:3000/api/admin/actions \
  -H "content-type: application/json" \
  -d "{\"action\":\"review_usd_candidate\",\"candidateId\":1,\"status\":\"approved\",\"reason\":\"qualified\"}"
```

## Polish Backlog

- Add extra GPT-generated team/flag card backgrounds for premium match cards.
- Add motion polish: prize shimmer, score picker haptics, list transitions, selected-tab motion.
- Add real Telegram theme adaptation for light/dark user settings while keeping dark brand default.
- Add final copy QA in RU/EN/ES/AR for all visible player and admin strings.
- Add browser visual QA once `npm` is available locally.
