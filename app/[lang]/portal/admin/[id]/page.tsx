import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getI18n } from "@/dictionaries";
import { localePath } from "@/lib/i18n";
import { requireAdmin } from "@/lib/portal/admin-auth";
import { getAdminProject, type AdminProject } from "@/lib/portal/data";
import {
  ACTIVITY_KINDS,
  FILE_KINDS,
  PAYMENT_STATUSES,
  STAGE_IDS,
  STAGE_STATUSES,
  isStageId,
  type StageId,
} from "@/lib/portal/stages";
import {
  addActivityAction,
  addChecklistAction,
  addFileAction,
  addMeetingAction,
  addRequestAction,
  addTrackAction,
  advanceStageAction,
  deleteActivityAction,
  deleteChecklistAction,
  deleteFileAction,
  deleteMeetingAction,
  deleteProjectAction,
  deleteRequestAction,
  deleteTrackAction,
  toggleChecklistAction,
  toggleRequestAction,
  updatePaymentAction,
  updateProjectAction,
  updateStageAction,
  updateTrackAction,
  viewAsClientAction,
} from "../actions";
import { ADMIN_COPY, UI } from "../copy";
import { AdminShell, AdminSkeleton } from "../shell";
import { ProgressField, ResetPasswordForm, Submit, field, labelCls } from "../ui";

export const metadata: Metadata = {
  title: UI.title,
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function AdminProjectPage(props: Props) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminProjectEditor {...props} />
    </Suspense>
  );
}

const STAGE_NAME = ADMIN_COPY.kr.stages;
const fmt = (iso: string | null, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) =>
  iso ? new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", ...opts }).format(new Date(iso)) : "—";

async function AdminProjectEditor({ params, searchParams }: Props) {
  await connection();
  const { locale } = await getI18n();
  const admin = await requireAdmin(locale);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const project = await getAdminProject(id);
  if (!project) notFound();

  const sp = await searchParams;
  const active = project.portal_stages.find((s) => s.status === "active");
  const selectedId: StageId = isStageId(sp.stage) ? sp.stage : (active?.stage ?? "consult");
  const stage = project.portal_stages.find((s) => s.stage === selectedId)!;
  const hidden = (
    <>
      <input type="hidden" name="projectId" value={project.id} />
      <input type="hidden" name="projectLocale" value={project.locale} />
      <input type="hidden" name="lang" value={locale} />
    </>
  );
  const allDone = project.portal_stages.every((s) => s.status === "done");

  return (
    <AdminShell lang={locale} admin={admin}>
      <Link href={localePath(locale, "/portal/admin")} className="pt-underline mb-4 inline-block text-[13px] text-muted">
        {UI.back}
      </Link>

      {/* Header */}
      <section className="pt-card pt-hero mb-4" data-enter>
        <div className="pt-hero-glow" aria-hidden />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pt-chip-dark font-mono">{project.codename}</span>
              {project.client_name && <span className="text-[13px] text-subtle">{project.client_name}</span>}
              <span className="text-[12px] text-subtle">· {project.locale === "kr" ? UI.localeKr : UI.localeEn}</span>
            </div>
            <h1 className="text-[clamp(24px,2.6vw,36px)] leading-tight tracking-[-0.03em] text-paper">{project.name}</h1>
            <div className="flex items-center gap-4 text-[13px] text-subtle">
              <span>
                {UI.current}:{" "}
                <span className="text-paper">{active ? STAGE_NAME[active.stage] : allDone ? UI.finished : "—"}</span>
              </span>
              <span>
                {UI.overall}: <span className="font-mono text-paper">{project.overall}%</span>
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <form action={viewAsClientAction}>
              {hidden}
              <button type="submit" className="pt-adm-btn border border-white/25 text-paper hover:border-white">
                {UI.viewAsClient} ↗
              </button>
            </form>
            {!allDone && (
              <form action={advanceStageAction} title={UI.advanceHint}>
                {hidden}
                <Submit pending={UI.saving} className="bg-accent! hover:bg-white! hover:text-ink!">
                  {UI.advance} →
                </Submit>
              </form>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)_380px] items-start gap-4 max-nav:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-4">
          {/* Stage editor */}
          <section className="pt-card" aria-labelledby="adm-stages">
            <h2 id="adm-stages" className="pt-h2 mb-4">
              {UI.stages}
            </h2>
            <nav className="pt-adm-tabs mb-6" aria-label={UI.stages}>
              {project.portal_stages.map((s, i) => (
                <Link
                  key={s.stage}
                  href={`?stage=${s.stage}`}
                  scroll={false}
                  replace
                  className="pt-adm-tab"
                  data-status={s.status}
                  aria-current={s.stage === selectedId ? "page" : undefined}
                >
                  <span className="font-mono text-[10px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
                  {STAGE_NAME[s.stage]}
                  {s.status === "active" && <span className="font-mono text-[11px]">{s.progress}%</span>}
                </Link>
              ))}
            </nav>

            <StageForm key={`${stage.id}-${stage.status}-${stage.progress}`} stage={stage} hidden={hidden} />

            <div className="mt-8 grid grid-cols-2 gap-8 border-t border-line pt-6 max-tab:grid-cols-1">
              {/* Checklist */}
              <div className="flex flex-col gap-3">
                <h3 className="pt-h3">{UI.checklist}</h3>
                <ul className="flex flex-col">
                  {stage.portal_checklist_items.map((c) => (
                    <li key={c.id} className="flex items-center gap-2 border-b border-line py-1.5">
                      <form action={toggleChecklistAction} className="flex min-w-0 flex-1">
                        {hidden}
                        <input type="hidden" name="id" value={c.id} />
                        <input type="hidden" name="done" value={String(!c.done)} />
                        <button type="submit" className="pt-adm-check" data-done={c.done || undefined} aria-pressed={c.done}>
                          <span className="pt-tick" aria-hidden>
                            {c.done && (
                              <svg viewBox="0 0 16 16" className="size-3">
                                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </span>
                          <span className={c.done ? "text-muted line-through" : ""}>{c.label}</span>
                        </button>
                      </form>
                      <form action={deleteChecklistAction}>
                        {hidden}
                        <input type="hidden" name="id" value={c.id} />
                        <Submit variant="link">{UI.delete}</Submit>
                      </form>
                    </li>
                  ))}
                </ul>
                <form action={addChecklistAction} className="flex gap-2">
                  {hidden}
                  <input type="hidden" name="stageId" value={stage.id} />
                  <input name="label" className={field} placeholder={UI.addItem} required maxLength={200} aria-label={UI.addItem} />
                  <Submit variant="ghost">{UI.add}</Submit>
                </form>
              </div>

              {/* Tracks + files */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="pt-h3">{UI.tracks}</h3>
                  {stage.portal_tracks.map((t) => (
                    <div key={`${t.id}-${t.progress}`} className="flex items-end gap-2">
                      <form action={updateTrackAction} className="flex flex-1 items-end gap-2">
                        {hidden}
                        <input type="hidden" name="id" value={t.id} />
                        <div className="flex-1">
                          <ProgressField name="progress" defaultValue={t.progress} label={t.label} />
                        </div>
                        <Submit variant="ghost">{UI.save}</Submit>
                      </form>
                      <form action={deleteTrackAction}>
                        {hidden}
                        <input type="hidden" name="id" value={t.id} />
                        <Submit variant="link">{UI.delete}</Submit>
                      </form>
                    </div>
                  ))}
                  <form action={addTrackAction} className="flex gap-2">
                    {hidden}
                    <input type="hidden" name="stageId" value={stage.id} />
                    <input type="hidden" name="progress" value="0" />
                    <input name="label" className={field} placeholder={UI.trackLabel} required maxLength={100} aria-label={UI.trackLabel} />
                    <Submit variant="ghost">{UI.add}</Submit>
                  </form>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="pt-h3">{UI.files}</h3>
                  <ul className="flex flex-col gap-1.5">
                    {stage.portal_files.map((f) => (
                      <li key={f.id} className="flex items-center gap-2 border border-line px-3 py-2 text-[13px]">
                        <span className="font-mono text-[10px] text-muted uppercase">{f.kind}</span>
                        {f.url ? (
                          <a href={f.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 truncate underline-offset-4 hover:underline">
                            {f.name}
                          </a>
                        ) : (
                          <span className="min-w-0 flex-1 truncate">{f.name}</span>
                        )}
                        <form action={deleteFileAction}>
                          {hidden}
                          <input type="hidden" name="id" value={f.id} />
                          <Submit variant="link">{UI.delete}</Submit>
                        </form>
                      </li>
                    ))}
                  </ul>
                  <form action={addFileAction} className="grid grid-cols-[1fr_96px] gap-2">
                    {hidden}
                    <input type="hidden" name="stageId" value={stage.id} />
                    <input name="name" className={field} placeholder={UI.fileName} required maxLength={200} aria-label={UI.fileName} />
                    <select name="kind" className={field} defaultValue="link" aria-label={UI.fileKind}>
                      {FILE_KINDS.map((k) => (
                        <option key={k} value={k}>
                          {k.toUpperCase()}
                        </option>
                      ))}
                    </select>
                    <input name="url" type="url" className={`${field} col-span-2`} placeholder={UI.fileUrl} aria-label={UI.fileUrl} />
                    <label className="flex items-center gap-2 text-[13px] text-muted">
                      <input type="checkbox" name="announce" defaultChecked className="accent-accent" />
                      {UI.announce}
                    </label>
                    <Submit variant="ghost">{UI.add}</Submit>
                  </form>
                </div>
              </div>
            </div>
          </section>

          <Feed project={project} hidden={hidden} defaultStage={selectedId} />
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <section className="pt-card flex flex-col gap-3" aria-labelledby="adm-access">
            <h2 id="adm-access" className="pt-h2">
              {UI.codename}: <span className="font-mono text-accent">{project.codename}</span>
            </h2>
            <ResetPasswordForm lang={locale} projectId={project.id} codename={project.codename} />
          </section>
          <Requests project={project} hidden={hidden} defaultStage={selectedId} />
          <Meetings project={project} hidden={hidden} />
          <Payments project={project} hidden={hidden} />
          <Info project={project} hidden={hidden} />
          <Danger project={project} hidden={hidden} />
        </aside>
      </div>
    </AdminShell>
  );
}

type Stage = AdminProject["portal_stages"][number];
type Hidden = { hidden: React.ReactNode };

function StageForm({ stage, hidden }: { stage: Stage } & Hidden) {
  return (
    <form action={updateStageAction} className="grid grid-cols-4 gap-3 max-tab:grid-cols-2">
      {hidden}
      <input type="hidden" name="stageId" value={stage.id} />
      <label className={labelCls}>
        {UI.status}
        <select name="status" className={field} defaultValue={stage.status}>
          {STAGE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {UI.statuses[s]}
            </option>
          ))}
        </select>
      </label>
      <label className={labelCls}>
        {UI.startOn}
        <input type="date" name="startOn" className={field} defaultValue={stage.start_on ?? ""} />
      </label>
      <label className={labelCls}>
        {UI.endOn}
        <input type="date" name="endOn" className={field} defaultValue={stage.end_on ?? ""} />
      </label>
      <label className={labelCls}>
        {UI.owner}
        <input name="owner" className={field} defaultValue={stage.owner} maxLength={100} />
      </label>
      <div className="col-span-4 max-tab:col-span-2">
        <ProgressField name="progress" defaultValue={stage.progress} label={UI.progress} />
      </div>
      <label className={`${labelCls} col-span-4 max-tab:col-span-2`}>
        {UI.summary}
        <textarea name="summary" rows={3} className={`${field} resize-y`} defaultValue={stage.summary} maxLength={1000} />
      </label>
      <div className="col-span-4 flex justify-end max-tab:col-span-2">
        <Submit pending={UI.saving}>{UI.save}</Submit>
      </div>
    </form>
  );
}

function StageSelect({ defaultValue }: { defaultValue: StageId }) {
  return (
    <select name="stage" className={field} defaultValue={defaultValue} aria-label={UI.stages}>
      {STAGE_IDS.map((s) => (
        <option key={s} value={s}>
          {STAGE_NAME[s]}
        </option>
      ))}
    </select>
  );
}

function Feed({ project, hidden, defaultStage }: { project: AdminProject; defaultStage: StageId } & Hidden) {
  return (
    <section className="pt-card" aria-labelledby="adm-feed">
      <h2 id="adm-feed" className="pt-h2">
        {UI.feed}
      </h2>
      <p className="mt-1 mb-4 text-[13px] text-muted">{UI.feedLead}</p>
      <form action={addActivityAction} className="grid grid-cols-[1fr_1fr_auto] gap-2 max-tab:grid-cols-2">
        {hidden}
        <textarea
          name="body"
          rows={2}
          required
          maxLength={1000}
          className={`${field} col-span-3 resize-y max-tab:col-span-2`}
          placeholder={UI.feedBody}
          aria-label={UI.feedBody}
        />
        <StageSelect defaultValue={defaultStage} />
        <select name="kind" className={field} defaultValue="update" aria-label={UI.kind}>
          {ACTIVITY_KINDS.map((k) => (
            <option key={k} value={k}>
              {UI.kinds[k]}
            </option>
          ))}
        </select>
        <Submit pending={UI.saving} className="max-tab:col-span-2">
          {UI.post}
        </Submit>
      </form>
      <ol className="mt-5 flex flex-col">
        {project.portal_activity.slice(0, 30).map((a) => (
          <li key={a.id} className="flex items-start gap-3 border-t border-line py-3">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-[12px] text-muted">
                {UI.kinds[a.kind]} · {STAGE_NAME[a.stage] ?? a.stage} ·{" "}
                {fmt(a.created_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
              </span>
              <p className="text-[14px] leading-snug">{a.body}</p>
            </div>
            <form action={deleteActivityAction}>
              {hidden}
              <input type="hidden" name="id" value={a.id} />
              <Submit variant="link">{UI.delete}</Submit>
            </form>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Requests({ project, hidden, defaultStage }: { project: AdminProject; defaultStage: StageId } & Hidden) {
  return (
    <section className="pt-card" aria-labelledby="adm-requests">
      <h2 id="adm-requests" className="pt-h2 mb-3">
        {UI.requests}
      </h2>
      <ul className="mb-3 flex flex-col">
        {project.portal_requests.map((r) => (
          <li key={r.id} className="flex items-start gap-2 border-b border-line py-2">
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className={`text-[14px] ${r.done_at ? "text-muted line-through" : ""}`}>{r.body}</span>
              <span className="text-[11px] text-muted">
                {STAGE_NAME[r.stage] ?? r.stage} · {UI.dueOn} {fmt(r.due_on)}
              </span>
            </div>
            <form action={toggleRequestAction}>
              {hidden}
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="done" value={String(!r.done_at)} />
              <Submit variant="link">{r.done_at ? UI.reopen : UI.markDone}</Submit>
            </form>
            <form action={deleteRequestAction}>
              {hidden}
              <input type="hidden" name="id" value={r.id} />
              <Submit variant="link">{UI.delete}</Submit>
            </form>
          </li>
        ))}
      </ul>
      <form action={addRequestAction} className="grid grid-cols-2 gap-2">
        {hidden}
        <input name="body" className={`${field} col-span-2`} placeholder={UI.requestBody} required maxLength={300} aria-label={UI.requestBody} />
        <StageSelect defaultValue={defaultStage} />
        <input type="date" name="dueOn" className={field} aria-label={UI.dueOn} />
        <Submit variant="ghost" className="col-span-2">
          {UI.add}
        </Submit>
      </form>
    </section>
  );
}

function Meetings({ project, hidden }: { project: AdminProject } & Hidden) {
  const now = new Date().toISOString();
  return (
    <section className="pt-card" aria-labelledby="adm-meetings">
      <h2 id="adm-meetings" className="pt-h2 mb-3">
        {UI.meetings}
      </h2>
      <ul className="mb-3 flex flex-col">
        {project.portal_meetings.map((m) => (
          <li key={m.id} className={`flex items-center gap-2 border-b border-line py-2 ${m.starts_at < now ? "opacity-50" : ""}`}>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[14px]">{m.title}</span>
              <span className="text-[11px] text-muted">
                {fmt(m.starts_at, { month: "short", day: "numeric", weekday: "short", hour: "numeric", minute: "2-digit" })}
                {m.location && ` · ${m.location}`}
                {m.starts_at < now && ` · ${UI.past}`}
              </span>
            </div>
            <form action={deleteMeetingAction}>
              {hidden}
              <input type="hidden" name="id" value={m.id} />
              <Submit variant="link">{UI.delete}</Submit>
            </form>
          </li>
        ))}
      </ul>
      <form action={addMeetingAction} className="grid grid-cols-2 gap-2">
        {hidden}
        <input name="title" className={`${field} col-span-2`} placeholder={UI.meetingTitle} required maxLength={200} aria-label={UI.meetingTitle} />
        <input type="datetime-local" name="startsAt" className={field} required aria-label={UI.startsAt} />
        <input name="location" className={field} placeholder={UI.location} maxLength={200} aria-label={UI.location} />
        <Submit variant="ghost" className="col-span-2">
          {UI.add}
        </Submit>
      </form>
    </section>
  );
}

function Payments({ project, hidden }: { project: AdminProject } & Hidden) {
  return (
    <section className="pt-card" aria-labelledby="adm-pay">
      <h2 id="adm-pay" className="pt-h2 mb-3">
        {UI.payments}
      </h2>
      <div className="flex flex-col gap-3">
        {project.portal_payments.map((p) => (
          <form key={`${p.id}-${p.status}`} action={updatePaymentAction} className="grid grid-cols-[1fr_64px] gap-2 border-b border-line pb-3">
            {hidden}
            <input type="hidden" name="id" value={p.id} />
            <input name="label" className={field} defaultValue={p.label} required maxLength={100} aria-label={UI.paymentLabel} />
            <input name="share" type="number" min={0} max={100} className={field} defaultValue={p.share} aria-label={UI.share} />
            <select name="status" className={field} defaultValue={p.status} aria-label={UI.status}>
              {PAYMENT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {UI.paymentStatuses[s]}
                </option>
              ))}
            </select>
            <Submit variant="ghost">{UI.save}</Submit>
            <input type="date" name="dueOn" className={`${field} col-span-2`} defaultValue={p.due_on ?? ""} aria-label={UI.dueOn} />
          </form>
        ))}
      </div>
    </section>
  );
}

function Info({ project, hidden }: { project: AdminProject } & Hidden) {
  return (
    <section className="pt-card" aria-labelledby="adm-info">
      <h2 id="adm-info" className="pt-h2 mb-3">
        {UI.info}
      </h2>
      <form action={updateProjectAction} className="grid grid-cols-2 gap-2.5">
        {hidden}
        <label className={`${labelCls} col-span-2`}>
          {UI.name}
          <input name="name" className={field} defaultValue={project.name} required maxLength={200} />
        </label>
        <label className={labelCls}>
          {UI.clientName}
          <input name="clientName" className={field} defaultValue={project.client_name} maxLength={200} />
        </label>
        <label className={labelCls}>
          {UI.pmName}
          <input name="pmName" className={field} defaultValue={project.pm_name} maxLength={100} />
        </label>
        <label className={labelCls}>
          {UI.startedOn}
          <input type="date" name="startedOn" className={field} defaultValue={project.started_on} />
        </label>
        <label className={labelCls}>
          {UI.launchOn}
          <input type="date" name="launchOn" className={field} defaultValue={project.launch_on ?? ""} />
        </label>
        <label className={`${labelCls} col-span-2`}>
          {UI.warrantyMonths}
          <input type="number" min={0} max={36} name="warrantyMonths" className={field} defaultValue={project.warranty_months} />
        </label>
        <label className={`${labelCls} col-span-2`}>
          {UI.maintenancePlan}
          <input name="maintenancePlan" className={field} defaultValue={project.maintenance_plan} maxLength={300} />
        </label>
        <label className={`${labelCls} col-span-2`}>
          {UI.maintenanceScope}
          <textarea
            name="maintenanceScope"
            rows={3}
            className={`${field} resize-y`}
            defaultValue={project.maintenance_scope.join("\n")}
          />
        </label>
        <Submit pending={UI.saving} className="col-span-2">
          {UI.save}
        </Submit>
      </form>
    </section>
  );
}

function Danger({ project, hidden }: { project: AdminProject } & Hidden) {
  return (
    <section className="pt-card border-[#e8c3bf]" aria-labelledby="adm-danger">
      <h2 id="adm-danger" className="pt-h2 mb-1.5 text-[#c4362b]">
        {UI.danger}
      </h2>
      <p className="mb-3 text-[13px] leading-relaxed text-muted">{UI.dangerLead}</p>
      <form action={deleteProjectAction} className="flex gap-2">
        {hidden}
        <input type="hidden" name="codename" value={project.codename} />
        <input
          name="confirm"
          className={`${field} font-mono uppercase`}
          placeholder={project.codename}
          required
          pattern={project.codename}
          aria-label={UI.codename}
          autoComplete="off"
        />
        <Submit variant="danger">{UI.deleteProject}</Submit>
      </form>
    </section>
  );
}
