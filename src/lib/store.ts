import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import crypto from "node:crypto";
import { adminStats, currentUser, drawGroups, funCandidates, leaderboard, matches, periods, predictions, teams } from "./seed";
import { calculatePredictionPoints, confirmPrediction, draftPrediction, isPredictionOpen } from "./domain";
import type { AdminLog, FunCandidateStatus, Match, Prediction, User } from "./types";

let sqlClient: ReturnType<typeof postgres> | null = null;
let drizzleDb: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!process.env.DATABASE_URL) return null;
  if (!sqlClient) sqlClient = postgres(process.env.DATABASE_URL, { prepare: false });
  if (!drizzleDb) drizzleDb = drizzle(sqlClient);
  return drizzleDb;
}

const memory = {
  users: [currentUser],
  predictions: [...predictions],
  matches: matches.map((match) => ({ ...match })),
  funCandidates: funCandidates.map((candidate) => ({ ...candidate })),
  adminLogs: [] as AdminLog[],
  notifications: [] as Array<{ id: number; segment: string; templateKey: string; messages: Record<string, string>; status: string }>,
  bracketStatus: "draft",
  nextLogId: 1,
  nextNotificationId: 1
};

function writeAdminLog(action: string, entityType: string, entityId: number | null, payload: unknown, adminUserId = 1) {
  const log: AdminLog = {
    id: memory.nextLogId++,
    adminUserId,
    action,
    entityType,
    entityId,
    payload,
    createdAt: new Date().toISOString()
  };
  memory.adminLogs.unshift(log);
  return log;
}

export async function getBootstrap() {
  return {
    prizePool: 50000,
    currentUser,
    currentPeriod: periods[0],
    periods,
    drawGroups,
    teams,
    matches: memory.matches,
    leaderboard,
    invite: {
      link: `https://t.me/${process.env.TELEGRAM_BOT_USERNAME ?? "WCPredictor_bot"}?start=${currentUser.referralCode}`,
      text: "Присоединяйся к World Cup Predictor! $50,000 USD призовой фонд и точные счета решают всё 🏆⚽",
      activeFriends: 3,
      requiredFriends: 5
    },
    mainLeaderboardOpen: memory.bracketStatus === "published" || memory.bracketStatus === "locked",
    predictions: memory.predictions.filter((prediction) => prediction.userId === currentUser.id)
  };
}

export function teamById(id: number) {
  const team = teams.find((item) => item.id === id);
  if (!team) throw new Error(`Team ${id} not found.`);
  return team;
}

export async function getMatches() {
  return memory.matches.map((item) => ({
    ...item,
    home: teamById(item.teamHomeId),
    away: teamById(item.teamAwayId),
    prediction: memory.predictions.find((prediction) => prediction.matchId === item.id && prediction.userId === currentUser.id) ?? null
  }));
}

export async function getLeaderboards() {
  return {
    drawGroup: leaderboard,
    period: leaderboard,
    main: memory.bracketStatus === "published" ? leaderboard.map((entry) => ({ ...entry, points: entry.isCurrentUser ? 0 : Math.max(0, entry.points - 500) })) : [],
    friendLeague: [
      { rank: 1, userId: 57, username: "Вы", avatar: "🙂", points: 345, confirmedPredictions: 455, exactScores: 48, correctOutcomes: 186, isCurrentUser: true },
      { rank: 2, userId: 100, username: "Alex_M", avatar: "🧑", points: 330, confirmedPredictions: 180, exactScores: 23, correctOutcomes: 80 },
      { rank: 3, userId: 101, username: "FootyAlex", avatar: "⚽", points: 280, confirmedPredictions: 150, exactScores: 18, correctOutcomes: 70 }
    ]
  };
}

export async function upsertDemoUser(user: Partial<User> & { telegramId: string; telegramUsername: string }) {
  const existing = memory.users.find((item) => item.telegramId === user.telegramId);
  if (existing) {
    Object.assign(existing, user);
    return existing;
  }

  const created: User = {
    id: memory.users.length + 1000,
    telegramId: user.telegramId,
    telegramUsername: user.telegramUsername,
    telegramFirstName: user.telegramFirstName ?? "",
    appLanguage: user.appLanguage ?? "EN",
    email: null,
    emailVerified: false,
    is18Confirmed: false,
    rulesAccepted: false,
    referralCode: crypto.randomBytes(5).toString("hex"),
    fraudStatus: "normal",
    visibleInLeaderboard: true,
    funEligible: true
  };
  memory.users.push(created);
  return created;
}

export async function saveDraftPrediction(input: { userId?: number; matchId: number; homeScore: number; awayScore: number }) {
  const userId = input.userId ?? currentUser.id;
  const match = memory.matches.find((item) => item.id === input.matchId);
  if (!match) throw new Error("Match not found.");
  if (!isPredictionOpen(match)) throw new Error("Приём прогнозов на этот матч закрыт.");

  const existing = memory.predictions.find((item) => item.userId === userId && item.matchId === input.matchId);
  const next = draftPrediction(existing, { userId, matchId: input.matchId, homeScore: input.homeScore, awayScore: input.awayScore });
  if (existing) Object.assign(existing, next);
  else memory.predictions.push(next);
  return next;
}

export async function confirmDraftPrediction(input: { userId?: number; matchId: number }) {
  const userId = input.userId ?? currentUser.id;
  const match = memory.matches.find((item) => item.id === input.matchId);
  if (!match) throw new Error("Match not found.");
  if (!isPredictionOpen(match)) throw new Error("Приём прогнозов на этот матч закрыт.");

  const existing = memory.predictions.find((item) => item.userId === userId && item.matchId === input.matchId);
  if (!existing) throw new Error("Draft prediction not found.");
  const next = confirmPrediction(existing);
  Object.assign(existing, next);
  return next;
}

export async function getProfile() {
  return {
    user: currentUser,
    stats: {
      totalPoints: 2760,
      correctOutcomes: 186,
      exactScores: 48,
      activeDays: 27
    },
    predictions: memory.predictions.filter((prediction) => prediction.userId === currentUser.id)
  };
}

export async function updateProfile(input: Partial<Pick<User, "email" | "is18Confirmed" | "rulesAccepted" | "appLanguage">>) {
  Object.assign(currentUser, input);
  return getProfile();
}

export async function getInvites() {
  return {
    link: `https://t.me/${process.env.TELEGRAM_BOT_USERNAME ?? "WCPredictor_bot"}?start=${currentUser.referralCode}`,
    activeFriends: 3,
    requiredFriends: 5,
    qualifiedInvites: 3
  };
}

export async function getFriendLeagues() {
  return {
    limits: { maxLeaguesPerUser: 2, maxMembersPerLeague: 50 },
    currentLeague: {
      id: 1,
      name: "Лига друзей",
      members: 8,
      leaderboard: (await getLeaderboards()).friendLeague
    }
  };
}

export async function getAdminResource(resource?: string[]) {
  return {
    resource: resource?.join("/") || "dashboard",
    stats: adminStats,
    hiddenFromPlayers: [
      "pending candidates",
      "rejected candidates",
      "replaced candidates",
      "fraud status",
      "internal account type",
      "admin notes",
      "manual adjustments",
      "other players predictions"
    ],
    modules: [
      "Dashboard",
      "Users",
      "Teams",
      "Matches",
      "Periods",
      "Draw Groups",
      "Playoff Bracket",
      "Predictions",
      "Leaderboards",
      "Invites",
      "USD Winners",
      "USD Eligibility",
      "Notifications",
      "Anti-fraud",
      "Languages / Texts",
      "Settings",
      "Admin Logs"
    ],
    funCandidates: memory.funCandidates,
    adminLogs: memory.adminLogs.slice(0, 50),
    notifications: memory.notifications
  };
}

export type MatchWithTeams = Match & { home: ReturnType<typeof teamById>; away: ReturnType<typeof teamById>; prediction: Prediction | null };

export async function enterMatchResult(input: { matchId: number; homeScore: number; awayScore: number; adminUserId?: number }) {
  const match = memory.matches.find((item) => item.id === input.matchId);
  if (!match) throw new Error("Матч не найден.");

  const previousResult = {
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    status: match.status
  };

  match.homeScore = input.homeScore;
  match.awayScore = input.awayScore;
  match.status = "finished";

  const affectedPredictions = memory.predictions.filter((prediction) => prediction.matchId === match.id && prediction.status === "confirmed");
  for (const prediction of affectedPredictions) {
    prediction.pointsAwarded = calculatePredictionPoints(prediction, {
      homeScore: input.homeScore,
      awayScore: input.awayScore
    });
    prediction.status = "scored";
  }

  const log = writeAdminLog(
    "enter_match_result_and_recalculate",
    "match",
    match.id,
    {
      previousResult,
      nextResult: { homeScore: input.homeScore, awayScore: input.awayScore, status: match.status },
      affectedPredictions: affectedPredictions.length
    },
    input.adminUserId
  );

  return { match, affectedPredictions, log };
}

export async function publishPlayoffBracket(input: { payload?: unknown; adminUserId?: number }) {
  const previousStatus = memory.bracketStatus;
  memory.bracketStatus = "published";
  const log = writeAdminLog(
    "publish_playoff_bracket",
    "playoff_bracket",
    1,
    {
      previousStatus,
      nextStatus: memory.bracketStatus,
      mainLeaderboardReset: true,
      payload: input.payload ?? {}
    },
    input.adminUserId
  );
  return { status: memory.bracketStatus, mainLeaderboardOpen: true, log };
}

export async function reviewFunCandidate(input: {
  candidateId: number;
  status: Exclude<FunCandidateStatus, "pending_review">;
  reason?: string;
  adminComment?: string;
  adminUserId?: number;
}) {
  const candidate = memory.funCandidates.find((item) => item.id === input.candidateId);
  if (!candidate) throw new Error("USD-кандидат не найден.");

  const previousStatus = candidate.status;
  candidate.status = input.status;
  candidate.reason = input.reason ?? candidate.reason;
  candidate.adminComment = input.adminComment ?? candidate.adminComment;
  candidate.reviewedBy = input.adminUserId ?? 1;
  candidate.reviewedAt = new Date().toISOString();
  if (input.status === "published") candidate.publishedAt = new Date().toISOString();

  const log = writeAdminLog(
    "review_fun_candidate",
    "fun_candidate",
    candidate.id,
    { previousStatus, nextStatus: candidate.status, reason: candidate.reason },
    input.adminUserId
  );

  return { candidate, log };
}

export async function createNotification(input: {
  segment: string;
  templateKey: string;
  messages: Record<"RU" | "EN" | "ES" | "AR", string>;
  adminUserId?: number;
}) {
  const notification = {
    id: memory.nextNotificationId++,
    segment: input.segment,
    templateKey: input.templateKey,
    messages: input.messages,
    status: "draft"
  };
  memory.notifications.unshift(notification);
  const log = writeAdminLog("create_notification", "notification", notification.id, notification, input.adminUserId);
  return { notification, log };
}
