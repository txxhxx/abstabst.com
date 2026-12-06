import { redirect } from "next/navigation";
import { localePath, type Locale } from "@/lib/i18n";
import { createSession, deleteSession, getSession } from "./session";
import { authClient, db } from "./supabase";

/**
 * Staff sign in with a Supabase Auth email + password. Only users whose app_metadata carries
 * role "admin" get in. app_metadata is server-written only, unlike user_metadata, which a
 * user can edit, so it is safe to authorize on.
 */

export type Admin = { id: string; email: string };

const isAdmin = (user: { app_metadata?: Record<string, unknown> } | null | undefined) =>
  user?.app_metadata?.role === "admin";

export async function adminSignIn(email: string, password: string): Promise<"ok" | "invalid" | "forbidden"> {
  const client = authClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) return "invalid";
  // Our own cookie carries the session from here; drop the Supabase one we just made.
  await client.auth.signOut();
  if (!isAdmin(data.user)) return "forbidden";
  await createSession("admin", data.user.id);
  return "ok";
}

export async function adminSignOut() {
  await deleteSession("admin");
}

/** The signed-in admin, re-checked against Supabase Auth so a removed role takes effect at once. */
export async function currentAdmin(): Promise<Admin | null> {
  const id = await getSession("admin");
  if (!id) return null;
  const { data, error } = await db().auth.admin.getUserById(id);
  if (error || !isAdmin(data.user)) return null;
  return { id: data.user.id, email: data.user.email ?? "" };
}

/** For admin pages: the admin, or a redirect to the admin sign-in. */
export async function requireAdmin(locale: Locale): Promise<Admin> {
  const admin = await currentAdmin();
  if (!admin) redirect(localePath(locale, "/portal/admin/login"));
  return admin;
}
