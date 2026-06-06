import { confirmDraftPrediction } from "@/lib/store";
import { z } from "zod";

const confirmSchema = z.object({
  matchId: z.number().int().positive()
});

export async function POST(request: Request) {
  try {
    const input = confirmSchema.parse(await request.json());
    return Response.json({ prediction: await confirmDraftPrediction(input) });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
  }
}
