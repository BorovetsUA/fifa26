import { saveDraftPrediction } from "@/lib/store";
import { z } from "zod";

const draftSchema = z.object({
  matchId: z.number().int().positive(),
  homeScore: z.number().int().min(0).max(30),
  awayScore: z.number().int().min(0).max(30)
});

export async function POST(request: Request) {
  try {
    const input = draftSchema.parse(await request.json());
    return Response.json({ prediction: await saveDraftPrediction(input) });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
  }
}
