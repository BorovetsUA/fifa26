"use client";

import { useEffect, useState } from "react";
import { postJson } from "@/lib/client-api";
import type { DrawGroup, LeaderboardEntry, Match, Period, Prediction, Team, User } from "@/lib/types";

export type AppBootstrap = {
  prizePool: number;
  currentUser: User;
  currentPeriod: Period;
  periods: Period[];
  drawGroups: DrawGroup[];
  teams: Team[];
  matches: Match[];
  leaderboard: LeaderboardEntry[];
  invite: {
    link: string;
    text: string;
    activeFriends: number;
    requiredFriends: number;
  };
  mainLeaderboardOpen: boolean;
  predictions: Prediction[];
};

type TelegramAuthResponse = {
  user: User;
  startParam?: string | null;
  demo?: boolean;
};

type BootstrapState = {
  loading: boolean;
  demo: boolean;
  user: User | null;
  bootstrap: AppBootstrap | null;
  startParam: string | null;
  error: string | null;
};

export function useTelegramBootstrap() {
  const [state, setState] = useState<BootstrapState>({
    loading: true,
    demo: false,
    user: null,
    bootstrap: null,
    startParam: null,
    error: null
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const initData = window.Telegram?.WebApp?.initData ?? "";
        const authPayload = initData ? { initData } : { demo: true };
        const auth = await postJson<TelegramAuthResponse>("/api/telegram/auth", authPayload);
        const bootstrapResponse = await fetch("/api/app/bootstrap", { cache: "no-store" });
        const bootstrap = (await bootstrapResponse.json()) as AppBootstrap;

        if (!bootstrapResponse.ok) {
          throw new Error("Не удалось загрузить данные приложения.");
        }

        if (!cancelled) {
          setState({
            loading: false,
            demo: Boolean(auth.demo),
            user: auth.user,
            bootstrap,
            startParam: auth.startParam ?? null,
            error: null
          });
        }
      } catch (error) {
        if (!cancelled) {
          setState((current) => ({
            ...current,
            loading: false,
            error: error instanceof Error ? error.message : "Не удалось открыть Telegram-сессию."
          }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
