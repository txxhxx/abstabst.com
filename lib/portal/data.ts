import type { Locale } from "@/lib/i18n";
import {
  DUMMY_HASH,
  generateCodename,
  generatePassword,
  hashPassword,
  verifyPassword,
} from "./credentials";
import {
  DEFAULT_MAINTENANCE,
  DEFAULT_PAYMENTS,
  STAGE_IDS,
  STAGE_TEMPLATES,
  overallProgress,
  type ActivityKind,
  type FileKind,
  type PaymentStatus,
  type StageId,
  type StageStatus,
} from "./stages";
import { db, must } from "./supabase";

/** Every portal read and write. Server only: callers check the session first. */

/* ─── Rows ─────────────────────────────────────────────────── */

type ProjectRow = {
  id: string;
  codename: string;
  password_hash: string;
  name: string;
  client_name: string;
  pm_name: string;
  locale: Locale;
  started_on: string;
  launch_on: string | null;
  warranty_months: number;
  maintenance_plan: string;
  maintenance_scope: string[];
  created_at: string;
  updated_at: string;
};
type StageRow = {
  id: number;
  project_id: string;
  stage: StageId;
  position: number;
  status: StageStatus;
  progress: number;
  start_on: string | null;
  end_on: string | null;
  owner: string;
  summary: string;
  portal_checklist_items: { id: number; label: string; done: boolean; created_at: string }[];
  portal_tracks: { id: number; label: string; progress: number; created_at: string }[];
  portal_files: { id: number; name: string; kind: FileKind; url: string | null; added_on: string }[];
};
type FullProjectRow = ProjectRow & {
  portal_stages: StageRow[];
  portal_activity: { id: number; stage: StageId; kind: ActivityKind; body: string; created_at: string }[];
  portal_requests: { id: number; stage: StageId; body: string; due_on: string | null; done_at: string | null; created_at: string }[];
  portal_meetings: { id: number; starts_at: string; title: string; location: string }[];
  portal_payments: { id: number; position: number; label: string; share: number; status: PaymentStatus; due_on: string | null }[];
  portal_progress_snapshots: { taken_on: string; value: number }[];
};

const FULL_SELECT = `*,
  portal_stages(*, portal_checklist_items(*), portal_tracks(*), portal_files(*)),
  portal_activity(*), portal_requests(*), portal_meetings(*), portal_payments(*),
  portal_progress_snapshots(taken_on, value)`;

const byId = <T extends { id: number }>(a: T, b: T) => a.id - b.id;

/** Today in Seoul, as YYYY-MM-DD. */
export const todayKST = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });

async function loadFull(id: string): Promise<FullProjectRow | null> {
  const row = must(await db().from("portal_projects").select(FULL_SELECT).eq("id", id).maybeSingle()) as FullProjectRow | null;
  if (!row) return null;
  row.portal_stages.sort((a, b) => a.position - b.position);
  for (const s of row.portal_stages) {
    s.portal_checklist_items.sort(byId);
    s.portal_tracks.sort(byId);
    s.portal_files.sort(byId);
  }
  row.portal_activity.sort((a, b) => b.created_at.localeCompare(a.created_at));
  row.portal_requests.sort(byId);
  row.portal_meetings.sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  row.portal_payments.sort((a, b) => a.position - b.position || a.id - b.id);
  row.portal_progress_snapshots.sort((a, b) => a.taken_on.localeCompare(b.taken_on));
  return row;
}

/** Monday of the date's week, as YYYY-MM-DD. */
function weekStart(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

/** Last value per week, the latest 12 weeks, always at least two points. */
function weeklyTrend(row: FullProjectRow, overall: number) {
  const byWeek = new Map<string, number>();
  byWeek.set(weekStart(row.started_on), 0);
  for (const s of row.portal_progress_snapshots) byWeek.set(weekStart(s.taken_on), s.value);
  byWeek.set(weekStart(todayKST()), overall);
  const points = [...byWeek.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([week, value]) => ({ week, value }));
  if (points.length < 2) {
    // A first-week project has one point; start the line at 0% the week before.
    const prev = new Date(`${points[0].week}T00:00:00Z`);
    prev.setUTCDate(prev.getUTCDate() - 7);
    points.unshift({ week: prev.toISOString().slice(0, 10), value: 0 });
  }
  return points.slice(-12);
}

/* ─── Client ───────────────────────────────────────────────── */

const MAX_FAILURES = 8;
const FAILURE_WINDOW_MIN = 15;

/** Codename + password sign-in, rate limited per codename. */
export async function clientLogin(
  codenameInput: string,
  password: string,
): Promise<{ ok: true; projectId: string } | { ok: false; reason: "invalid" | "limited" }> {
  const codename = codenameInput.trim().toUpperCase();
  const since = new Date(Date.now() - FAILURE_WINDOW_MIN * 60_000).toISOString();
  const { count } = await db()
    .from("portal_login_failures")
    .select("id", { count: "exact", head: true })
    .eq("codename", codename)
    .gte("created_at", since);
  if ((count ?? 0) >= MAX_FAILURES) return { ok: false, reason: "limited" };

  const project = must(
    await db().from("portal_projects").select("id, password_hash").eq("codename", codename).maybeSingle(),
  ) as { id: string; password_hash: string } | null;
  // Hash even for unknown codenames, so both failures take the same time.
  const ok = await verifyPassword(password, project?.password_hash ?? DUMMY_HASH);

  if (!project || !ok) {
    await db().from("portal_login_failures").insert({ codename });
    await db()
      .from("portal_login_failures")
      .delete()
      .lt("created_at", new Date(Date.now() - 86_400_000).toISOString());
    return { ok: false, reason: "invalid" };
  }
  await db().from("portal_login_failures").delete().eq("codename", codename);
  return { ok: true, projectId: project.id };
}

export type ProjectView = NonNullable<Awaited<ReturnType<typeof getProjectView>>>;

/** What the client sees. No credential, no internal ids. */
export async function getProjectView(projectId: string) {
  const row = await loadFull(projectId);
  if (!row) return null;
  const stages = row.portal_stages;
  const overall = overallProgress(stages);
  const active = stages.find((s) => s.status === "active") ?? null;
  const now = new Date().toISOString();
  const meeting = row.portal_meetings.find((m) => m.starts_at >= now) ?? null;

  return {
    codename: row.codename,
    name: row.name,
    client: row.client_name,
    started: row.started_on,
    launch: row.launch_on,
    overall,
    activeStage: active?.stage ?? null,
    pm: { name: row.pm_name },
    stages: stages.map((s) => ({
      id: s.stage,
      status: s.status,
      start: s.start_on,
      end: s.end_on,
      progress: s.progress,
      owner: s.owner,
      summary: s.summary,
      checklist: s.portal_checklist_items.map((c) => ({ label: c.label, done: c.done })),
      files: s.portal_files.map((f) => ({ name: f.name, kind: f.kind, url: f.url, date: f.added_on })),
      tracks: s.portal_tracks.length
        ? s.portal_tracks.map((t) => ({ label: t.label, progress: t.progress }))
        : undefined,
    })),
    activity: row.portal_activity.slice(0, 20).map((a) => ({
      id: a.id,
      at: a.created_at,
      stage: a.stage,
      kind: a.kind,
      text: a.body,
    })),
    requests: row.portal_requests
      .filter((r) => !r.done_at)
      .map((r) => ({ id: r.id, text: r.body, due: r.due_on, stage: r.stage })),
    meeting: meeting ? { at: meeting.starts_at, title: meeting.title, where: meeting.location } : null,
    payments: row.portal_payments.map((p) => ({
      label: p.label,
      share: p.share,
      status: p.status,
      date: p.due_on,
    })),
    trend: weeklyTrend(row, overall),
    maintenance: {
      warrantyMonths: row.warranty_months,
      plan: row.maintenance_plan,
      scope: row.maintenance_scope,
    },
  };
}

/* ─── Admin: reads ─────────────────────────────────────────── */

export async function listProjects() {
  const rows = must(
    await db()
      .from("portal_projects")
      .select("id, codename, name, client_name, pm_name, launch_on, updated_at, portal_stages(stage, status, progress)")
      .order("updated_at", { ascending: false }),
  ) as (Pick<ProjectRow, "id" | "codename" | "name" | "client_name" | "pm_name" | "launch_on" | "updated_at"> & {
    portal_stages: { stage: StageId; status: StageStatus; progress: number }[];
  })[];
  return rows.map((r) => ({
    id: r.id,
    codename: r.codename,
    name: r.name,
    client: r.client_name,
    pm: r.pm_name,
    launch: r.launch_on,
    updated: r.updated_at,
    overall: overallProgress(r.portal_stages),
    activeStage: r.portal_stages.find((s) => s.status === "active")?.stage ?? null,
    finished: r.portal_stages.every((s) => s.status === "done"),
  }));
}

export type AdminProject = NonNullable<Awaited<ReturnType<typeof getAdminProject>>>;

export async function getAdminProject(id: string) {
  const row = await loadFull(id);
  if (!row) return null;
  const { password_hash: _hidden, ...rest } = row;
  void _hidden;
  return { ...rest, overall: overallProgress(row.portal_stages) };
}

/* ─── Admin: writes ────────────────────────────────────────── */

/** Records today's overall progress for the trend chart and bumps updated_at. */
async function touch(projectId: string) {
  const stages = must(
    await db().from("portal_stages").select("stage, progress").eq("project_id", projectId),
  ) as { stage: StageId; progress: number }[];
  must(
    await db()
      .from("portal_progress_snapshots")
      .upsert({ project_id: projectId, taken_on: todayKST(), value: overallProgress(stages) }),
  );
  must(await db().from("portal_projects").update({ updated_at: new Date().toISOString() }).eq("id", projectId));
}

export type NewProject = {
  name: string;
  clientName: string;
  pmName: string;
  locale: Locale;
  startedOn: string;
  launchOn: string | null;
};

/** Creates the project with all nine stages, returning the credentials to send the client. */
export async function createProject(input: NewProject) {
  const password = generatePassword();
  const passwordHash = await hashPassword(password);
  const maintenance = DEFAULT_MAINTENANCE[input.locale];

  let project: { id: string; codename: string } | null = null;
  for (let attempt = 0; attempt < 6 && !project; attempt++) {
    const res = await db()
      .from("portal_projects")
      .insert({
        codename: generateCodename(),
        password_hash: passwordHash,
        name: input.name,
        client_name: input.clientName,
        pm_name: input.pmName,
        locale: input.locale,
        started_on: input.startedOn,
        launch_on: input.launchOn,
        maintenance_plan: maintenance.plan,
        maintenance_scope: maintenance.scope,
      })
      .select("id, codename")
      .single();
    if (res.error?.code === "23505") continue; // codename taken: draw another
    project = must(res);
  }
  if (!project) throw new Error("Could not find a free codename");

  try {
    const templates = STAGE_TEMPLATES[input.locale];
    const stages = must(
      await db()
        .from("portal_stages")
        .insert(
          STAGE_IDS.map((stage, position) => ({
            project_id: project.id,
            stage,
            position,
            status: position === 0 ? "active" : "upcoming",
            start_on: position === 0 ? input.startedOn : null,
            owner: input.pmName,
            summary: templates[stage].summary,
          })),
        )
        .select("id, stage"),
    ) as { id: number; stage: StageId }[];

    must(
      await db()
        .from("portal_checklist_items")
        .insert(stages.flatMap((s) => templates[s.stage].checklist.map((label) => ({ stage_id: s.id, label })))),
    );
    must(
      await db()
        .from("portal_payments")
        .insert(
          DEFAULT_PAYMENTS[input.locale].map((p, position) => ({
            project_id: project.id,
            position,
            label: p.label,
            share: p.share,
          })),
        ),
    );
    await touch(project.id);
  } catch (e) {
    // No half-made projects: the cascade removes whatever was inserted.
    await db().from("portal_projects").delete().eq("id", project.id);
    throw e;
  }
  return { id: project.id, codename: project.codename, password };
}

export async function resetPassword(projectId: string) {
  const password = generatePassword();
  must(
    await db()
      .from("portal_projects")
      .update({ password_hash: await hashPassword(password) })
      .eq("id", projectId),
  );
  return password;
}

export async function updateProject(
  projectId: string,
  fields: Partial<{
    name: string;
    client_name: string;
    pm_name: string;
    started_on: string;
    launch_on: string | null;
    warranty_months: number;
    maintenance_plan: string;
    maintenance_scope: string[];
  }>,
) {
  must(await db().from("portal_projects").update(fields).eq("id", projectId));
}

export async function deleteProject(projectId: string) {
  must(await db().from("portal_projects").delete().eq("id", projectId));
}

/** Stage ids are only trusted together with the project they belong to. */
async function stageOf(projectId: string, stageId: number) {
  const row = must(
    await db().from("portal_stages").select("id, stage").eq("id", stageId).eq("project_id", projectId).maybeSingle(),
  ) as { id: number; stage: StageId } | null;
  if (!row) throw new Error("Stage not found in this project");
  return row;
}

export async function updateStage(
  projectId: string,
  stageId: number,
  fields: Partial<{
    status: StageStatus;
    progress: number;
    start_on: string | null;
    end_on: string | null;
    owner: string;
    summary: string;
  }>,
) {
  await stageOf(projectId, stageId);
  const next = { ...fields };
  if (next.status === "done") next.progress = 100;
  must(await db().from("portal_stages").update(next).eq("id", stageId));
  await touch(projectId);
}

/**
 * Closes the active stage and opens the next one, posting an update to the client feed.
 * With no active stage, opens the first stage that isn't done.
 */
export async function advanceStage(projectId: string, messages: { done: string; start: string }) {
  const stages = must(
    await db()
      .from("portal_stages")
      .select("id, stage, position, status, start_on")
      .eq("project_id", projectId)
      .order("position"),
  ) as { id: number; stage: StageId; position: number; status: StageStatus; start_on: string | null }[];
  const today = todayKST();
  const active = stages.find((s) => s.status === "active");
  const next = active
    ? stages.find((s) => s.position > active.position && s.status !== "done")
    : stages.find((s) => s.status !== "done");

  if (active) {
    must(await db().from("portal_stages").update({ status: "done", progress: 100, end_on: today }).eq("id", active.id));
    must(
      await db()
        .from("portal_activity")
        .insert({ project_id: projectId, stage: active.stage, kind: "approval", body: messages.done }),
    );
  }
  if (next) {
    must(
      await db()
        .from("portal_stages")
        .update({ status: "active", start_on: next.start_on ?? today })
        .eq("id", next.id),
    );
    must(
      await db()
        .from("portal_activity")
        .insert({ project_id: projectId, stage: next.stage, kind: "update", body: messages.start }),
    );
  }
  await touch(projectId);
  return { closed: active?.stage ?? null, opened: next?.stage ?? null };
}

export async function addChecklistItem(projectId: string, stageId: number, label: string) {
  await stageOf(projectId, stageId);
  must(await db().from("portal_checklist_items").insert({ stage_id: stageId, label }));
  await touch(projectId);
}

/** Child rows are matched through their stage, so an id from another project does nothing. */
async function stageChild(table: "portal_checklist_items" | "portal_tracks" | "portal_files", projectId: string, id: number) {
  const row = must(
    await db().from(table).select("id, portal_stages!inner(project_id)").eq("id", id).eq("portal_stages.project_id", projectId).maybeSingle(),
  );
  if (!row) throw new Error("Item not found in this project");
}

export async function setChecklistItem(projectId: string, id: number, done: boolean) {
  await stageChild("portal_checklist_items", projectId, id);
  must(await db().from("portal_checklist_items").update({ done }).eq("id", id));
  await touch(projectId);
}

export async function deleteChecklistItem(projectId: string, id: number) {
  await stageChild("portal_checklist_items", projectId, id);
  must(await db().from("portal_checklist_items").delete().eq("id", id));
  await touch(projectId);
}

export async function addTrack(projectId: string, stageId: number, label: string, progress: number) {
  await stageOf(projectId, stageId);
  must(await db().from("portal_tracks").insert({ stage_id: stageId, label, progress }));
  await touch(projectId);
}

export async function setTrack(projectId: string, id: number, progress: number) {
  await stageChild("portal_tracks", projectId, id);
  must(await db().from("portal_tracks").update({ progress }).eq("id", id));
  await touch(projectId);
}

export async function deleteTrack(projectId: string, id: number) {
  await stageChild("portal_tracks", projectId, id);
  must(await db().from("portal_tracks").delete().eq("id", id));
  await touch(projectId);
}

export async function addFile(
  projectId: string,
  stageId: number,
  file: { name: string; kind: FileKind; url: string | null },
  announce: string | null,
) {
  const stage = await stageOf(projectId, stageId);
  must(await db().from("portal_files").insert({ stage_id: stageId, ...file }));
  if (announce) {
    must(
      await db().from("portal_activity").insert({ project_id: projectId, stage: stage.stage, kind: "file", body: announce }),
    );
  }
  await touch(projectId);
}

export async function deleteFile(projectId: string, id: number) {
  await stageChild("portal_files", projectId, id);
  must(await db().from("portal_files").delete().eq("id", id));
  await touch(projectId);
}

export async function addActivity(projectId: string, stage: StageId, kind: ActivityKind, body: string) {
  must(await db().from("portal_activity").insert({ project_id: projectId, stage, kind, body }));
  await touch(projectId);
}

export async function deleteActivity(projectId: string, id: number) {
  must(await db().from("portal_activity").delete().eq("id", id).eq("project_id", projectId));
  await touch(projectId);
}

export async function addRequest(projectId: string, stage: StageId, body: string, dueOn: string | null) {
  must(await db().from("portal_requests").insert({ project_id: projectId, stage, body, due_on: dueOn }));
  await touch(projectId);
}

export async function setRequestDone(projectId: string, id: number, done: boolean) {
  must(
    await db()
      .from("portal_requests")
      .update({ done_at: done ? new Date().toISOString() : null })
      .eq("id", id)
      .eq("project_id", projectId),
  );
  await touch(projectId);
}

export async function deleteRequest(projectId: string, id: number) {
  must(await db().from("portal_requests").delete().eq("id", id).eq("project_id", projectId));
  await touch(projectId);
}

export async function addMeeting(projectId: string, startsAt: string, title: string, location: string) {
  must(await db().from("portal_meetings").insert({ project_id: projectId, starts_at: startsAt, title, location }));
  await touch(projectId);
}

export async function deleteMeeting(projectId: string, id: number) {
  must(await db().from("portal_meetings").delete().eq("id", id).eq("project_id", projectId));
  await touch(projectId);
}

export async function updatePayment(
  projectId: string,
  id: number,
  fields: Partial<{ status: PaymentStatus; due_on: string | null; label: string; share: number }>,
) {
  must(await db().from("portal_payments").update(fields).eq("id", id).eq("project_id", projectId));
  await touch(projectId);
}
