# Production Setup

## 1. Telegram Bot

Create or configure the bot in BotFather:

- `/newbot` or existing bot.
- `/setmenubutton` -> Web App -> `https://YOUR_DOMAIN/app`.
- `/setdomain` -> `YOUR_DOMAIN`.
- Save the bot token as `TELEGRAM_BOT_TOKEN`.
- Save the bot username as `TELEGRAM_BOT_USERNAME`.

Set webhook after deploy:

```bash
curl "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook?url=https://YOUR_DOMAIN/api/telegram/webhook"
```

Check webhook:

```bash
curl "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/getWebhookInfo"
```

## 2. Production Environment Variables

Required:

```bash
DATABASE_URL=postgres://...
TELEGRAM_BOT_TOKEN=...
TELEGRAM_BOT_USERNAME=WCPredictor_bot
ADMIN_SESSION_SECRET=at-least-32-random-characters
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=bcrypt-hash
ADMIN_ROLE=super_admin
NEXT_PUBLIC_APP_URL=https://YOUR_DOMAIN
```

Generate an admin password hash locally:

```bash
node -e "import('bcryptjs').then(async bcrypt => console.log(await bcrypt.hash('REPLACE_WITH_STRONG_PASSWORD', 12)))"
```

## 3. Database

Apply SQL in order:

```bash
psql "$DATABASE_URL" -f drizzle/0001_initial.sql
psql "$DATABASE_URL" -f drizzle/0002_seed_core.sql
```

Regenerate fixture seed SQL after changes:

```bash
npm run seed:sql
```

## 4. Admin

Before production:

- Set `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `ADMIN_SESSION_SECRET`.
- Replace the inactive seed admin user in `0002_seed_core.sql` if you move admin auth fully into Postgres.
- Use a real bcrypt password hash.
- Set `active = TRUE` only for real admin users if database-backed admin auth is enabled.
- Keep role assignment minimal.

## 5. Telegram Mini App QA

Verify inside Telegram WebView:

- App opens from bot menu button.
- `initData` validates on `/api/telegram/auth`.
- BackButton returns to Home from internal screens.
- Haptics work on score picker and navigation.
- Time displays as fixed `GMT+1`.
- USD prize screen says no bets, no deposits, free predictions.

## 6. Visual QA

Check:

- iPhone narrow viewport.
- Android narrow viewport.
- Large mobile viewport.
- All period tabs A-B through K-L.
- Prediction score picker.
- Main rating placeholder.
- USD prize rules screen.

## 7. Compliance Copy

Do not describe USD as a balance, wallet, stake, bet, deposit, purchase, or currency used to make predictions.
Use: `USD prize`, `USD prize pool`, `tournament reward`, `admin verified winners`.
