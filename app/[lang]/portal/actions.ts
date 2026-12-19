"use server";

import { redirect } from "next/navigation";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { logEvent } from "@/lib/posthog-logs";
import { captureServerEvent } from "@/lib/posthog-server";
import { clientLogin } from "@/lib/portal/data";
import { createSession, deleteSession } from "@/lib/portal/session";

export type LoginState = {
  error?: "codename" | "password" | "invalid" | "limited" | "server";
  codename?: string;
};

const localeOf = (form: FormData): Locale => {
  const value = String(form.get("lang") ?? "");
  return isLocale(value) ? value : "en";
};

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const codename = String(form.get("codename") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!codename) return { error: "codename" };
  if (!password) return { error: "password", codename };

  let result: Awaited<ReturnType<typeof clientLogin>>;
  try {
    result = await clientLogin(codename, password);
  } catch (e) {
    console.error("[portal] client login failed", e);
    logEvent("error", "Portal client login errored on the server");
    return { error: "server", codename };
  }
  if (!result.ok) {
    logEvent("warn", "Portal client login rejected", { reason: result.reason });
    await captureServerEvent({ event: "portal_client_login_failed", properties: { reason: result.reason } });
    return { error: result.reason, codename };
  }

  await createSession("client", result.projectId);
  logEvent("info", "Portal client logged in", {}, result.projectId);
  await captureServerEvent({ event: "portal_client_logged_in", distinctId: result.projectId });
  redirect(localePath(localeOf(form), "/portal/project"));
}

export async function logout(form: FormData) {
  await deleteSession("client");
  redirect(localePath(localeOf(form), "/portal"));
}
