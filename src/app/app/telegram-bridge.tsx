"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        initData?: string;
        initDataUnsafe?: {
          user?: {
            id: number;
            username?: string;
            first_name?: string;
            last_name?: string;
            language_code?: string;
          };
          start_param?: string;
        };
        colorScheme?: "light" | "dark";
        ready: () => void;
        expand: () => void;
        setHeaderColor?: (color: string) => void;
        setBackgroundColor?: (color: string) => void;
        BackButton?: {
          show: () => void;
          hide: () => void;
          onClick: (callback: () => void) => void;
          offClick: (callback: () => void) => void;
        };
        HapticFeedback?: {
          impactOccurred: (style: "light" | "medium" | "heavy" | "rigid" | "soft") => void;
          notificationOccurred: (type: "error" | "success" | "warning") => void;
          selectionChanged: () => void;
        };
      };
    };
  }
}

export function hapticImpact(style: "light" | "medium" | "heavy" | "rigid" | "soft" = "light") {
  window.Telegram?.WebApp?.HapticFeedback?.impactOccurred(style);
}

export function hapticSelection() {
  window.Telegram?.WebApp?.HapticFeedback?.selectionChanged();
}

export function hapticSuccess() {
  window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("success");
}

export function hapticWarning() {
  window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("warning");
}

export function TelegramBridge({ canGoBack, onBack }: { canGoBack: boolean; onBack: () => void }) {
  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;

    webApp.ready();
    webApp.expand();
    webApp.setHeaderColor?.("#050912");
    webApp.setBackgroundColor?.("#050912");
  }, []);

  useEffect(() => {
    const backButton = window.Telegram?.WebApp?.BackButton;
    if (!backButton) return;

    if (canGoBack) backButton.show();
    else backButton.hide();

    backButton.onClick(onBack);
    return () => backButton.offClick(onBack);
  }, [canGoBack, onBack]);

  return null;
}
