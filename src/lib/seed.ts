import { predictionDeadlineForMatch } from "./domain";
import { fixtureSeeds, teamSeeds } from "./fixture-data";
import type { DrawGroup, FunCandidate, LeaderboardEntry, Match, Period, Prediction, Team, User } from "./types";

export const periods: Period[] = [
  { id: 1, code: "A-B", name: "Группа A – B", stage: "group", status: "active" },
  { id: 2, code: "C-D", name: "Группа C – D", stage: "group", status: "draft" },
  { id: 3, code: "E-F", name: "Группа E – F", stage: "group", status: "draft" },
  { id: 4, code: "G-H", name: "Группа G – H", stage: "group", status: "draft" },
  { id: 5, code: "I-J", name: "Группа I – J", stage: "group", status: "draft" },
  { id: 6, code: "K-L", name: "Группа K – L", stage: "group", status: "draft" },
  { id: 7, code: "PLAYOFF", name: "Плей-офф", stage: "playoff", status: "draft" }
];

export const teams: Team[] = teamSeeds.map((team) => ({
  ...team,
  flagAssetUrl: null
}));

export const drawGroups: DrawGroup[] = Array.from("ABCDEFGHIJKL").map((groupCode, index) => {
  const parentPeriodId = Math.floor(index / 2) + 1;
  return {
    id: index + 1,
    parentPeriodId,
    groupCode,
    drawName: `Group ${groupCode} Draw`,
    matchesCount: 6,
    qualificationPercent: 70,
    topPercentForDraw: 10,
    funRewardAmount: 10,
    winnersCount: 10,
    status: index < 2 ? "active" : "draft"
  };
});

function etToGmt1Iso(etDate: string, etTime: string) {
  const [hourRaw, minuteRaw] = etTime.split(":").map(Number);
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const base = new Date(`${etDate}T${String(hour).padStart(2, "0")}:${String(minuteRaw).padStart(2, "0")}:00-04:00`);
  if (hourRaw === 24) base.setUTCDate(base.getUTCDate() + 1);
  const gmt1 = new Date(base.getTime() + 60 * 60 * 1000);
  return `${gmt1.getUTCFullYear()}-${String(gmt1.getUTCMonth() + 1).padStart(2, "0")}-${String(gmt1.getUTCDate()).padStart(2, "0")}T${String(gmt1.getUTCHours()).padStart(2, "0")}:${String(gmt1.getUTCMinutes()).padStart(2, "0")}:00+01:00`;
}

function matchFromFixture(id: number, fixture: (typeof fixtureSeeds)[number]): Match {
  const home = teams.find((team) => team.fifaCode === fixture.homeCode);
  const away = teams.find((team) => team.fifaCode === fixture.awayCode);
  const drawGroup = drawGroups.find((item) => item.groupCode === fixture.groupCode);
  if (!home || !away || !drawGroup) throw new Error(`Invalid fixture ${fixture.matchNumber}`);
  const gmt1Date = etToGmt1Iso(fixture.etDate, fixture.etTime);
  const matchDate = new Date(gmt1Date);
  return {
    id,
    matchNumber: fixture.matchNumber,
    periodId: drawGroup.parentPeriodId,
    drawGroupId: drawGroup.id,
    stage: "group",
    groupCode: fixture.groupCode,
    teamHomeId: home.id,
    teamAwayId: away.id,
    matchDatetime: matchDate.toISOString(),
    matchDatetimeGmt1: gmt1Date,
    predictionDeadline: predictionDeadlineForMatch(matchDate).toISOString(),
    venue: fixture.venue,
    localKickoffLabel: `${fixture.etDate} ${fixture.etTime} ET · ${fixture.tv}`,
    status: Date.now() > predictionDeadlineForMatch(matchDate).getTime() ? "closed" : "upcoming"
  };
}

export const matches: Match[] = fixtureSeeds
  .slice()
  .sort((a, b) => a.matchNumber - b.matchNumber)
  .map((fixture, index) => matchFromFixture(index + 1, fixture));

export const currentUser: User = {
  id: 57,
  telegramId: "1000057",
  telegramUsername: "Вы",
  telegramFirstName: "Игрок",
  appLanguage: "RU",
  email: "player@example.com",
  emailVerified: true,
  is18Confirmed: true,
  rulesAccepted: true,
  referralCode: "goal123",
  fraudStatus: "normal",
  visibleInLeaderboard: true,
  funEligible: true
};

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 1, username: "MessiFan10", avatar: "🏆", points: 820, confirmedPredictions: 0, exactScores: 48, correctOutcomes: 186 },
  { rank: 2, userId: 2, username: "GoalMaster", avatar: "🧔", points: 760, confirmedPredictions: 60, exactScores: 45, correctOutcomes: 170 },
  { rank: 3, userId: 3, username: "PredictKing", avatar: "🧑", points: 712, confirmedPredictions: 108, exactScores: 42, correctOutcomes: 160 },
  { rank: 4, userId: 4, username: "FootyWizard", avatar: "🧙", points: 690, confirmedPredictions: 130, exactScores: 39, correctOutcomes: 165 },
  { rank: 5, userId: 5, username: "Champ23", avatar: "⚽", points: 645, confirmedPredictions: 175, exactScores: 35, correctOutcomes: 156 },
  { rank: 6, userId: 6, username: "GoldenBoot", avatar: "🥇", points: 590, confirmedPredictions: 230, exactScores: 30, correctOutcomes: 145 },
  { rank: 7, userId: 7, username: "DreamTeam", avatar: "🌟", points: 540, confirmedPredictions: 280, exactScores: 25, correctOutcomes: 138 },
  { rank: 57, userId: 57, username: "Вы", avatar: "🙂", points: 345, confirmedPredictions: 455, exactScores: 48, correctOutcomes: 186, isCurrentUser: true }
];

export const predictions: Prediction[] = [
  { id: 1, userId: 57, matchId: 2, draftHomeScore: 2, draftAwayScore: 1, confirmedHomeScore: 2, confirmedAwayScore: 1, status: "confirmed", confirmedAt: new Date().toISOString(), pointsAwarded: 0 },
  { id: 2, userId: 57, matchId: 3, draftHomeScore: 1, draftAwayScore: 1, confirmedHomeScore: 1, confirmedAwayScore: 1, status: "confirmed", confirmedAt: new Date().toISOString(), pointsAwarded: 0 },
  { id: 3, userId: 57, matchId: 5, draftHomeScore: 1, draftAwayScore: 0, confirmedHomeScore: 1, confirmedAwayScore: 0, status: "confirmed", confirmedAt: new Date().toISOString(), pointsAwarded: 0 },
  { id: 4, userId: 57, matchId: 6, draftHomeScore: 2, draftAwayScore: 0, confirmedHomeScore: 2, confirmedAwayScore: 0, status: "confirmed", confirmedAt: new Date().toISOString(), pointsAwarded: 0 },
  { id: 5, userId: 57, matchId: 7, draftHomeScore: 3, draftAwayScore: 1, confirmedHomeScore: 3, confirmedAwayScore: 1, status: "confirmed", confirmedAt: new Date().toISOString(), pointsAwarded: 0 }
];

export const adminStats = [
  ["Всего пользователей", "12,840"],
  ["Активных сегодня", "3,128"],
  ["Confirmed прогнозов", "87,420"],
  ["Draft прогнозов", "9,306"],
  ["E-mail собран", "7,880"],
  ["Qualified invites", "1,446"],
  ["Pending USD", "128"],
  ["Suspicious users", "34"]
];

export const funCandidates: FunCandidate[] = [
  {
    id: 1,
    userId: 1,
    sourceType: "draw_group",
    sourceId: 1,
    amount: 10,
    status: "pending_review"
  },
  {
    id: 2,
    userId: 57,
    sourceType: "draw_group",
    sourceId: 1,
    amount: 10,
    status: "approved",
    reviewedBy: 1,
    reviewedAt: new Date().toISOString()
  }
];
