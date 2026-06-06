import crypto from "node:crypto";
import { languageFromTelegram } from "./domain";

export type TelegramUserPayload = {
  id: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  language_code?: string;
};

export function validateTelegramInitData(initData: string, botToken = process.env.TELEGRAM_BOT_TOKEN) {
  if (!botToken) {
    throw new Error("TELEGRAM_BOT_TOKEN is required to validate Telegram initData.");
  }

  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return false;
  if (!/^[a-f0-9]{64}$/i.test(hash)) return false;
  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secret = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
  const calculated = crypto.createHmac("sha256", secret).update(dataCheckString).digest("hex");

  return crypto.timingSafeEqual(Buffer.from(calculated, "hex"), Buffer.from(hash, "hex"));
}

export function parseTelegramInitData(initData: string) {
  const params = new URLSearchParams(initData);
  const userRaw = params.get("user");
  const startParam = params.get("start_param");
  if (!userRaw) throw new Error("Telegram initData is missing user payload.");
  const user = JSON.parse(userRaw) as TelegramUserPayload;
  return {
    telegramId: String(user.id),
    telegramUsername: user.username ?? `user${user.id}`,
    telegramFirstName: user.first_name ?? "",
    telegramLastName: user.last_name ?? "",
    telegramLanguageCode: user.language_code ?? "",
    appLanguage: languageFromTelegram(user.language_code),
    startParam
  };
}

export async function sendTelegramMessage(params: { telegramId: string; text: string; replyMarkup?: unknown }) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false, skipped: true, reason: "missing_token" };

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: params.telegramId,
      text: params.text,
      parse_mode: "HTML",
      reply_markup: params.replyMarkup
    })
  });

  return response.json();
}
