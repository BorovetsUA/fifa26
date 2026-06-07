import { getAdminResource } from "@/lib/store";
import { requireAdminRequest } from "@/lib/admin-auth";

export async function GET(request: Request, context: { params: Promise<{ resource?: string[] }> }) {
  const admin = await requireAdminRequest(request);
  if (!admin) {
    return Response.json({ error: "Admin session required." }, { status: 401 });
  }

  const params = await context.params;
  return Response.json(await getAdminResource(params.resource));
}

export async function POST(request: Request, context: { params: Promise<{ resource?: string[] }> }) {
  const admin = await requireAdminRequest(request);
  if (!admin) {
    return Response.json({ error: "Admin session required." }, { status: 401 });
  }

  const params = await context.params;
  const payload = await request.json().catch(() => ({}));
  return Response.json({
    ok: true,
    audit: {
      action: "admin_mutation",
      adminUserId: admin.id,
      resource: params.resource?.join("/") || "dashboard",
      payload,
      logged: true
    }
  });
}
