import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url().optional(),
  TELEGRAM_BOT_TOKEN: z.string().min(10).optional(),
  TELEGRAM_BOT_USERNAME: z.string().min(1).default("WCPredictor_bot"),
  ADMIN_SESSION_SECRET: z.string().min(32).optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional()
});

let cachedEnv: z.infer<typeof envSchema> | null = null;

export function getEnv() {
  if (!cachedEnv) cachedEnv = envSchema.parse(process.env);
  return cachedEnv;
}

export function getRequiredEnv<K extends keyof z.infer<typeof envSchema>>(key: K) {
  const value = getEnv()[key];
  if (!value) throw new Error(`${String(key)} is required.`);
  return value;
}
