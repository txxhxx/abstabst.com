import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Portal sessions: signed, httpOnly cookies holding a subject and an expiry,
 * `subject.expires.signature`, HMAC-SHA256 over PORTAL_SESSION_SECRET.
 *   client  subject = project id
 *   admin   subject = Supabase Auth user id
 */

type Kind = "client" | "admin";
const COOKIE: Record<Kind, string> = { client: "abst_portal", admin: "abst_portal_admin" };
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret(): string {
  const value = process.env.PORTAL_SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") throw new Error("PORTAL_SESSION_SECRET is not set");
  return "dev-only-portal-secret";
}

const sign = (kind: Kind, payload: string) =>
  createHmac("sha256", secret()).update(`${kind}:${payload}`).digest("base64url");

export async function createSession(kind: Kind, subject: string) {
  const expires = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `${subject}.${expires}`;
  (await cookies()).set(COOKIE[kind], `${payload}.${sign(kind, payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function deleteSession(kind: Kind) {
  (await cookies()).delete(COOKIE[kind]);
}

/** The session's subject, or null when there is no valid, unexpired session. */
export async function getSession(kind: Kind): Promise<string | null> {
  const raw = (await cookies()).get(COOKIE[kind])?.value;
  if (!raw) return null;
  const [subject, expires, signature] = raw.split(".");
  if (!subject || !expires || !signature) return null;
  const expected = Buffer.from(sign(kind, `${subject}.${expires}`));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  if (Number(expires) * 1000 < Date.now()) return null;
  return subject;
}
