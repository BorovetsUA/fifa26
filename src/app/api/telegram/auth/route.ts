import { parseTelegramInitData, validateTelegramInitData } from "@/lib/telegram";
import { upsertDemoUser } from "@/lib/store";
import { currentUser } from "@/lib/seed";
import { z } from "zod";

const authSchema = z.object({
  initData: z.string().optional(),
  demo: z.boolean().optional()
});

export async function POST(request: Request) {
  try {
    const { initData, demo } = authSchema.parse(await request.json());
    const allowDemo = process.env.NODE_ENV !== "production" && !process.env.TELEGRAM_BOT_TOKEN;
    if (demo && allowDemo) {
      return Response.json({ user: currentUser, startParam: null, demo: true });
    }

    if (!initData) {
      return Response.json({ error: "Telegram initData is required." }, { status: 400 });
    }

    if (!allowDemo && !validateTelegramInitData(initData)) {
      return Response.json({ error: "Invalid Telegram initData." }, { status: 401 });
    }

    const telegramUser = parseTelegramInitData(initData);
    const user = await upsertDemoUser(telegramUser);
    return Response.json({ user, startParam: telegramUser.startParam });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
  }
}
