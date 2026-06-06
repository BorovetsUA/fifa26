import { getLeaderboards } from "@/lib/store";

export async function GET() {
  return Response.json(await getLeaderboards());
}
