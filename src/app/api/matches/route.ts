import { getMatches } from "@/lib/store";

export async function GET() {
  return Response.json({ matches: await getMatches() });
}
