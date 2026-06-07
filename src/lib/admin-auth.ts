import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const cookieName = "wcfp_admin";

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (process.env.NODE_ENV === "production" && !secret) {
    throw new Error("ADMIN_SESSION_SECRET is required in production.");
  }
  const fallbackSecret = "dev-only-admin-session-secret-change-before-production";
  return new TextEncoder().encode(secret ?? fallbackSecret);
}

function cookieOptions() {
  const secure = process.env.NODE_ENV === "production" ? " Secure;" : "";
  return `HttpOnly;${secure} SameSite=Lax; Path=/`;
}

function readCookie(header: string | null, name: string) {
  if (!header) return undefined;
  return header
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export async function requireAdminRequest(request: Request) {
  const token = readCookie(request.headers.get("cookie"), cookieName);
  return readAdminSession(token);
}

export async function hashAdminPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyAdminPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createAdminSession(admin: { id: number; email: string; role: string }) {
  return new SignJWT({ email: admin.email, role: admin.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(admin.id))
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSecret());
}

export async function readAdminSession(token?: string) {
  if (!token) return null;
  try {
    const verified = await jwtVerify(token, getSecret());
    return {
      id: Number(verified.payload.sub),
      email: String(verified.payload.email),
      role: String(verified.payload.role)
    };
  } catch {
    return null;
  }
}

export function adminCookie(token: string) {
  return `${cookieName}=${token}; ${cookieOptions()}; Max-Age=28800`;
}

export function clearAdminCookie() {
  return `${cookieName}=; ${cookieOptions()}; Max-Age=0`;
}

export { cookieName as adminCookieName };
