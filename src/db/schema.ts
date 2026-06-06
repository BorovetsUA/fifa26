import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex
} from "drizzle-orm/pg-core";

export const languageEnum = pgEnum("language", ["RU", "EN", "ES", "AR"]);
export const fraudStatusEnum = pgEnum("fraud_status", ["normal", "watchlist", "suspicious", "blocked", "fun_excluded"]);
export const accountTypeEnum = pgEnum("account_type", ["real", "seed", "staff", "test", "partner"]);
export const matchStatusEnum = pgEnum("match_status", ["upcoming", "closed", "live", "finished", "cancelled"]);
export const predictionStatusEnum = pgEnum("prediction_status", [
  "draft",
  "confirmed",
  "edited_draft",
  "locked",
  "scored",
  "invalid",
  "cancelled"
]);
export const drawGroupStatusEnum = pgEnum("draw_group_status", ["draft", "active", "finished", "review", "published", "cancelled"]);
export const bracketStatusEnum = pgEnum("bracket_status", ["draft", "ready", "published", "locked"]);
export const funCandidateStatusEnum = pgEnum("fun_candidate_status", ["pending_review", "approved", "rejected", "replaced", "hold", "published"]);
export const adminRoleEnum = pgEnum("admin_role", ["super_admin", "tournament_manager", "content_manager", "support", "fun_manager"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  telegramId: text("telegram_id").notNull(),
  telegramUsername: text("telegram_username"),
  telegramFirstName: text("telegram_first_name"),
  telegramLastName: text("telegram_last_name"),
  telegramLanguageCode: text("telegram_language_code"),
  appLanguage: languageEnum("app_language").notNull().default("EN"),
  languageChangedManually: boolean("language_changed_manually").notNull().default(false),
  email: text("email"),
  emailVerified: boolean("email_verified").notNull().default(false),
  is18Confirmed: boolean("is_18_confirmed").notNull().default(false),
  rulesAccepted: boolean("rules_accepted").notNull().default(false),
  promoConsent: boolean("promo_consent").notNull().default(false),
  referralCode: text("referral_code").notNull(),
  referrerId: integer("referrer_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastSeenAt: timestamp("last_seen_at").notNull().defaultNow(),
  fraudStatus: fraudStatusEnum("fraud_status").notNull().default("normal"),
  accountType: accountTypeEnum("account_type").notNull().default("real"),
  visibleInLeaderboard: boolean("visible_in_leaderboard").notNull().default(true),
  funEligible: boolean("fun_eligible").notNull().default(true),
  blockedAt: timestamp("blocked_at"),
  adminNote: text("admin_note")
}, (table) => ({
  telegramIdIdx: uniqueIndex("users_telegram_id_idx").on(table.telegramId),
  referralCodeIdx: uniqueIndex("users_referral_code_idx").on(table.referralCode)
}));

export const teams = pgTable("teams", {
  id: serial("id").primaryKey(),
  nameRu: text("name_ru").notNull(),
  nameEn: text("name_en").notNull(),
  nameEs: text("name_es").notNull(),
  nameAr: text("name_ar").notNull(),
  shortName: text("short_name").notNull(),
  fifaCode: text("fifa_code").notNull(),
  countryIso2: text("country_iso2").notNull(),
  flagEmoji: text("flag_emoji").notNull(),
  flagAssetUrl: text("flag_asset_url"),
  groupCode: text("group_code").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const periods = pgTable("periods", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  stage: text("stage").notNull(),
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  status: text("status").notNull().default("draft")
});

export const drawGroups = pgTable("draw_groups", {
  id: serial("id").primaryKey(),
  parentPeriodId: integer("parent_period_id").notNull(),
  groupCode: text("group_code").notNull(),
  drawName: text("draw_name").notNull(),
  stage: text("stage").notNull().default("group"),
  matchesCount: integer("matches_count").notNull().default(0),
  qualificationPercent: integer("qualification_percent").notNull().default(70),
  topPercentForDraw: integer("top_percent_for_draw").notNull().default(10),
  funRewardAmount: integer("fun_reward_amount").notNull().default(10),
  winnersCount: integer("winners_count").notNull().default(10),
  status: drawGroupStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  matchNumber: integer("match_number"),
  periodId: integer("period_id").notNull(),
  drawGroupId: integer("draw_group_id").notNull(),
  stage: text("stage").notNull(),
  groupCode: text("group_code").notNull(),
  teamHomeId: integer("team_home_id").notNull(),
  teamAwayId: integer("team_away_id").notNull(),
  matchDatetime: timestamp("match_datetime").notNull(),
  matchDatetimeGmt1: text("match_datetime_gmt1"),
  predictionDeadline: timestamp("prediction_deadline").notNull(),
  venue: text("venue"),
  localKickoffLabel: text("local_kickoff_label"),
  status: matchStatusEnum("status").notNull().default("upcoming"),
  homeScore: integer("home_score"),
  awayScore: integer("away_score"),
  winnerTeamId: integer("winner_team_id"),
  advanceMethod: text("advance_method"),
  resultEnteredBy: integer("result_entered_by"),
  resultEnteredAt: timestamp("result_entered_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const predictions = pgTable("predictions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  matchId: integer("match_id").notNull(),
  draftHomeScore: integer("draft_home_score"),
  draftAwayScore: integer("draft_away_score"),
  confirmedHomeScore: integer("confirmed_home_score"),
  confirmedAwayScore: integer("confirmed_away_score"),
  status: predictionStatusEnum("status").notNull().default("draft"),
  confirmedAt: timestamp("confirmed_at"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  scoredAt: timestamp("scored_at"),
  pointsAwarded: integer("points_awarded").notNull().default(0)
});

export const leaderboardPoints = pgTable("leaderboard_points", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  drawGroupId: integer("draw_group_id").notNull(),
  periodId: integer("period_id").notNull(),
  points: integer("points").notNull().default(0),
  confirmedPredictions: integer("confirmed_predictions").notNull().default(0),
  exactScores: integer("exact_scores").notNull().default(0),
  correctOutcomes: integer("correct_outcomes").notNull().default(0)
});

export const mainLeaderboardPoints = pgTable("main_leaderboard_points", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  points: integer("points").notNull().default(0),
  confirmedPredictions: integer("confirmed_predictions").notNull().default(0),
  exactScores: integer("exact_scores").notNull().default(0),
  correctOutcomes: integer("correct_outcomes").notNull().default(0)
});

export const friendLeagues = pgTable("friend_leagues", {
  id: serial("id").primaryKey(),
  ownerUserId: integer("owner_user_id").notNull(),
  name: text("name").notNull(),
  inviteCode: text("invite_code").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const friendLeagueMembers = pgTable("friend_league_members", {
  id: serial("id").primaryKey(),
  leagueId: integer("league_id").notNull(),
  userId: integer("user_id").notNull(),
  joinedAt: timestamp("joined_at").notNull().defaultNow()
});

export const referrals = pgTable("referrals", {
  id: serial("id").primaryKey(),
  referrerId: integer("referrer_id").notNull(),
  referredUserId: integer("referred_user_id").notNull(),
  qualified: boolean("qualified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const inviteTickets = pgTable("invite_tickets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  referralCode: text("referral_code").notNull(),
  clicks: integer("clicks").notNull().default(0),
  qualifiedInvites: integer("qualified_invites").notNull().default(0)
});

export const funCandidates = pgTable("fun_candidates", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  sourceType: text("source_type").notNull(),
  sourceId: integer("source_id"),
  status: funCandidateStatusEnum("status").notNull().default("pending_review"),
  reason: text("reason"),
  adminComment: text("admin_comment"),
  reviewedBy: integer("reviewed_by"),
  reviewedAt: timestamp("reviewed_at"),
  publishedAt: timestamp("published_at")
});

export const funRewards = pgTable("fun_rewards", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  candidateId: integer("candidate_id").notNull(),
  amount: integer("amount").notNull(),
  status: text("status").notNull().default("pending")
});

export const rewardEligibility = pgTable("reward_eligibility", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  drawGroupId: integer("draw_group_id"),
  eligible: boolean("eligible").notNull().default(false),
  reasons: jsonb("reasons").notNull().default([])
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  segment: text("segment").notNull(),
  templateKey: text("template_key").notNull(),
  messages: jsonb("messages").notNull(),
  status: text("status").notNull().default("draft"),
  createdBy: integer("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const notificationLogs = pgTable("notification_logs", {
  id: serial("id").primaryKey(),
  notificationId: integer("notification_id").notNull(),
  userId: integer("user_id"),
  telegramId: text("telegram_id"),
  status: text("status").notNull(),
  response: jsonb("response"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: adminRoleEnum("role").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at")
});

export const adminLogs = pgTable("admin_logs", {
  id: serial("id").primaryKey(),
  adminUserId: integer("admin_user_id"),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: integer("entity_id"),
  payload: jsonb("payload").notNull().default({}),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const manualPointAdjustments = pgTable("manual_point_adjustments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  scope: text("scope").notNull(),
  drawGroupId: integer("draw_group_id"),
  periodId: integer("period_id"),
  action: text("action").notNull(),
  pointsAmount: integer("points_amount").notNull(),
  reason: text("reason").notNull(),
  adminComment: text("admin_comment"),
  adminUserId: integer("admin_user_id").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const matchResultLogs = pgTable("match_result_logs", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id").notNull(),
  previousResult: jsonb("previous_result"),
  nextResult: jsonb("next_result").notNull(),
  adminUserId: integer("admin_user_id").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const playoffBracket = pgTable("playoff_bracket", {
  id: serial("id").primaryKey(),
  status: bracketStatusEnum("status").notNull().default("draft"),
  publishedAt: timestamp("published_at"),
  lockedAt: timestamp("locked_at"),
  payload: jsonb("payload").notNull().default({})
});

export const antiFraudFlags = pgTable("anti_fraud_flags", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  flagType: text("flag_type").notNull(),
  severity: text("severity").notNull().default("medium"),
  payload: jsonb("payload").notNull().default({}),
  resolvedAt: timestamp("resolved_at")
});

export const translations = pgTable("translations", {
  id: serial("id").primaryKey(),
  key: text("key").notNull(),
  ru: text("ru").notNull(),
  en: text("en").notNull(),
  es: text("es").notNull(),
  ar: text("ar").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});
