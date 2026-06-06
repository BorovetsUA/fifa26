import { getProfile, updateProfile } from "@/lib/store";
import { z } from "zod";

const profileSchema = z.object({
  email: z.string().email().optional(),
  is18Confirmed: z.boolean().optional(),
  rulesAccepted: z.boolean().optional(),
  appLanguage: z.enum(["RU", "EN", "ES", "AR"]).optional()
});

export async function GET() {
  return Response.json(await getProfile());
}

export async function PATCH(request: Request) {
  try {
    const input = profileSchema.parse(await request.json());
    return Response.json(await updateProfile(input));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
  }
}
