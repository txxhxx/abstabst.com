import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getI18n } from "@/dictionaries";
import { localePath } from "@/lib/i18n";
import { getProjectView, todayKST } from "@/lib/portal/data";
import { getSession } from "@/lib/portal/session";
import { Dashboard } from "./dashboard";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.portal.metaTitle, robots: { index: false, follow: false } };
}

export default function PortalProjectPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <ProjectDashboard />
    </Suspense>
  );
}

/** Reads the session cookie, so it renders per request behind the boundary. */
async function ProjectDashboard() {
  // Session expiry and days-to-launch read the clock, so this renders per request.
  await connection();
  const { locale, t } = await getI18n();
  const projectId = await getSession("client");
  // A deleted project leaves a valid cookie behind: treat it as signed out.
  const project = projectId ? await getProjectView(projectId) : null;
  if (!project) redirect(localePath(locale, "/portal"));

  const today = new Date(todayKST()).getTime();
  const started = new Date(project.started).getTime();
  const launch = project.launch ? new Date(project.launch).getTime() : null;
  const daysLeft = launch === null ? null : Math.max(0, Math.round((launch - today) / 86_400_000));
  const elapsed =
    launch === null || launch <= started ? 0 : Math.min(1, Math.max(0, (today - started) / (launch - started)));

  // Staff previewing a client ("view as client") keep their own staff identity in PostHog.
  const identifyAs = (await getSession("admin")) ? null : projectId;

  return (
    <Dashboard
      project={project}
      daysLeft={daysLeft}
      elapsed={elapsed}
      lang={locale}
      t={t.portal}
      identifyAs={identifyAs}
    />
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-dvh w-full bg-paper" aria-busy>
      <div className="h-16 border-b border-line bg-white" />
      <div className="page-x-tight grid gap-4 py-6">
        <div className="pt-skel h-[280px]" />
        <div className="pt-skel h-[180px]" />
        <div className="grid grid-cols-[2fr_1fr] gap-4 max-nav:grid-cols-1">
          <div className="pt-skel h-[420px]" />
          <div className="pt-skel h-[420px]" />
        </div>
      </div>
    </div>
  );
}
