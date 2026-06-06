"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { CalendarDays, Copy, Lock, Medal, Shield, Trophy, UserRound, UsersRound } from "lucide-react";
import { leaderboard, matches, periods, predictions, teams } from "@/lib/seed";
import { formatGmt1DateTime } from "@/lib/time";
import { hapticImpact, hapticSelection, hapticSuccess, TelegramBridge } from "./telegram-bridge";
import { postJson } from "@/lib/client-api";
import { useTelegramBootstrap, type AppBootstrap } from "./use-telegram-bootstrap";
import type { User } from "@/lib/types";

type View = "home" | "matches" | "prediction" | "period" | "main" | "profile" | "invites" | "league" | "mine" | "prizes";

const nav: { key: View; label: string; icon: string }[] = [
  { key: "home", label: "Главная", icon: "⌂" },
  { key: "matches", label: "Матчи", icon: "●" },
  { key: "period", label: "Рейтинг", icon: "♛" },
  { key: "invites", label: "Инвайты", icon: "☷" },
  { key: "mine", label: "Мои", icon: "☰" }
];

const copy = {
  close: "Закрыть",
  miniApp: "мини-приложение",
  prizeFund: "Призовой фонд",
  currentPeriod: "Текущий период",
  groupAB: "Группа A–B",
  active: "Активен",
  deadlineShort: "Приём прогнозов закрывается за день до матча в 23:59 GMT+1",
  periodProgress: "Прогресс к призам периода",
  toPrizeZone: "До зоны призов: 455 очков",
  upcomingMatches: "Ближайшие матчи",
  seeAll: "Смотреть все",
  makePrediction: "Сделать прогноз",
  invite: "Инвайты",
  activeFriends: "активных друзей",
  prizeHow: "Как получить USD-приз",
  playoff: "Плей-офф",
  playoffSoon: "Сетка появится после публикации администратором.",
  exactScore: "Точный счёт",
  confirmed: "Зафиксирован",
  confirmedMessage: "Прогноз зафиксирован",
  privatePredictions: "Ваш прогноз увидите только вы. Прогнозы других игроков скрыты.",
  periodRating: "Рейтинг периода",
  publicHidden: "Прогнозы других игроков не отображаются публично.",
  mainRatingStarts: "Главный рейтинг стартует после группового этапа",
  stayInGame: "Оставайтесь в игре!",
  mainHint: "Набирайте очки в группах и попадите в главный рейтинг, когда сетка плей-офф будет опубликована.",
  emailVerified: "Email подтверждён",
  inviteTitle: "Приглашайте друзей и получайте награды",
  yourLink: "Ваша ссылка",
  readyText: "Готовый текст для друзей",
  inviteBody: "Присоединяйся к World Cup Predictor! $50,000 USD призовой фонд и точные счета решают всё.",
  inviteTelegram: "Пригласить в Telegram",
  friendLeague: "Лига друзей",
  privateLeague: "Это приватная лига только для друзей. Без денежных призов.",
  fixedPredictions: "Зафиксированные прогнозы",
  draft: "Черновики",
  finished: "Завершённые",
  noBets: "USD-призы — это турнирные награды. В приложении нет ставок, депозитов, покупки прогнозов или баланса."
};

function team(id: number) {
  const item = teams.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing team ${id}`);
  return item;
}

function dateLabel(iso: string) {
  return `${formatGmt1DateTime(iso)} GMT+1`;
}

function avatarStyle(index: number): CSSProperties {
  return { "--avatar-index": String(index % 8) } as CSSProperties;
}

function Header({ sessionLabel, loading }: { sessionLabel: string; loading: boolean }) {
  return (
    <header className="tg-header">
      <button className="ghost-button" style={{ minHeight: 32 }}>{copy.close}</button>
      <div className="tg-title">
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7, color: "inherit", fontSize: 13 }}>
          <img className="brand-mark" src="/assets/app-icon-gpt.png" alt="" />
          World Cup Predictor
        </span>
        <span>{loading ? "Telegram auth..." : sessionLabel}</span>
      </div>
      <button className="ghost-button" aria-label="Профиль" style={{ minHeight: 32 }}>☻</button>
    </header>
  );
}

function Home({ setView, bootstrap, authError }: { setView: (view: View) => void; bootstrap: AppBootstrap | null; authError: string | null }) {
  const sourceMatches = bootstrap?.matches ?? matches;
  const prizePool = bootstrap?.prizePool ?? 50000;
  const invite = bootstrap?.invite;
  const nextMatches = sourceMatches.slice(0, 4);
  return (
    <main className="screen">
      <section className="panel hero-prize">
        <div className="prize-copy">
          <small>{copy.prizeFund}</small>
          <strong>${prizePool.toLocaleString("en-US")}</strong>
          <small>USD guaranteed</small>
        </div>
      </section>

      <section className="panel prize-card">
        <div className="between">
          <div>
            <div className="muted" style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 800 }}>USD prize pool</div>
            <strong style={{ display: "block", fontSize: 22, color: "var(--gold)", marginTop: 2 }}>${prizePool.toLocaleString("en-US")}</strong>
          </div>
          <span className="pill green">Guaranteed</span>
        </div>
        <div className="row" style={{ marginTop: 10, gap: 6, flexWrap: "wrap" }}>
          <span className="pill gray">Free predictions</span>
          <span className="pill gray">Exact score</span>
          <span className="pill gray">Admin verified</span>
        </div>
      </section>

      <section className="trust-strip" style={{ marginTop: 10 }}>
        <div className="trust-item"><b>Free</b><span>No deposits</span></div>
        <div className="trust-item"><b>USD</b><span>Verified prizes</span></div>
        <div className="trust-item"><b>Fair</b><span>Admin review</span></div>
      </section>
      <button className="ghost-button" onClick={() => setView("prizes")} style={{ width: "100%", marginTop: 8 }}>{copy.prizeHow}</button>
      {authError ? (
        <section className="panel" style={{ padding: 12, marginTop: 10, borderColor: "rgba(255,76,109,.35)" }}>
          <b>Telegram session</b>
          <p className="muted" style={{ margin: "4px 0 0", fontSize: 12 }}>{authError}</p>
        </section>
      ) : null}

      <section className="panel stack" style={{ padding: 14, marginTop: 10 }}>
        <div className="between">
          <div>
            <div className="muted" style={{ fontSize: 11 }}>{copy.currentPeriod}</div>
            <h1 style={{ margin: "3px 0 0", fontSize: 26 }}>{copy.groupAB}</h1>
          </div>
          <span className="pill green">{copy.active}</span>
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>{copy.deadlineShort}</p>
      </section>

      <section className="panel stack" style={{ padding: 12, marginTop: 10 }}>
        <div className="between">
          <span className="muted" style={{ textTransform: "uppercase", fontSize: 11, fontWeight: 800 }}>{copy.periodProgress}</span>
          <Trophy size={26} color="var(--gold)" />
        </div>
        <div className="progress-track"><div className="progress-fill" style={{ width: "72%" }} /></div>
        <span style={{ color: "#9effbd", fontSize: 12 }}>{copy.toPrizeZone}</span>
      </section>

      <div className="between section-title">
        <span>{copy.upcomingMatches}</span>
        <button className="ghost-button" onClick={() => setView("matches")} style={{ minHeight: 24, padding: "0 8px", fontSize: 11 }}>{copy.seeAll}</button>
      </div>
      <section className="panel">
        {nextMatches.map((match) => (
          <div className="match-row" key={match.id}>
            <div className="team"><span className="flag">{team(match.teamHomeId).flagEmoji}</span>{team(match.teamHomeId).nameRu}</div>
            <div className="muted" style={{ textAlign: "center", fontSize: 11 }}>
              <b style={{ color: "var(--soft)" }}>#{match.matchNumber}</b>
              <br />
              {dateLabel(match.matchDatetime)}
            </div>
            <div className="team" style={{ justifyContent: "flex-end" }}>{team(match.teamAwayId).nameRu}<span className="flag">{team(match.teamAwayId).flagEmoji}</span></div>
          </div>
        ))}
      </section>

      <button className="cta" onClick={() => setView("prediction")} style={{ marginTop: 12 }}>{copy.makePrediction}</button>

      <section className="panel" style={{ marginTop: 12, padding: 14 }}>
        <div className="between">
          <div className="row">
            <UsersRound color="#8c8cff" />
            <div>
              <strong>{copy.invite}</strong>
              <div className="muted" style={{ fontSize: 12 }}><b style={{ color: "#fff", fontSize: 22 }}>{invite?.activeFriends ?? 3} / {invite?.requiredFriends ?? 5}</b> {copy.activeFriends}</div>
            </div>
          </div>
          <button className="ghost-button" onClick={() => setView("invites")} style={{ width: 34 }}>›</button>
        </div>
      </section>
    </main>
  );
}

function Matches({ setView }: { setView: (view: View) => void }) {
  const [activePeriod, setActivePeriod] = useState("A-B");
  const activeGroupCodes = activePeriod === "PLAYOFF" ? [] : activePeriod.split("-");
  const grouped = useMemo(
    () => activeGroupCodes.map((code) => ({ code, items: matches.filter((match) => match.groupCode === code) })),
    [activePeriod]
  );

  return (
    <main className="screen">
      <div className="tabs">
        {periods.map((period) => (
          <button className={`tab ${period.code === activePeriod ? "active" : ""}`} key={period.id} onClick={() => setActivePeriod(period.code)}>
            {period.code === "PLAYOFF" ? "Playoff" : period.code}
          </button>
        ))}
      </div>
      {activePeriod === "PLAYOFF" ? (
        <section className="panel" style={{ padding: 16 }}>
          <b>{copy.playoff}</b>
          <p className="muted" style={{ marginBottom: 0 }}>{copy.playoffSoon}</p>
        </section>
      ) : null}
      {grouped.map((group) => (
        <section key={group.code}>
          <h2 className="section-title">Группа {group.code}</h2>
          <div className="panel">
            {group.items.map((match) => (
              <button className="match-row match-card" key={match.id} onClick={() => setView("prediction")}>
                <div className="team"><span className="flag">{team(match.teamHomeId).flagEmoji}</span>{team(match.teamHomeId).nameRu}</div>
                <div style={{ textAlign: "center" }}>
                  <b style={{ fontSize: 11, color: "var(--gold)" }}>#{match.matchNumber}</b>
                  <div style={{ fontSize: 11 }}>{dateLabel(match.matchDatetime)}</div>
                  <span className={match.status === "upcoming" ? "pill green" : "pill gray"}>{match.status === "upcoming" ? "Приём открыт" : "Будет открыт"}</span>
                  <div className="match-meta">{match.venue}</div>
                </div>
                <div className="team" style={{ justifyContent: "flex-end" }}>{team(match.teamAwayId).nameRu}<span className="flag">{team(match.teamAwayId).flagEmoji}</span></div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

function PredictionScreen() {
  const match = matches[1];
  const home = team(match.teamHomeId);
  const away = team(match.teamAwayId);
  const [homeScore, setHomeScore] = useState(2);
  const [awayScore, setAwayScore] = useState(1);
  const [confirmed, setConfirmed] = useState(true);
  const [saveState, setSaveState] = useState<"idle" | "draft" | "confirming" | "saved" | "error">("saved");
  const [error, setError] = useState("");
  const updateScore = (side: "home" | "away", delta: number) => {
    hapticSelection();
    setConfirmed(false);
    setSaveState("idle");
    if (side === "home") setHomeScore((score) => Math.max(0, score + delta));
    else setAwayScore((score) => Math.max(0, score + delta));
  };
  const saveDraft = async () => {
    setSaveState("draft");
    setError("");
    try {
      await postJson("/api/predictions/draft", { matchId: match.id, homeScore, awayScore });
      setSaveState("idle");
    } catch (caught) {
      setSaveState("error");
      setError(caught instanceof Error ? caught.message : "Не удалось сохранить черновик");
    }
  };
  const confirm = async () => {
    setSaveState("confirming");
    setError("");
    try {
      await postJson("/api/predictions/draft", { matchId: match.id, homeScore, awayScore });
      await postJson("/api/predictions/confirm", { matchId: match.id });
      hapticSuccess();
      setConfirmed(true);
      setSaveState("saved");
    } catch (caught) {
      setSaveState("error");
      setError(caught instanceof Error ? caught.message : "Не удалось зафиксировать прогноз");
    }
  };

  return (
    <main className="screen">
      <section className="panel stadium-band" style={{ padding: 16, textAlign: "center" }}>
        <div className="muted">{dateLabel(match.matchDatetime)} · Группа {match.groupCode} · #{match.matchNumber}</div>
        <div className="between" style={{ marginTop: 18 }}>
          <div className="stack" style={{ justifyItems: "center" }}><span className="flag" style={{ width: 54, height: 38 }}>{home.flagEmoji}</span><b>{home.nameRu}</b></div>
          <strong style={{ fontSize: 26, color: "#78a5ff" }}>VS</strong>
          <div className="stack" style={{ justifyItems: "center" }}><span className="flag" style={{ width: 54, height: 38 }}>{away.flagEmoji}</span><b>{away.nameRu}</b></div>
        </div>
      </section>

      <section className="panel" style={{ padding: 14, marginTop: 10 }}>
        <div className="row"><CalendarDays size={18} color="var(--gold)" /><span>Приём прогнозов закрывается за день до матча, 23:59 GMT+1</span></div>
        <p className="muted" style={{ marginBottom: 0, fontSize: 12 }}>В день матча прогнозы не принимаются.</p>
      </section>

      <h2 className="section-title">{copy.exactScore}</h2>
      <section className="score-box">
        <div>
          <div className="score-card">{homeScore}</div>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="ghost-button score-stepper" onClick={() => updateScore("home", -1)} style={{ flex: 1 }}>−</button>
            <button className="ghost-button score-stepper" onClick={() => updateScore("home", 1)} style={{ flex: 1 }}>+</button>
          </div>
        </div>
        <strong style={{ textAlign: "center", fontSize: 28 }}>:</strong>
        <div>
          <div className="score-card">{awayScore}</div>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="ghost-button score-stepper" onClick={() => updateScore("away", -1)} style={{ flex: 1 }}>−</button>
            <button className="ghost-button score-stepper" onClick={() => updateScore("away", 1)} style={{ flex: 1 }}>+</button>
          </div>
        </div>
      </section>
      <button className="ghost-button" onClick={saveDraft} style={{ width: "100%", marginTop: 10 }}>
        {saveState === "draft" ? "Сохраняем..." : "Сохранить черновик"}
      </button>

      <section className="panel" style={{ padding: 12, marginTop: 12, borderColor: confirmed ? "rgba(45,219,117,.42)" : undefined }}>
        <div className="between">
          <div className="row"><span className="pill green">✓</span><div><b>{copy.confirmedMessage}</b><div className="muted" style={{ fontSize: 12 }}>20 июня, 18:43</div></div></div>
          <span className="pill green">{copy.confirmed}</span>
        </div>
      </section>
      {saveState === "error" ? <p style={{ color: "var(--danger)", fontSize: 12 }}>{error}</p> : null}
      <button className="cta" onClick={confirm} disabled={saveState === "confirming"} style={{ marginTop: 12 }}>
        {saveState === "confirming" ? "Фиксируем..." : confirmed ? "Изменить прогноз" : "Зафиксировать прогноз"}
      </button>
      <section className="panel row" style={{ padding: 12, marginTop: 12, color: "var(--soft)" }}><Lock size={18} />{copy.privatePredictions}</section>
    </main>
  );
}

function PeriodRating() {
  return (
    <main className="screen">
      <h1 style={{ fontSize: 25, lineHeight: 1.15 }}>{copy.periodRating}<br />{copy.groupAB} ⓘ</h1>
      <p className="muted">До конца периода: 5д 14ч</p>
      <section className="panel">
        {leaderboard.map((entry) => (
          <div className="leader-row" key={entry.userId} style={{ gridTemplateColumns: "32px 1fr 64px 76px", background: entry.isCurrentUser ? "linear-gradient(90deg, rgba(62,72,255,.52), rgba(62,72,255,.12))" : undefined }}>
            <b>{entry.rank <= 3 ? ["1", "2", "3"][entry.rank - 1] : entry.rank}</b>
            <span className="row" style={{ gap: 8 }}>
              <span className="fan-avatar" style={avatarStyle(entry.rank - 1)} />
              {entry.username}
            </span>
            <b>{entry.points}</b>
            <span className="muted">{entry.confirmedPredictions || "—"}</span>
          </div>
        ))}
      </section>
      <section className="panel row" style={{ padding: 14, marginTop: 14 }}><Lock size={18} />{copy.publicHidden}</section>
    </main>
  );
}

function MainRating() {
  return (
    <main className="screen" style={{ display: "grid", alignContent: "center", minHeight: "calc(100dvh - 58px)" }}>
      <section style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 28, lineHeight: 1.15 }}>{copy.mainRatingStarts}</h1>
        <img className="playoff-orb" src="/assets/neon-football-gpt.png" alt="" />
        <h2>{copy.playoff}</h2>
        <p className="muted">1/8 финала · 1/4 финала · 1/2 финала · Финал</p>
        <section className="panel" style={{ padding: 14, marginTop: 18, textAlign: "left" }}>
          <b>{copy.stayInGame}</b>
          <p className="muted" style={{ marginBottom: 0 }}>{copy.mainHint}</p>
        </section>
      </section>
    </main>
  );
}

function Profile({ user }: { user: User | null }) {
  const displayName = user?.telegramFirstName || user?.telegramUsername || "GoalMaster";
  const username = user?.telegramUsername ? `@${user.telegramUsername}` : "@goalmaster";
  return (
    <main className="screen">
      <section style={{ textAlign: "center", paddingTop: 18 }}>
        <div className="fan-avatar large" style={avatarStyle(1)} />
        <h1 style={{ marginBottom: 0 }}>{displayName} {user?.emailVerified ? "✓" : ""}</h1>
        <p className="muted">{username}</p>
      </section>
      <section className="admin-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
        {[["2,760", "Всего очков"], ["186", "Успешных исходов"], ["48", "Точных счётов"], ["27", "Активных дней"]].map(([value, label]) => (
          <div className="admin-card" key={label} style={{ textAlign: "center" }}><b style={{ color: "var(--gold)", fontSize: 22 }}>{value}</b><div className="muted" style={{ fontSize: 12 }}>{label}</div></div>
        ))}
      </section>
      <section className="panel row" style={{ padding: 14, marginTop: 12 }}><Shield color="var(--green)" />{user?.emailVerified ? copy.emailVerified : "Email нужен для USD eligibility"}</section>
      <section className="panel row" style={{ padding: 14, marginTop: 12 }}><Lock size={18} />Прогнозы этих игроков скрыты. Статистика основана только на результатах.</section>
    </main>
  );
}

function Invites({ bootstrap }: { bootstrap: AppBootstrap | null }) {
  const invite = bootstrap?.invite;
  const activeFriends = invite?.activeFriends ?? 3;
  const requiredFriends = invite?.requiredFriends ?? 5;
  const progress = Math.min(100, Math.round((activeFriends / requiredFriends) * 100));
  return (
    <main className="screen">
      <h1 style={{ fontSize: 22 }}>{copy.inviteTitle}</h1>
      <section className="panel stack" style={{ padding: 14 }}>
        <b className="muted">{copy.yourLink}</b>
        <div className="between"><span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{invite?.link ?? "https://t.me/WCPredictor_bot?start=goal123"}</span><Copy size={18} /></div>
      </section>
      <section className="panel stack" style={{ padding: 14, marginTop: 10 }}>
        <b className="muted">{copy.readyText}</b>
        <p style={{ margin: 0 }}>{invite?.text ?? copy.inviteBody}</p>
      </section>
      <section className="panel" style={{ padding: 16, marginTop: 12 }}>
        <div className="row"><UsersRound color="#8c8cff" size={42} /><b style={{ fontSize: 28 }}>{activeFriends} / {requiredFriends}</b><span className="muted">{copy.activeFriends}</span></div>
        <div className="progress-track" style={{ marginTop: 14 }}><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
      </section>
      <button className="cta" style={{ marginTop: 12 }}>{copy.inviteTelegram}</button>
    </main>
  );
}

function League() {
  const rows = [["Вы", 345], ["Alex_M", 330], ["FootyAlex", 280], ["DimaPro", 210], ["Sasha_97", 180], ["Kuzya", 140], ["VovaS", 120], ["Nikolai", 90]];
  return (
    <main className="screen">
      <section className="panel" style={{ padding: 12, background: "linear-gradient(90deg, rgba(124,67,255,.56), rgba(8,15,25,.92))" }}>🔒 {copy.privateLeague}</section>
      <h1>{copy.friendLeague}</h1>
      <p className="muted">8 участников</p>
      <section className="panel">
        {rows.map(([name, points], index) => (
          <div className="leader-row" key={name} style={{ gridTemplateColumns: "28px 1fr 64px", background: index === 0 ? "rgba(255,208,93,.16)" : undefined }}>
            <b>{index + 1}</b>
            <span className="row" style={{ gap: 8 }}><span className="fan-avatar" style={avatarStyle(index)} />{name}</span>
            <b>{points}</b>
          </div>
        ))}
      </section>
      <section className="panel row" style={{ padding: 14, marginTop: 12 }}><Lock size={18} />Прогнозы участников этой лиги скрыты.</section>
    </main>
  );
}

function MyPredictions() {
  const tabs = [[copy.draft, 2], [copy.confirmed, 5], [copy.finished, 7]];
  return (
    <main className="screen">
      <div className="tabs">{tabs.map(([label, count], index) => <button className={`tab ${index === 1 ? "active" : ""}`} key={label}>{label} {count}</button>)}</div>
      <h2 className="section-title">{copy.fixedPredictions}</h2>
      <section className="panel">
        {predictions.map((prediction) => {
          const match = matches.find((item) => item.id === prediction.matchId)!;
          return (
            <div className="prediction-row" key={prediction.id} style={{ gridTemplateColumns: "1fr 56px 1fr 94px" }}>
              <span><span className="flag">{team(match.teamHomeId).flagEmoji}</span> {team(match.teamHomeId).nameRu}</span>
              <b>{prediction.confirmedHomeScore} : {prediction.confirmedAwayScore}</b>
              <span>{team(match.teamAwayId).nameRu} <span className="flag">{team(match.teamAwayId).flagEmoji}</span></span>
              <span className="pill green">{copy.confirmed}</span>
            </div>
          );
        })}
      </section>
      <section className="panel row" style={{ padding: 14, marginTop: 12 }}><Lock size={18} />{copy.publicHidden}</section>
    </main>
  );
}

function Prizes() {
  const steps = [
    ["1", "Делайте бесплатные прогнозы", "Выберите точный счёт и обязательно зафиксируйте прогноз до дедлайна."],
    ["2", "Набирайте очки", "Точный счёт даёт 5 очков, правильный исход 3 очка."],
    ["3", "Попадайте в рейтинги", "В группах цель — топ-10% своей draw group, в плей-офф стартует главный рейтинг."],
    ["4", "Пройдите проверку", "USD winners публикуются только после admin review и проверки eligibility."]
  ];

  return (
    <main className="screen">
      <section className="panel hero-prize" style={{ minHeight: 132 }}>
        <div className="prize-copy">
          <small>USD prize pool</small>
          <strong>$50,000</strong>
          <small>free to play</small>
        </div>
      </section>
      <section className="trust-strip" style={{ marginTop: 10 }}>
        <div className="trust-item"><b>No bets</b><span>Прогнозы бесплатны</span></div>
        <div className="trust-item"><b>No balance</b><span>Нет депозитов</span></div>
        <div className="trust-item"><b>Verified</b><span>Проверка админом</span></div>
      </section>
      <h1 style={{ fontSize: 24, lineHeight: 1.15 }}>{copy.prizeHow}</h1>
      <section className="panel">
        {steps.map(([num, title, body]) => (
          <div className="leader-row" key={num} style={{ gridTemplateColumns: "34px 1fr" }}>
            <span className="pill green">{num}</span>
            <div><b>{title}</b><p className="muted" style={{ margin: "4px 0 0", fontSize: 12 }}>{body}</p></div>
          </div>
        ))}
      </section>
      <section className="panel" style={{ padding: 14, marginTop: 12, borderColor: "rgba(255,208,93,.28)" }}>
        <b>Важно</b>
        <p className="muted" style={{ marginBottom: 0 }}>{copy.noBets}</p>
      </section>
    </main>
  );
}

export default function TelegramAppPage() {
  const [view, setView] = useState<View>("home");
  const session = useTelegramBootstrap();
  const activeUser = session.user ?? session.bootstrap?.currentUser ?? null;
  const sessionLabel = session.demo
    ? "demo session"
    : activeUser?.telegramUsername
      ? `@${activeUser.telegramUsername}`
      : copy.miniApp;
  const goHome = () => setView("home");
  const content = {
    home: <Home setView={setView} bootstrap={session.bootstrap} authError={session.error} />,
    matches: <Matches setView={setView} />,
    prediction: <PredictionScreen />,
    period: <PeriodRating />,
    main: <MainRating />,
    profile: <Profile user={activeUser} />,
    invites: <Invites bootstrap={session.bootstrap} />,
    league: <League />,
    mine: <MyPredictions />,
    prizes: <Prizes />
  }[view];

  return (
    <div className="tg-shell">
      <div className="phone-app">
        <TelegramBridge canGoBack={view !== "home"} onBack={goHome} />
        <Header sessionLabel={sessionLabel} loading={session.loading} />
        {content}
        <nav className="bottom-nav">
          {nav.map((item) => (
          <button key={item.key} className={`nav-item ${view === item.key ? "active" : ""}`} onClick={() => { hapticImpact("light"); setView(item.key); }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <button onClick={() => { hapticImpact("light"); setView("main"); }} aria-label="Главный рейтинг" className="floating-shortcut floating-right"><Medal size={18} /></button>
        <button onClick={() => { hapticImpact("light"); setView("profile"); }} aria-label="Профиль" className="floating-shortcut floating-left"><UserRound size={18} /></button>
      </div>
    </div>
  );
}
