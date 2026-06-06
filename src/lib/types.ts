export type Language = "RU" | "EN" | "ES" | "AR";
export type MatchStatus = "upcoming" | "closed" | "live" | "finished" | "cancelled";
export type PredictionStatus = "draft" | "confirmed" | "edited_draft" | "locked" | "scored" | "invalid" | "cancelled";
export type FraudStatus = "normal" | "watchlist" | "suspicious" | "blocked" | "fun_excluded";

export type Team = {
  id: number;
  nameRu: string;
  nameEn: string;
  nameEs?: string;
  nameAr?: string;
  fifaCode: string;
  countryIso2?: string;
  flagEmoji: string;
  flagAssetUrl?: string | null;
  groupCode: string;
};

export type Period = {
  id: number;
  code: string;
  name: string;
  stage: "prelaunch" | "group" | "playoff";
  status: string;
};

export type DrawGroup = {
  id: number;
  parentPeriodId: number;
  groupCode: string;
  drawName: string;
  matchesCount: number;
  qualificationPercent: number;
  topPercentForDraw: number;
  funRewardAmount: number;
  winnersCount: number;
  status: string;
};

export type Match = {
  id: number;
  periodId: number;
  drawGroupId: number;
  stage: "group" | "playoff";
  groupCode: string;
  teamHomeId: number;
  teamAwayId: number;
  matchDatetime: string;
  matchDatetimeGmt1?: string;
  predictionDeadline: string;
  venue?: string;
  matchNumber?: number;
  localKickoffLabel?: string;
  status: MatchStatus;
  homeScore?: number | null;
  awayScore?: number | null;
};

export type User = {
  id: number;
  telegramId: string;
  telegramUsername: string;
  telegramFirstName: string;
  appLanguage: Language;
  email?: string | null;
  emailVerified: boolean;
  is18Confirmed: boolean;
  rulesAccepted: boolean;
  referralCode: string;
  fraudStatus: FraudStatus;
  visibleInLeaderboard: boolean;
  funEligible: boolean;
};

export type Prediction = {
  id: number;
  userId: number;
  matchId: number;
  draftHomeScore?: number | null;
  draftAwayScore?: number | null;
  confirmedHomeScore?: number | null;
  confirmedAwayScore?: number | null;
  status: PredictionStatus;
  confirmedAt?: string | null;
  pointsAwarded: number;
};

export type LeaderboardEntry = {
  rank: number;
  userId: number;
  username: string;
  avatar: string;
  points: number;
  confirmedPredictions: number;
  exactScores: number;
  correctOutcomes: number;
  isCurrentUser?: boolean;
};

export type FunCandidateStatus = "pending_review" | "approved" | "rejected" | "replaced" | "hold" | "published";

export type FunCandidate = {
  id: number;
  userId: number;
  sourceType: "draw_group" | "main_top" | "random_draw" | "invite_draw" | "manual";
  sourceId?: number | null;
  amount: number;
  status: FunCandidateStatus;
  reason?: string | null;
  adminComment?: string | null;
  reviewedBy?: number | null;
  reviewedAt?: string | null;
  publishedAt?: string | null;
};

export type AdminLog = {
  id: number;
  adminUserId: number;
  action: string;
  entityType: string;
  entityId?: number | null;
  payload: unknown;
  createdAt: string;
};
