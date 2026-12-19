"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import {
  adminSignIn,
  adminSignOut,
  currentAdmin,
} from "@/lib/portal/admin-auth";
import * as data from "@/lib/portal/data";
import { captureServerEvent } from "@/lib/posthog-server";
import { createSession } from "@/lib/portal/session";
import {
  ACTIVITY_KINDS,
  FILE_KINDS,
  PAYMENT_STATUSES,
  STAGE_STATUSES,
  isStageId,
  type StageId,
} from "@/lib/portal/stages";
import { ADMIN_COPY } from "./copy";

/* ─── Form parsing ─────────────────────────────────────────── */

const str = (f: FormData, k: string, max = 1000) =>
  String(f.get(k) ?? "")
    .trim()
    .slice(0, max);
const required = (f: FormData, k: string, max?: number) => {
  const v = str(f, k, max);
  if (!v) throw new Error(`Missing ${k}`);
  return v;
};
const int = (f: FormData, k: string, min: number, max: number) => {
  const n = Math.round(Number(f.get(k)));
  if (!Number.isFinite(n)) throw new Error(`Invalid ${k}`);
  return Math.min(max, Math.max(min, n));
};
const id = (f: FormData, k = "id") => int(f, k, 1, Number.MAX_SAFE_INTEGER);
const date = (f: FormData, k: string) => {
  const v = str(f, k, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
};
const oneOf = <T extends string>(
  f: FormData,
  k: string,
  options: readonly T[],
): T => {
  const v = str(f, k) as T;
  if (!options.includes(v)) throw new Error(`Invalid ${k}`);
  return v;
};
const stage = (f: FormData, k = "stage"): StageId => {
  const v = str(f, k);
  if (!isStageId(v)) throw new Error("Invalid stage");
  return v;
};
const url = (f: FormData, k: string) => {
  const v = str(f, k, 2000);
  return /^https?:\/\/\S+$/.test(v) ? v : null;
};
const localeOf = (f: FormData): Locale => {
  const v = str(f, "lang");
  return isLocale(v) ? v : "kr";
};
const projectId = (f: FormData) => {
  const v = str(f, "projectId", 36);
  if (!/^[0-9a-f-]{36}$/.test(v)) throw new Error("Invalid project");
  return v;
};

async function guard() {
  const admin = await currentAdmin();
  if (!admin) throw new Error("Not signed in as admin");
  return admin;
}

/** Every editor action: check the admin, run, then re-render the page. */
async function edit<T>(f: FormData, fn: (pid: string) => Promise<T> | T) {
  const admin = await guard();
  const pid = projectId(f);
  const result = await fn(pid);
  refresh();
  return { admin, pid, result };
}

/* ─── Sign in / out ────────────────────────────────────────── */

export type AdminLoginState = {
  error?: "missing" | "invalid" | "forbidden" | "server";
  email?: string;
};

export async function adminLogin(
  _prev: AdminLoginState,
  f: FormData,
): Promise<AdminLoginState> {
  const email = str(f, "email", 200);
  const password = String(f.get("password") ?? "");
  if (!email || !password) return { error: "missing", email };
  let result: Awaited<ReturnType<typeof adminSignIn>>;
  try {
    result = await adminSignIn(email, password);
  } catch (e) {
    console.error("[portal] admin sign-in failed", e);
    return { error: "server", email };
  }
  if (result !== "ok") return { error: result, email };
  redirect(localePath(localeOf(f), "/portal/admin"));
}

export async function adminLogout(f: FormData) {
  await adminSignOut();
  redirect(localePath(localeOf(f), "/portal/admin/login"));
}

/* ─── Projects ─────────────────────────────────────────────── */

export type CredentialsState = {
  error?: string;
  credentials?: { projectId: string; codename: string; password: string };
};

export async function createProjectAction(
  _prev: CredentialsState,
  f: FormData,
): Promise<CredentialsState> {
  const admin = await guard();
  try {
    const startedOn = date(f, "startedOn") ?? data.todayKST();
    const result = await data.createProject({
      name: required(f, "name", 200),
      clientName: str(f, "clientName", 200),
      pmName: str(f, "pmName", 100),
      locale: oneOf(f, "projectLocale", ["kr", "en"] as const),
      startedOn,
      launchOn: date(f, "launchOn"),
    });
    refresh();
    await captureServerEvent({
      event: "portal_project_created",
      distinctId: admin.id,
      properties: {
        project_id: result.id,
        project_locale: str(f, "projectLocale", 5),
        has_launch_date: Boolean(date(f, "launchOn")),
      },
    });
    return {
      credentials: {
        projectId: result.id,
        codename: result.codename,
        password: result.password,
      },
    };
  } catch (e) {
    console.error("[portal] create project failed", e);
    return { error: e instanceof Error ? e.message : "Failed" };
  }
}

export async function resetPasswordAction(
  _prev: CredentialsState,
  f: FormData,
): Promise<CredentialsState> {
  const admin = await guard();
  try {
    const pid = projectId(f);
    const password = await data.resetPassword(pid);
    await captureServerEvent({
      event: "portal_client_password_reset",
      distinctId: admin.id,
      properties: { project_id: pid },
    });
    return {
      credentials: {
        projectId: pid,
        codename: required(f, "codename", 32),
        password,
      },
    };
  } catch (e) {
    console.error("[portal] reset password failed", e);
    return { error: e instanceof Error ? e.message : "Failed" };
  }
}

export async function updateProjectAction(f: FormData) {
  await edit(f, (pid) =>
    data.updateProject(pid, {
      name: required(f, "name", 200),
      client_name: str(f, "clientName", 200),
      pm_name: str(f, "pmName", 100),
      started_on: date(f, "startedOn") ?? data.todayKST(),
      launch_on: date(f, "launchOn"),
      warranty_months: int(f, "warrantyMonths", 0, 36),
      maintenance_plan: str(f, "maintenancePlan", 300),
      maintenance_scope: str(f, "maintenanceScope", 2000)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 10),
    }),
  );
}

export async function deleteProjectAction(f: FormData) {
  const admin = await guard();
  const pid = projectId(f);
  // The admin types the codename to confirm; a mismatch does nothing.
  if (str(f, "confirm", 32).toUpperCase() !== required(f, "codename", 32))
    return;
  await data.deleteProject(pid);
  await captureServerEvent({
    event: "portal_project_deleted",
    distinctId: admin.id,
    properties: { project_id: pid },
  });
  redirect(localePath(localeOf(f), "/portal/admin"));
}

/** Signs this browser in as the client, to check what they see. */
export async function viewAsClientAction(f: FormData) {
  const admin = await guard();
  const pid = projectId(f);
  await createSession("client", pid);
  await captureServerEvent({
    event: "portal_view_as_client_started",
    distinctId: admin.id,
    properties: { project_id: pid },
  });
  redirect(localePath(localeOf(f), "/portal/project"));
}

/* ─── Stages ───────────────────────────────────────────────── */

export async function advanceStageAction(f: FormData) {
  const { admin, pid, result } = await edit(f, async (pid) => {
    const c = ADMIN_COPY[oneOf(f, "projectLocale", ["kr", "en"] as const)];
    const stages = await data.getAdminProject(pid);
    if (!stages) throw new Error("Project not found");
    const active = stages.portal_stages.find((s) => s.status === "active");
    const next = stages.portal_stages.find(
      (s) => s.status !== "done" && (!active || s.position > active.position),
    );
    await data.advanceStage(pid, {
      done: active ? c.feedStageDone(c.stages[active.stage]) : "",
      start: next ? c.feedStageStart(c.stages[next.stage]) : "",
    });
    return { from_stage: active?.stage ?? null, to_stage: next?.stage ?? null };
  });
  await captureServerEvent({
    event: "portal_stage_advanced",
    distinctId: admin.id,
    properties: { project_id: pid, ...result },
  });
}

export async function updateStageAction(f: FormData) {
  await edit(f, (pid) =>
    data.updateStage(pid, id(f, "stageId"), {
      status: oneOf(f, "status", STAGE_STATUSES),
      progress: int(f, "progress", 0, 100),
      start_on: date(f, "startOn"),
      end_on: date(f, "endOn"),
      owner: str(f, "owner", 100),
      summary: str(f, "summary", 1000),
    }),
  );
}

export async function addChecklistAction(f: FormData) {
  await edit(f, (pid) =>
    data.addChecklistItem(pid, id(f, "stageId"), required(f, "label", 200)),
  );
}
export async function toggleChecklistAction(f: FormData) {
  await edit(f, (pid) =>
    data.setChecklistItem(pid, id(f), str(f, "done") === "true"),
  );
}
export async function deleteChecklistAction(f: FormData) {
  await edit(f, (pid) => data.deleteChecklistItem(pid, id(f)));
}

export async function addTrackAction(f: FormData) {
  await edit(f, (pid) =>
    data.addTrack(
      pid,
      id(f, "stageId"),
      required(f, "label", 100),
      int(f, "progress", 0, 100),
    ),
  );
}
export async function updateTrackAction(f: FormData) {
  await edit(f, (pid) => data.setTrack(pid, id(f), int(f, "progress", 0, 100)));
}
export async function deleteTrackAction(f: FormData) {
  await edit(f, (pid) => data.deleteTrack(pid, id(f)));
}

export async function addFileAction(f: FormData) {
  const { admin, pid, result } = await edit(f, (pid) => {
    const name = required(f, "name", 200);
    const c = ADMIN_COPY[oneOf(f, "projectLocale", ["kr", "en"] as const)];
    const kind = oneOf(f, "kind", FILE_KINDS);
    const announce = str(f, "announce") === "on";
    return data
      .addFile(
        pid,
        id(f, "stageId"),
        { name, kind, url: url(f, "url") },
        announce ? c.feedFileAdded(name) : null,
      )
      .then(() => ({ file_kind: kind, announced: announce }));
  });
  await captureServerEvent({
    event: "portal_file_added",
    distinctId: admin.id,
    properties: { project_id: pid, ...result },
  });
}
export async function deleteFileAction(f: FormData) {
  await edit(f, (pid) => data.deleteFile(pid, id(f)));
}

/* ─── Feed, requests, meetings, payments ───────────────────── */

export async function addActivityAction(f: FormData) {
  await edit(f, (pid) =>
    data.addActivity(
      pid,
      stage(f),
      oneOf(f, "kind", ACTIVITY_KINDS),
      required(f, "body", 1000),
    ),
  );
}
export async function deleteActivityAction(f: FormData) {
  await edit(f, (pid) => data.deleteActivity(pid, id(f)));
}

export async function addRequestAction(f: FormData) {
  await edit(f, (pid) =>
    data.addRequest(pid, stage(f), required(f, "body", 300), date(f, "dueOn")),
  );
}
export async function toggleRequestAction(f: FormData) {
  await edit(f, (pid) =>
    data.setRequestDone(pid, id(f), str(f, "done") === "true"),
  );
}
export async function deleteRequestAction(f: FormData) {
  await edit(f, (pid) => data.deleteRequest(pid, id(f)));
}

export async function addMeetingAction(f: FormData) {
  await edit(f, (pid) => {
    const local = required(f, "startsAt", 16);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local))
      throw new Error("Invalid time");
    // datetime-local has no zone: the studio works in Seoul time.
    return data.addMeeting(
      pid,
      `${local}:00+09:00`,
      required(f, "title", 200),
      str(f, "location", 200),
    );
  });
}
export async function deleteMeetingAction(f: FormData) {
  await edit(f, (pid) => data.deleteMeeting(pid, id(f)));
}

export async function updatePaymentAction(f: FormData) {
  const { admin, pid } = await edit(f, (pid) =>
    data.updatePayment(pid, id(f), {
      label: required(f, "label", 100),
      share: int(f, "share", 0, 100),
      status: oneOf(f, "status", PAYMENT_STATUSES),
      due_on: date(f, "dueOn"),
    }),
  );
  await captureServerEvent({
    event: "portal_payment_updated",
    distinctId: admin.id,
    properties: {
      project_id: pid,
      status: str(f, "status"),
      share: int(f, "share", 0, 100),
    },
  });
}
