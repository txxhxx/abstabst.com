import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getI18n } from "@/dictionaries";
import { localePath } from "@/lib/i18n";
import { requireAdmin } from "@/lib/portal/admin-auth";
import { listProjects, todayKST } from "@/lib/portal/data";
import { ADMIN_COPY, UI } from "./copy";
import { AdminShell, AdminSkeleton } from "./shell";
import { CreateProjectForm } from "./ui";

export const metadata: Metadata = {
  title: UI.title,
  robots: { index: false, follow: false },
};

export default function AdminHomePage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminHome />
    </Suspense>
  );
}

async function AdminHome() {
  await connection();
  const { locale } = await getI18n();
  const admin = await requireAdmin(locale);
  const projects = await listProjects();
  const fmt = (iso: string | null) =>
    iso ? new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", month: "short", day: "numeric" }).format(new Date(iso)) : "—";

  return (
    <AdminShell lang={locale} admin={admin}>
      <div className="grid grid-cols-[minmax(0,1fr)_400px] items-start gap-4 max-nav:grid-cols-1">
        <section className="pt-card" aria-labelledby="adm-projects" data-enter>
          <div className="mb-5 flex items-baseline justify-between">
            <h1 id="adm-projects" className="text-[22px] tracking-[-0.02em]">
              {UI.projects}
            </h1>
            <span className="font-mono text-[13px] text-muted">{projects.length}</span>
          </div>
          {projects.length === 0 ? (
            <p className="border border-dashed border-line-strong px-4 py-8 text-center text-[14px] text-muted">
              {UI.noProjects}
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {projects.map((p, i) => (
                <li key={p.id} style={{ "--i": i } as React.CSSProperties} className="pt-item">
                  <Link href={localePath(locale, `/portal/admin/${p.id}`)} className="pt-adm-row">
                    <div className="flex min-w-0 flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] tracking-[0.08em] text-accent">{p.codename}</span>
                        {p.client && <span className="truncate text-[12px] text-muted">{p.client}</span>}
                      </div>
                      <span className="truncate text-[15px]">{p.name}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-5 max-tab:hidden">
                      <div className="flex flex-col items-end gap-0.5">
                        <span className="text-[11px] text-muted">{UI.current}</span>
                        <span className="text-[13px]">
                          {p.activeStage ? ADMIN_COPY.kr.stages[p.activeStage] : p.finished ? UI.finished : "—"}
                        </span>
                      </div>
                      <div className="flex w-28 flex-col gap-1.5">
                        <span className="flex justify-between text-[11px] text-muted">
                          {UI.overall} <span className="font-mono text-ink tabular-nums">{p.overall}%</span>
                        </span>
                        <span className="pt-bar pt-bar-thin" style={{ "--v": `${p.overall}%` } as React.CSSProperties}>
                          <i />
                        </span>
                      </div>
                      <div className="flex w-16 flex-col items-end gap-0.5">
                        <span className="text-[11px] text-muted">{UI.launchOn}</span>
                        <span className="text-[13px] tabular-nums">{fmt(p.launch)}</span>
                      </div>
                    </div>
                    <span aria-hidden className="pt-adm-arrow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="pt-card" aria-labelledby="adm-new" data-enter style={{ animationDelay: "80ms" }}>
          <h2 id="adm-new" className="text-[17px] tracking-[-0.01em]">
            {UI.newProject}
          </h2>
          <p className="mt-1.5 mb-5 text-[13px] leading-relaxed text-muted">{UI.newProjectLead}</p>
          <CreateProjectForm lang={locale} today={todayKST()} />
        </section>
      </div>
    </AdminShell>
  );
}
