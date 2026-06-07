import { adminCookie, createAdminSession, verifyAdminPassword } from "@/lib/admin-auth";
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

  const isProduction = process.env.NODE_ENV === "production";
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const adminRole = process.env.ADMIN_ROLE ?? "super_admin";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const devPassword = process.env.ADMIN_PASSWORD ?? "admin12345";

  if (isProduction && (!process.env.ADMIN_SESSION_SECRET || !passwordHash || !process.env.ADMIN_EMAIL)) {
    return Response.json({ error: "Admin auth is not configured." }, { status: 500 });
  }

  if (input.data.email.toLowerCase() !== adminEmail.toLowerCase()) {
    return Response.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const passwordOk = passwordHash
    ? await verifyAdminPassword(input.data.password, passwordHash)
    : !isProduction && input.data.password === devPassword;

  if (!passwordOk) {
    return Response.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const admin = {
    id: 1,
    email: adminEmail,
    role: adminRole
  };

  const token = await createAdminSession(admin);
  return Response.json(
    { admin, audit: { action: "admin_login", logged: true } },
    { headers: { "set-cookie": adminCookie(token) } }
  );
}
