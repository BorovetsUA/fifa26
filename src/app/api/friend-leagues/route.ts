import { getFriendLeagues } from "@/lib/store";

export async function GET() {
  return Response.json(await getFriendLeagues());
}

export async function POST() {
  return Response.json(await getFriendLeagues(), { status: 201 });
}
