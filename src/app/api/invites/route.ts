import { getInvites } from "@/lib/store";

export async function GET() {
  return Response.json(await getInvites());
}

export async function POST() {
  return Response.json(await getInvites());
}
