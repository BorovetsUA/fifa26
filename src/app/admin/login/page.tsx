import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminCookieName, readAdminSession } from "@/lib/admin-auth";
import { AdminLoginForm } from "./login-form";

export default async function AdminLoginPage() {
  const token = (await cookies()).get(adminCookieName)?.value;
  const admin = await readAdminSession(token);
  if (admin) redirect("/admin");

  return (
    <main className="admin-login-shell">
      <AdminLoginForm />
    </main>
  );
}
