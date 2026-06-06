import assert from "node:assert/strict";
import test from "node:test";
import {
  calculatePredictionPoints,
  confirmPrediction,
  draftPrediction,
  evaluateDrawEligibility,
  mainLeaderboardIsOpen,
  predictionDeadlineForMatch
} from "../src/lib/domain.ts";
import { formatGmt1DateTime } from "../src/lib/time.ts";
import { fixtureSeeds, teamSeeds } from "../src/lib/fixture-data.ts";

test("deadline is 23:59 on the day before match date", () => {
  const deadline = predictionDeadlineForMatch(new Date(2026, 5, 15, 20, 0));
  assert.equal(deadline.getFullYear(), 2026);
  assert.equal(deadline.getMonth(), 5);
  assert.equal(deadline.getDate(), 14);
  assert.equal(deadline.getHours(), 23);
  assert.equal(deadline.getMinutes(), 59);
});

test("points are exact score 5, correct outcome 3, miss 0", () => {
  const result = { homeScore: 2, awayScore: 1 };
  assert.equal(calculatePredictionPoints({ confirmedHomeScore: 2, confirmedAwayScore: 1 }, result), 5);
  assert.equal(calculatePredictionPoints({ confirmedHomeScore: 1, confirmedAwayScore: 0 }, result), 3);
  assert.equal(calculatePredictionPoints({ confirmedHomeScore: 1, confirmedAwayScore: 1 }, result), 0);
  assert.equal(calculatePredictionPoints({ confirmedHomeScore: 1, confirmedAwayScore: 2 }, result), 0);
});

test("draft edits do not count until the player confirms again", () => {
  const confirmed = {
    id: 1,
    userId: 57,
    matchId: 2,
    draftHomeScore: 2,
    draftAwayScore: 1,
    confirmedHomeScore: 2,
    confirmedAwayScore: 1,
    status: "confirmed",
    pointsAwarded: 0
  };

  const edited = draftPrediction(confirmed, { userId: 57, matchId: 2, homeScore: 3, awayScore: 1 });
  assert.equal(edited.status, "edited_draft");
  assert.equal(edited.confirmedHomeScore, 2);
  assert.equal(edited.draftHomeScore, 3);

  const reconfirmed = confirmPrediction(edited, new Date("2026-06-20T12:00:00.000Z"));
  assert.equal(reconfirmed.status, "confirmed");
  assert.equal(reconfirmed.confirmedHomeScore, 3);
  assert.equal(reconfirmed.confirmedAwayScore, 1);
});

test("draw eligibility requires activity, top zone, email/rules, and clean status", () => {
  const baseUser = {
    email: "player@example.com",
    is18Confirmed: true,
    rulesAccepted: true,
    funEligible: true,
    fraudStatus: "normal"
  };
  const drawGroup = { matchesCount: 6, qualificationPercent: 70, topPercentForDraw: 10 };
  assert.equal(evaluateDrawEligibility({ user: baseUser, drawGroup, confirmedPredictions: 5, rank: 9, participantsCount: 120 }).eligible, true);
  assert.deepEqual(evaluateDrawEligibility({ user: baseUser, drawGroup, confirmedPredictions: 3, rank: 9, participantsCount: 120 }).reasons, ["not_enough_confirmed_predictions"]);
  assert.deepEqual(evaluateDrawEligibility({ user: { ...baseUser, fraudStatus: "suspicious" }, drawGroup, confirmedPredictions: 5, rank: 9, participantsCount: 120 }).reasons, ["profile_not_fun_eligible"]);
});

test("main leaderboard starts only after playoff bracket publication", () => {
  assert.equal(mainLeaderboardIsOpen("draft"), false);
  assert.equal(mainLeaderboardIsOpen("published"), true);
  assert.equal(mainLeaderboardIsOpen("locked"), true);
});

test("GMT+1 formatting is fixed and does not use local machine timezone", () => {
  assert.equal(formatGmt1DateTime("2026-06-11T20:00:00+01:00"), "11 июн., 20:00");
  assert.equal(formatGmt1DateTime("2026-06-12T03:00:00+01:00"), "12 июн., 03:00");
});

test("seed contains all 12 groups, 48 teams, 72 fixtures, flags, and fixed GMT+1 kickoffs", () => {
  assert.equal(teamSeeds.length, 48);
  assert.equal(fixtureSeeds.length, 72);
  for (const groupCode of "ABCDEFGHIJKL") {
    assert.equal(teamSeeds.filter((team) => team.groupCode === groupCode).length, 4);
    assert.equal(fixtureSeeds.filter((match) => match.groupCode === groupCode).length, 6);
  }
  assert.equal(teamSeeds.every((team) => team.flagEmoji), true);
  const openingMatch = fixtureSeeds.find((match) => match.matchNumber === 1);
  assert.equal(openingMatch.etDate, "2026-06-11");
  assert.equal(openingMatch.etTime, "15:00");
});
