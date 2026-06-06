import type { DrawGroup, FraudStatus, Match, Prediction, User } from "./types";

export function languageFromTelegram(languageCode?: string | null) {
  const code = (languageCode ?? "").toLowerCase();
  if (code.startsWith("ru")) return "RU";
  if (code.startsWith("es")) return "ES";
  if (code.startsWith("ar")) return "AR";
  return "EN";
}

export function predictionDeadlineForMatch(matchDate: Date) {
  return new Date(matchDate.getFullYear(), matchDate.getMonth(), matchDate.getDate() - 1, 23, 59, 0, 0);
}

export function isPredictionOpen(match: Pick<Match, "predictionDeadline" | "status">, now = new Date()) {
  return match.status === "upcoming" && now.getTime() <= new Date(match.predictionDeadline).getTime();
}

function outcome(home: number, away: number) {
  if (home > away) return "home";
  if (away > home) return "away";
  return "draw";
}

export function calculatePredictionPoints(prediction: Pick<Prediction, "confirmedHomeScore" | "confirmedAwayScore">, result: { homeScore: number; awayScore: number }) {
  if (prediction.confirmedHomeScore == null || prediction.confirmedAwayScore == null) return 0;
  if (prediction.confirmedHomeScore === result.homeScore && prediction.confirmedAwayScore === result.awayScore) return 5;
  return outcome(prediction.confirmedHomeScore, prediction.confirmedAwayScore) === outcome(result.homeScore, result.awayScore) ? 3 : 0;
}

export function draftPrediction(existing: Prediction | undefined, input: { userId: number; matchId: number; homeScore: number; awayScore: number }): Prediction {
  const base = existing ?? {
    id: Date.now(),
    userId: input.userId,
    matchId: input.matchId,
    status: "draft" as const,
    pointsAwarded: 0
  };

  const hadConfirmed = base.status === "confirmed" || base.confirmedHomeScore != null;
  return {
    ...base,
    draftHomeScore: input.homeScore,
    draftAwayScore: input.awayScore,
    status: hadConfirmed ? "edited_draft" : "draft"
  };
}

export function confirmPrediction(prediction: Prediction, now = new Date()): Prediction {
  if (prediction.draftHomeScore == null || prediction.draftAwayScore == null) {
    throw new Error("Cannot confirm prediction without draft score.");
  }

  return {
    ...prediction,
    confirmedHomeScore: prediction.draftHomeScore,
    confirmedAwayScore: prediction.draftAwayScore,
    status: "confirmed",
    confirmedAt: now.toISOString()
  };
}

export function canReceiveFun(user: Pick<User, "email" | "is18Confirmed" | "rulesAccepted" | "funEligible" | "fraudStatus">) {
  const blockedStatuses: FraudStatus[] = ["blocked", "fun_excluded", "suspicious"];
  return Boolean(user.email) && user.is18Confirmed && user.rulesAccepted && user.funEligible && !blockedStatuses.includes(user.fraudStatus);
}

export function evaluateDrawEligibility(params: {
  user: Pick<User, "email" | "is18Confirmed" | "rulesAccepted" | "funEligible" | "fraudStatus">;
  drawGroup: Pick<DrawGroup, "matchesCount" | "qualificationPercent" | "topPercentForDraw">;
  confirmedPredictions: number;
  rank: number;
  participantsCount: number;
}) {
  const reasons: string[] = [];
  const requiredPredictions = Math.ceil(params.drawGroup.matchesCount * (params.drawGroup.qualificationPercent / 100));
  const topLimit = Math.max(1, Math.ceil(params.participantsCount * (params.drawGroup.topPercentForDraw / 100)));

  if (params.confirmedPredictions < requiredPredictions) reasons.push("not_enough_confirmed_predictions");
  if (params.rank > topLimit) reasons.push("outside_top_percent");
  if (!canReceiveFun(params.user)) reasons.push("profile_not_fun_eligible");

  return {
    eligible: reasons.length === 0,
    reasons,
    requiredPredictions,
    topLimit
  };
}

export function mainLeaderboardIsOpen(bracketStatus: string) {
  return bracketStatus === "published" || bracketStatus === "locked";
}

export function assertFriendLeagueLimits(params: { leaguesOwnedByUser: number; membersInLeague: number }) {
  if (params.leaguesOwnedByUser >= 2) throw new Error("Пользователь может создать максимум 2 лиги.");
  if (params.membersInLeague >= 50) throw new Error("В лиге друзей может быть максимум 50 участников.");
}
