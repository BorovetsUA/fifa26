import { adminCookie, createAdminSession } from "@/lib/admin-auth";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(request: Request) {
  const input = loginSchema.safeParse(await request.json().catch(() => ({})));
  if (!input.success) {
    return Response.json({ error: "Invalid credentials." }, { status: 400 });
  }

  const demoAdmin = {
    id: 1,
    email: "admin@example.com",
    role: "super_admin"
  };

  if (process.env.NODE_ENV === "production" && input.data.email !== demoAdmin.email) {
    return Response.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const token = await createAdminSession(demoAdmin);
  return Response.json(
    { admin: demoAdmin, audit: { action: "admin_login", logged: true } },
    { headers: { "set-cookie": adminCookie(token) } }
  );
}
