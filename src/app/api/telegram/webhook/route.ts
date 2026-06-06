import { sendTelegramMessage } from "@/lib/telegram";

export async function POST(request: Request) {
  const update = await request.json();
  const message = update.message;

  if (message?.chat?.id && message?.text?.startsWith("/start")) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://example.com";
    await sendTelegramMessage({
      telegramId: String(message.chat.id),
      text: "Открой World Cup Predictor и сделай точный прогноз.",
      replyMarkup: {
        inline_keyboard: [[{ text: "Открыть приложение", web_app: { url: `${appUrl}/app` } }]]
      }
    });
  }

  return Response.json({ ok: true });
}

export async function GET() {
  return Response.json({ ok: true, endpoint: "telegram-webhook" });
}
