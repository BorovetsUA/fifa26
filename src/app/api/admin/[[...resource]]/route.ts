import { getAdminResource } from "@/lib/store";

export async function GET(_: Request, context: { params: Promise<{ resource?: string[] }> }) {
  const params = await context.params;
  return Response.json(await getAdminResource(params.resource));
}

export async function POST(request: Request, context: { params: Promise<{ resource?: string[] }> }) {
  const params = await context.params;
  const payload = await request.json().catch(() => ({}));
  return Response.json({
    ok: true,
    audit: {
      action: "admin_mutation",
      resource: params.resource?.join("/") || "dashboard",
      payload,
      logged: true
    }
  });
}
