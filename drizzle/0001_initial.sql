CREATE TYPE language AS ENUM ('RU', 'EN', 'ES', 'AR');
CREATE TYPE fraud_status AS ENUM ('normal', 'watchlist', 'suspicious', 'blocked', 'fun_excluded');
CREATE TYPE account_type AS ENUM ('real', 'seed', 'staff', 'test', 'partner');
CREATE TYPE match_status AS ENUM ('upcoming', 'closed', 'live', 'finished', 'cancelled');
CREATE TYPE prediction_status AS ENUM ('draft', 'confirmed', 'edited_draft', 'locked', 'scored', 'invalid', 'cancelled');
CREATE TYPE draw_group_status AS ENUM ('draft', 'active', 'finished', 'review', 'published', 'cancelled');
CREATE TYPE bracket_status AS ENUM ('draft', 'ready', 'published', 'locked');
CREATE TYPE fun_candidate_status AS ENUM ('pending_review', 'approved', 'rejected', 'replaced', 'hold', 'published');
CREATE TYPE admin_role AS ENUM ('super_admin', 'tournament_manager', 'content_manager', 'support', 'fun_manager');

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  telegram_id TEXT NOT NULL UNIQUE,
  telegram_username TEXT,
  telegram_first_name TEXT,
  telegram_last_name TEXT,
  telegram_language_code TEXT,
  app_language language NOT NULL DEFAULT 'EN',
  language_changed_manually BOOLEAN NOT NULL DEFAULT FALSE,
  email TEXT,
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_18_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  rules_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  promo_consent BOOLEAN NOT NULL DEFAULT FALSE,
  referral_code TEXT NOT NULL UNIQUE,
  referrer_id INTEGER,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMP NOT NULL DEFAULT now(),
  fraud_status fraud_status NOT NULL DEFAULT 'normal',
  account_type account_type NOT NULL DEFAULT 'real',
  visible_in_leaderboard BOOLEAN NOT NULL DEFAULT TRUE,
  fun_eligible BOOLEAN NOT NULL DEFAULT TRUE,
  blocked_at TIMESTAMP,
  admin_note TEXT
);

CREATE TABLE teams (
  id SERIAL PRIMARY KEY,
  name_ru TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_es TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  short_name TEXT NOT NULL,
  fifa_code TEXT NOT NULL,
  country_iso2 TEXT NOT NULL,
  flag_emoji TEXT NOT NULL,
  flag_asset_url TEXT,
  group_code TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE periods (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  stage TEXT NOT NULL,
  starts_at TIMESTAMP,
  ends_at TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'draft'
);

CREATE TABLE draw_groups (
  id SERIAL PRIMARY KEY,
  parent_period_id INTEGER NOT NULL REFERENCES periods(id),
  group_code TEXT NOT NULL,
  draw_name TEXT NOT NULL,
  stage TEXT NOT NULL DEFAULT 'group',
  matches_count INTEGER NOT NULL DEFAULT 0,
  qualification_percent INTEGER NOT NULL DEFAULT 70,
  top_percent_for_draw INTEGER NOT NULL DEFAULT 10,
  fun_reward_amount INTEGER NOT NULL DEFAULT 10,
  winners_count INTEGER NOT NULL DEFAULT 10,
  status draw_group_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE matches (
  id SERIAL PRIMARY KEY,
  match_number INTEGER,
  period_id INTEGER NOT NULL REFERENCES periods(id),
  draw_group_id INTEGER NOT NULL REFERENCES draw_groups(id),
  stage TEXT NOT NULL,
  group_code TEXT NOT NULL,
  team_home_id INTEGER NOT NULL REFERENCES teams(id),
  team_away_id INTEGER NOT NULL REFERENCES teams(id),
  match_datetime TIMESTAMP NOT NULL,
  match_datetime_gmt1 TEXT,
  prediction_deadline TIMESTAMP NOT NULL,
  venue TEXT,
  local_kickoff_label TEXT,
  status match_status NOT NULL DEFAULT 'upcoming',
  home_score INTEGER,
  away_score INTEGER,
  winner_team_id INTEGER REFERENCES teams(id),
  advance_method TEXT,
  result_entered_by INTEGER,
  result_entered_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE predictions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  match_id INTEGER NOT NULL REFERENCES matches(id),
  draft_home_score INTEGER,
  draft_away_score INTEGER,
  confirmed_home_score INTEGER,
  confirmed_away_score INTEGER,
  status prediction_status NOT NULL DEFAULT 'draft',
  confirmed_at TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT now(),
  scored_at TIMESTAMP,
  points_awarded INTEGER NOT NULL DEFAULT 0,
  UNIQUE(user_id, match_id)
);

CREATE TABLE leaderboard_points (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  draw_group_id INTEGER NOT NULL REFERENCES draw_groups(id),
  period_id INTEGER NOT NULL REFERENCES periods(id),
  points INTEGER NOT NULL DEFAULT 0,
  confirmed_predictions INTEGER NOT NULL DEFAULT 0,
  exact_scores INTEGER NOT NULL DEFAULT 0,
  correct_outcomes INTEGER NOT NULL DEFAULT 0,
  UNIQUE(user_id, draw_group_id)
);

CREATE TABLE main_leaderboard_points (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  points INTEGER NOT NULL DEFAULT 0,
  confirmed_predictions INTEGER NOT NULL DEFAULT 0,
  exact_scores INTEGER NOT NULL DEFAULT 0,
  correct_outcomes INTEGER NOT NULL DEFAULT 0,
  UNIQUE(user_id)
);

CREATE TABLE friend_leagues (
  id SERIAL PRIMARY KEY,
  owner_user_id INTEGER NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  invite_code TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE friend_league_members (
  id SERIAL PRIMARY KEY,
  league_id INTEGER NOT NULL REFERENCES friend_leagues(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  joined_at TIMESTAMP NOT NULL DEFAULT now(),
  UNIQUE(league_id, user_id)
);

CREATE TABLE referrals (
  id SERIAL PRIMARY KEY,
  referrer_id INTEGER NOT NULL REFERENCES users(id),
  referred_user_id INTEGER NOT NULL REFERENCES users(id),
  qualified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  UNIQUE(referrer_id, referred_user_id)
);

CREATE TABLE invite_tickets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  referral_code TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  qualified_invites INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE fun_candidates (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  source_type TEXT NOT NULL,
  source_id INTEGER,
  status fun_candidate_status NOT NULL DEFAULT 'pending_review',
  reason TEXT,
  admin_comment TEXT,
  reviewed_by INTEGER,
  reviewed_at TIMESTAMP,
  published_at TIMESTAMP
);

CREATE TABLE fun_rewards (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  candidate_id INTEGER NOT NULL REFERENCES fun_candidates(id),
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
);

CREATE TABLE reward_eligibility (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  draw_group_id INTEGER REFERENCES draw_groups(id),
  eligible BOOLEAN NOT NULL DEFAULT FALSE,
  reasons JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  segment TEXT NOT NULL,
  template_key TEXT NOT NULL,
  messages JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  created_by INTEGER,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE notification_logs (
  id SERIAL PRIMARY KEY,
  notification_id INTEGER NOT NULL REFERENCES notifications(id),
  user_id INTEGER REFERENCES users(id),
  telegram_id TEXT,
  status TEXT NOT NULL,
  response JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role admin_role NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  last_login_at TIMESTAMP
);

CREATE TABLE admin_logs (
  id SERIAL PRIMARY KEY,
  admin_user_id INTEGER REFERENCES admin_users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id INTEGER,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE manual_point_adjustments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  scope TEXT NOT NULL,
  draw_group_id INTEGER REFERENCES draw_groups(id),
  period_id INTEGER REFERENCES periods(id),
  action TEXT NOT NULL,
  points_amount INTEGER NOT NULL,
  reason TEXT NOT NULL,
  admin_comment TEXT,
  admin_user_id INTEGER NOT NULL REFERENCES admin_users(id),
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE match_result_logs (
  id SERIAL PRIMARY KEY,
  match_id INTEGER NOT NULL REFERENCES matches(id),
  previous_result JSONB,
  next_result JSONB NOT NULL,
  admin_user_id INTEGER NOT NULL REFERENCES admin_users(id),
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE playoff_bracket (
  id SERIAL PRIMARY KEY,
  status bracket_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMP,
  locked_at TIMESTAMP,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE anti_fraud_flags (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  flag_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  resolved_at TIMESTAMP
);

CREATE TABLE translations (
  id SERIAL PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  ru TEXT NOT NULL,
  en TEXT NOT NULL,
  es TEXT NOT NULL,
  ar TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX matches_period_idx ON matches(period_id);
CREATE INDEX matches_draw_group_idx ON matches(draw_group_id);
CREATE INDEX predictions_match_idx ON predictions(match_id);
CREATE INDEX leaderboard_points_draw_group_idx ON leaderboard_points(draw_group_id, points DESC);
CREATE INDEX admin_logs_created_at_idx ON admin_logs(created_at DESC);
