import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client with the secret (service_role) key. Never import this from a
 * Client Component: the portal tables grant nothing to anon/authenticated, so every read and
 * write goes through the Next.js server.
 */

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. See .env.example.`);
  return value;
}

let admin: SupabaseClient | undefined;

export function db(): SupabaseClient {
  admin ??= createClient(env("SUPABASE_URL"), env("SUPABASE_SECRET_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return admin;
}

/**
 * A throwaway client for one password sign-in, so no session is kept on the shared client.
 * Sign-in needs no privileges, so it uses the publishable key when one is set.
 */
export function authClient(): SupabaseClient {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env("SUPABASE_SECRET_KEY");
  return createClient(env("SUPABASE_URL"), key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

/** Throws the PostgREST error, so a failed write never looks like success. */
export function must<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}
