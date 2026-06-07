# GitHub + DigitalOcean Deploy

## 1. Local Git Repository

This project must be its own Git repository. Do not push the parent `C:\Users\User` folder.

```bash
cd outputs/world-cup-fun-predictor
git init
git add .
git commit -m "Initial World Cup USD Predictor app"
git branch -M main
```

Create an empty GitHub repository named `world-cup-usd-predictor`, then push:

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/world-cup-usd-predictor.git
git push -u origin main
```

## 2. DigitalOcean App Platform

Recommended path:

1. DigitalOcean -> Apps -> Create App.
2. Choose GitHub as source.
3. Select `YOUR_GITHUB_USERNAME/world-cup-usd-predictor`.
4. Branch: `main`.
5. Enable auto-deploy on push.
6. Build command: `npm run build`.
7. Run command: `npm run start`.
8. HTTP port: `3000`.

The repository includes `.do/app.yaml` as a starting App Platform spec. Replace:

- `REPLACE_WITH_GITHUB_OWNER`
- `REPLACE_WITH_DIGITALOCEAN_DOMAIN`
- secret placeholders in DigitalOcean app settings

## 3. Required Environment Variables

Set these in DigitalOcean App Platform settings:

```bash
NODE_ENV=production
DATABASE_URL=postgres://...
TELEGRAM_BOT_TOKEN=...
TELEGRAM_BOT_USERNAME=WorldCupPredictorBot
ADMIN_SESSION_SECRET=at-least-32-random-characters
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=bcrypt-hash
ADMIN_ROLE=super_admin
NEXT_PUBLIC_APP_URL=https://YOUR_DIGITALOCEAN_APP_DOMAIN
```

Use encrypted/secret values for:

- `DATABASE_URL`
- `TELEGRAM_BOT_TOKEN`
- `ADMIN_SESSION_SECRET`
- `ADMIN_PASSWORD_HASH`

Generate `ADMIN_PASSWORD_HASH` before launch:

```bash
node -e "import('bcryptjs').then(async bcrypt => console.log(await bcrypt.hash('REPLACE_WITH_STRONG_PASSWORD', 12)))"
```

## 4. Postgres

Create a DigitalOcean Managed PostgreSQL database or attach an existing PostgreSQL database.

Apply migrations in order:

```bash
psql "$DATABASE_URL" -f drizzle/0001_initial.sql
psql "$DATABASE_URL" -f drizzle/0002_seed_core.sql
```

If `psql` is not installed locally, use DigitalOcean's database connection details with any PostgreSQL client.

## 5. Telegram Setup After Deploy

In BotFather:

- `/setmenubutton` -> Web App -> `https://YOUR_DOMAIN/app`
- `/setdomain` -> `YOUR_DOMAIN`

Set bot webhook:

```bash
curl "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook?url=https://YOUR_DOMAIN/api/telegram/webhook"
```

Check it:

```bash
curl "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/getWebhookInfo"
```

## 6. Before First Production Launch

- Set a real `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`.
- Replace seed admin credentials in `drizzle/0002_seed_core.sql` if you switch admin auth to database-backed users.
- Verify `/app` inside Telegram WebView.
- Verify `/api/telegram/auth` accepts real Telegram `initData`.
- Verify USD copy says no bets, no deposits, no wallet, no prediction purchase.

## 7. Ongoing Deploy Flow

After setup, deploys are simple:

```bash
git add .
git commit -m "Describe change"
git push
```

DigitalOcean will rebuild and deploy automatically from GitHub.
