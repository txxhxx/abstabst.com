"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { Wordmark } from "@/components/brand";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/dictionaries/en";
import { htmlLang, localePath, type Locale } from "@/lib/i18n";
import type { ProjectView } from "@/lib/portal/data";
import type { StageId } from "@/lib/portal/stages";
import { logout } from "../actions";

type T = Dictionary["portal"];
type Stage = NonNullable<ProjectView>["stages"][number];

/** How often the dashboard asks the server for fresh project data. */
const REFRESH_MS = 30_000;
const TZ = "Asia/Seoul";

const fill = (s: string, n: number) => s.replace("{n}", String(n));

const motionQuery = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (on) => {
      const mq = matchMedia(motionQuery);
      mq.addEventListener("change", on);
      return () => mq.removeEventListener("change", on);
    },
    () => matchMedia(motionQuery).matches,
    () => false,
  );
}

/** Counts from 0 to `value` once on mount; renders the final number without JS. */
function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || matchMedia(motionQuery).matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / duration);
      el.textContent = String(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    el.textContent = "0";
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value, duration]);
  return <span ref={ref}>{value}</span>;
}

export function Dashboard({
  project,
  daysLeft,
  elapsed,
  lang,
  t,
  identifyAs,
}: {
  project: NonNullable<ProjectView>;
  /** The project id the client signed in as; null when staff is previewing, so staff stays identified as staff. */
  identifyAs: string | null;
  /** Null when no launch date is set. */
  daysLeft: number | null;
  /** Share of the start → launch window already behind us, 0–1. */
  elapsed: number;
  lang: Locale;
  t: T;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<StageId>(
    project.activeStage ?? project.stages[project.stages.length - 1].id,
  );
  const [refreshedAt, setRefreshedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [refreshing, startRefresh] = useTransition();

  const bcp = htmlLang[lang] === "ko" ? "ko-KR" : "en-US";
  const fmtDate = (iso: string | null, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) =>
    iso ? new Intl.DateTimeFormat(bcp, { timeZone: TZ, ...opts }).format(new Date(iso)) : "—";

  const refresh = () =>
    startRefresh(() => {
      router.refresh();
      setRefreshedAt(Date.now());
    });

  // Sign-in is a server action plus redirect, so this is where the browser learns who the client is.
  // The project id is the stable key the session cookie holds; identifying again with it is a no-op.
  useEffect(() => {
    if (!identifyAs) return;
    posthog.identify(identifyAs, { codename: project.codename, user_type: "client" });
  }, [identifyAs, project.codename]);

  // Live: re-fetch the server-rendered project on an interval and when the tab comes back.
  useEffect(() => {
    const id = setInterval(() => document.visibilityState === "visible" && refresh(), REFRESH_MS);
    const onVisible = () => document.visibilityState === "visible" && refresh();
    document.addEventListener("visibilitychange", onVisible);
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(id);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", onVisible);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ago = Math.max(0, Math.round((now - refreshedAt) / 1000));
  const agoLabel = ago < 5 ? t.justNow : ago < 60 ? fill(t.secondsAgo, ago) : fill(t.minutesAgo, Math.floor(ago / 60));

  const stage = project.stages.find((s) => s.id === selected)!;
  // Where the rail's fill ends: inside the active stage, or after the last finished one.
  const activeIdx = project.stages.findIndex((s) => s.id === project.activeStage);
  const doneCount = project.stages.filter((s) => s.status === "done").length;
  const fillRatio =
    activeIdx >= 0
      ? (activeIdx + project.stages[activeIdx].progress / 100) / (project.stages.length - 1)
      : Math.max(0, doneCount - 1) / (project.stages.length - 1);

  return (
    <div className="pt-app min-h-dvh w-full bg-paper text-ink">
      {/* App bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur-md">
        <div className="page-x-tight flex min-h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href={localePath(lang, "/")}
              aria-label="ABX Studio"
              className="py-2 transition-opacity hover:opacity-70"
            >
              <Wordmark className="w-[80px]" />
            </Link>
            <span className="h-5 w-px bg-line max-tab:hidden" />
            <span className="text-[14px] text-muted max-tab:hidden">{t.eyebrow}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refresh}
              className="pt-live"
              aria-label={`${t.refresh} · ${t.updated} ${agoLabel}`}
              data-busy={refreshing || undefined}
            >
              <span className="pt-live-dot" aria-hidden />
              <span className="font-medium">{t.live}</span>
              <span className="text-muted tabular-nums max-tab:hidden" aria-live="polite">
                {t.updated} {agoLabel}
              </span>
            </button>
            <form action={logout} onSubmit={() => {
              if (identifyAs) posthog.reset();
            }}>
              <input type="hidden" name="lang" value={lang} />
              <button type="submit" className="pt-ghost">
                {t.signOut}
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="page-x-tight grid grid-cols-12 gap-4 py-6 max-tab:gap-3 max-tab:py-4">
        <Overview project={project} daysLeft={daysLeft} elapsed={elapsed} t={t} fmtDate={fmtDate} />

        <aside className="col-span-4 flex flex-col gap-4 max-nav:col-span-12 max-nav:grid max-nav:grid-cols-2 max-tab:flex max-tab:gap-3">
          <Requests project={project} t={t} fmtDate={fmtDate} />
          <Meeting project={project} t={t} fmtDate={fmtDate} />
        </aside>

        <Pipeline
          stages={project.stages}
          fillRatio={fillRatio}
          selected={selected}
          onSelect={(id) => {
            setSelected(id);
            posthog.capture("portal_stage_selected", { stage: id });
            // Phones stack the panel far below the rail: bring it into view.
            if (matchMedia("(max-width: 760px)").matches) {
              requestAnimationFrame(() =>
                document.getElementById("pt-stage")?.scrollIntoView({
                  behavior: matchMedia(motionQuery).matches ? "auto" : "smooth",
                  block: "start",
                }),
              );
            }
          }}
          t={t}
          fmtDate={fmtDate}
        />

        <StageDetail key={stage.id} stage={stage} index={project.stages.indexOf(stage)} t={t} fmtDate={fmtDate} />

        <Activity project={project} t={t} fmtDate={fmtDate} />

        <Trend project={project} t={t} />
        <Payments project={project} t={t} fmtDate={fmtDate} />
        <Maintenance project={project} t={t} fmtDate={fmtDate} />
      </main>
    </div>
  );
}

type FmtDate = (iso: string | null, opts?: Intl.DateTimeFormatOptions) => string;

/* ─── Overview ─────────────────────────────────────────────── */

function Overview({
  project,
  daysLeft,
  elapsed,
  t,
  fmtDate,
}: {
  project: NonNullable<ProjectView>;
  daysLeft: number | null;
  elapsed: number;
  t: T;
  fmtDate: FmtDate;
}) {
  const full = { year: "numeric", month: "short", day: "numeric" } as const;
  const facts = [
    { k: t.currentStage, v: project.activeStage ? t.stages[project.activeStage] : t.status.done },
    { k: t.started, v: fmtDate(project.started, full) },
    { k: t.launch, v: fmtDate(project.launch, full) },
    { k: t.pm, v: project.pm.name },
  ];
  const R = 74;
  const C = 2 * Math.PI * R;

  return (
    <section
      className="pt-card pt-hero col-span-8 max-nav:col-span-12"
      aria-labelledby="pt-project-name"
      data-enter
    >
      <div className="pt-hero-glow" aria-hidden />
      <div className="relative z-10 grid grid-cols-[1fr_auto] items-center gap-8 max-tab:grid-cols-1 max-tab:gap-6">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pt-chip-dark font-mono">{project.codename}</span>
            <span className="text-[13px] text-subtle">{project.client}</span>
          </div>
          <h1
            id="pt-project-name"
            className="text-[clamp(28px,3vw,44px)] leading-[1.08] font-normal tracking-[-0.035em] text-balance text-paper"
          >
            {project.name}
          </h1>
          <dl className="grid grid-cols-4 gap-x-6 gap-y-4 border-t border-white/10 pt-5 max-tab:grid-cols-2">
            {facts.map((f) => (
              <div key={f.k} className="flex min-w-0 flex-col gap-1">
                <dt className="text-[12px] text-subtle">{f.k}</dt>
                <dd className="truncate text-[15px] text-paper">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative size-[180px] shrink-0 max-tab:size-[148px]">
            <svg viewBox="0 0 180 180" className="size-full -rotate-90" aria-hidden>
              <circle cx="90" cy="90" r={R} className="fill-none stroke-white/10" strokeWidth="10" />
              <circle
                cx="90"
                cy="90"
                r={R}
                className="pt-ring fill-none"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={C}
                style={{ "--len": C, "--off": C * (1 - project.overall / 100) } as React.CSSProperties}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[44px] leading-none font-light tracking-[-0.04em] text-paper tabular-nums max-tab:text-[36px]">
                <CountUp value={project.overall} />
                <span className="text-[20px] text-subtle">%</span>
              </span>
              <span className="mt-1.5 text-[12px] text-subtle">{t.overall}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-7 flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-4 text-[12px] text-subtle">
          <span className="tabular-nums">{fmtDate(project.started)}</span>
          <span>
            {t.daysLeft}{" "}
            <span className="font-mono text-[14px] text-paper tabular-nums">
              {daysLeft === null ? "—" : <>D-<CountUp value={daysLeft} duration={1100} /></>}
            </span>
          </span>
          <span className="tabular-nums">{fmtDate(project.launch)}</span>
        </div>
        <div className="pt-timeline" style={{ "--v": elapsed } as React.CSSProperties} aria-hidden>
          <i />
          <b />
        </div>
      </div>
    </section>
  );
}

/* ─── Waiting on you + next meeting ────────────────────────── */

function Requests({ project, t, fmtDate }: { project: NonNullable<ProjectView>; t: T; fmtDate: FmtDate }) {
  return (
    <section className="pt-card flex-1" aria-labelledby="pt-requests" data-enter style={{ animationDelay: "80ms" }}>
      <div className="mb-4 flex items-center justify-between">
        <h2 id="pt-requests" className="pt-h2">
          {t.requestsTitle}
        </h2>
        <span className="pt-count">{project.requests.length}</span>
      </div>
      {project.requests.length === 0 && <p className="text-[14px] text-muted">{t.noRequests}</p>}
      <ul className="flex flex-col">
        {project.requests.map((r) => (
          <li key={r.id} className="flex items-start gap-3 border-t border-line py-3.5 first:border-t-0 first:pt-0">
            <span className="pt-todo" aria-hidden />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-[15px] leading-snug">{r.text}</span>
              <span className="text-[12px] text-muted">
                {t.stages[r.stage]}{r.due && <> · {t.due} {fmtDate(r.due)}</>}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Meeting({ project, t, fmtDate }: { project: NonNullable<ProjectView>; t: T; fmtDate: FmtDate }) {
  const m = project.meeting;
  return (
    <section className="pt-card" aria-labelledby="pt-meeting" data-enter style={{ animationDelay: "140ms" }}>
      <h2 id="pt-meeting" className="pt-h2 mb-4">
        {t.meetingTitle}
      </h2>
      {!m ? (
        <p className="text-[14px] text-muted">{t.noMeeting}</p>
      ) : (
      <div className="flex items-center gap-4">
        <div className="flex size-[60px] shrink-0 flex-col items-center justify-center bg-accent text-white">
          <span className="text-[11px] leading-none uppercase opacity-80">{fmtDate(m.at, { month: "short" })}</span>
          <span className="mt-1 text-[24px] leading-none font-medium tabular-nums">{fmtDate(m.at, { day: "numeric" }).replace(/\D/g, "")}</span>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[15px] font-medium">{m.title}</span>
          <span className="text-[13px] text-muted">
            {fmtDate(m.at, { weekday: "short", hour: "numeric", minute: "2-digit" })}
            {m.where && <> · {m.where}</>}
          </span>
        </div>
      </div>
      )}
    </section>
  );
}

/* ─── Stage pipeline ───────────────────────────────────────── */

function Pipeline({
  stages,
  fillRatio,
  selected,
  onSelect,
  t,
  fmtDate,
}: {
  stages: Stage[];
  fillRatio: number;
  selected: StageId;
  onSelect: (id: StageId) => void;
  t: T;
  fmtDate: FmtDate;
}) {
  return (
    <section className="pt-card col-span-12" aria-labelledby="pt-stages" data-enter style={{ animationDelay: "200ms" }}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="pt-stages" className="pt-h2">
          {t.stagesTitle}
        </h2>
        <p className="text-[13px] text-muted">{t.stagesHint}</p>
      </div>
      <ol className="pt-pipe" style={{ "--fill": fillRatio, "--n": stages.length } as React.CSSProperties}>
        <span className="pt-pipe-track" aria-hidden>
          <span className="pt-pipe-fill">
            <span className="pt-pipe-pulse" />
          </span>
        </span>
        {stages.map((s, i) => (
          <li key={s.id} className="pt-node-wrap" style={{ "--i": i } as React.CSSProperties}>
            <button
              type="button"
              className="pt-node"
              data-status={s.status}
              aria-pressed={selected === s.id}
              onClick={() => onSelect(s.id)}
            >
              <span className="pt-node-dot">
                {s.status === "done" ? (
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" className="pt-check" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span className="font-mono text-[11px] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                )}
              </span>
              <span className="pt-node-text">
                <span className="pt-node-label">{t.stages[s.id]}</span>
                <span className="pt-node-meta">
                  {s.status === "active" ? `${t.status.active} · ${s.progress}%` : `${t.status[s.status]} · ${fmtDate(s.start)}`}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ─── Selected stage ───────────────────────────────────────── */

const FILE_BADGE: Record<string, { label: string; bg: string }> = {
  pdf: { label: "PDF", bg: "#d64532" },
  figma: { label: "FIG", bg: "#1a1a1a" },
  doc: { label: "DOC", bg: "#2f6fe4" },
  sheet: { label: "XLS", bg: "#1f8a4c" },
  link: { label: "URL", bg: "#555555" },
};

function StageDetail({ stage, index, t, fmtDate }: { stage: Stage; index: number; t: T; fmtDate: FmtDate }) {
  const done = stage.checklist.filter((c) => c.done).length;
  return (
    <section id="pt-stage" className="pt-card pt-swap col-span-8 scroll-mt-20 max-nav:col-span-12" aria-labelledby="pt-stage-title" aria-live="polite">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[12px] text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")} / 09
          </span>
          <h2 id="pt-stage-title" className="text-[28px] leading-tight tracking-[-0.03em]">
            {t.stages[stage.id]}
          </h2>
        </div>
        <span className="pt-status" data-status={stage.status}>
          {t.status[stage.status]}
        </span>
      </div>

      <p className="mt-4 max-w-[640px] text-[16px] leading-[1.6] text-ink-soft text-pretty">{stage.summary}</p>

      <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-4 max-tab:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-[12px] text-muted">{t.owner}</dt>
          <dd className="text-[15px]">{stage.owner}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-[12px] text-muted">{t.period}</dt>
          <dd className="text-[15px] tabular-nums">
            {fmtDate(stage.start)} – {fmtDate(stage.end)}
          </dd>
        </div>
        <div className="flex flex-col gap-2 max-tab:col-span-2">
          <dt className="flex justify-between text-[12px] text-muted">
            <span>{t.status[stage.status]}</span>
            <span className="tabular-nums">{stage.progress}%</span>
          </dt>
          <dd className="pt-bar" style={{ "--v": `${stage.progress}%` } as React.CSSProperties}>
            <i />
          </dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-2 gap-8 max-tab:grid-cols-1">
        <div>
          <h3 className="pt-h3 mb-3 flex justify-between">
            <span>{t.checklist}</span>
            <span className="font-mono text-muted tabular-nums">
              {done}/{stage.checklist.length}
            </span>
          </h3>
          <ul className="flex flex-col gap-0.5">
            {stage.checklist.map((c, i) => (
              <li
                key={c.label}
                className="pt-item flex items-center gap-3 py-2 text-[15px]"
                data-done={c.done || undefined}
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="pt-tick" aria-hidden>
                  {c.done && (
                    <svg viewBox="0 0 16 16" className="size-3">
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className={c.done ? "text-muted line-through decoration-line-strong" : ""}>{c.label}</span>
                <span className="sr-only">{c.done ? t.status.done : t.status.upcoming}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          {stage.tracks && (
            <div>
              <h3 className="pt-h3 mb-3">{t.tracks}</h3>
              <ul className="flex flex-col gap-3">
                {stage.tracks.map((tr, i) => (
                  <li key={tr.label} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[14px]">
                      <span>{tr.label}</span>
                      <span className="text-muted tabular-nums">{tr.progress}%</span>
                    </div>
                    <div
                      className="pt-bar pt-bar-thin"
                      style={{ "--v": `${tr.progress}%`, animationDelay: `${i * 90}ms` } as React.CSSProperties}
                    >
                      <i style={{ animationDelay: `${150 + i * 90}ms` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="pt-h3 mb-3">{t.files}</h3>
            {stage.files.length ? (
              <ul className="flex flex-col gap-2">
                {stage.files.map((f) => (
                  <li key={`${f.name}-${f.date}`}>
                    {(() => {
                      const inner = (
                        <>
                          <span className="pt-file-badge" style={{ background: FILE_BADGE[f.kind].bg }} aria-hidden>
                            {FILE_BADGE[f.kind].label}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[14px]">{f.name}</span>
                          <span className="text-[12px] text-muted tabular-nums">{fmtDate(f.date)}</span>
                        </>
                      );
                      return f.url ? (
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pt-file pt-file-link"
                          onClick={() => posthog.capture("portal_file_opened", { stage: stage.id, file_kind: f.kind })}
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="pt-file">{inner}</div>
                      );
                    })()}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border border-dashed border-line-strong px-4 py-5 text-[14px] text-muted">{t.noFiles}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Activity feed ────────────────────────────────────────── */

const KIND_COLOR = { update: "#d7262e", file: "#555555", approval: "#1f9d55", meeting: "#e08a1e" } as const;

function Activity({ project, t, fmtDate }: { project: NonNullable<ProjectView>; t: T; fmtDate: FmtDate }) {
  return (
    <section className="pt-card col-span-4 max-nav:col-span-12" aria-labelledby="pt-activity">
      <h2 id="pt-activity" className="pt-h2 mb-5">
        {t.activityTitle}
      </h2>
      {project.activity.length === 0 && <p className="text-[14px] text-muted">{t.noActivity}</p>}
      <ol className="pt-feed">
        {project.activity.map((a, i) => (
          <li key={a.id} className="pt-feed-item" style={{ "--i": i, "--c": KIND_COLOR[a.kind] } as React.CSSProperties} data-new={i === 0 || undefined}>
            <span className="pt-feed-dot" aria-hidden />
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
                <span className="font-medium" style={{ color: KIND_COLOR[a.kind] }}>
                  {t.kinds[a.kind]}
                </span>
                <span>·</span>
                <span>{t.stages[a.stage]}</span>
              </div>
              <p className="text-[14px] leading-snug">{a.text}</p>
              <time dateTime={a.at} className="text-[12px] text-muted tabular-nums">
                {fmtDate(a.at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
              </time>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ─── Weekly trend ─────────────────────────────────────────── */

/** "2026-11-30" → "11.30" (week starting Monday). */
const weekLabel = (iso: string) => iso.slice(5).replace("-", ".");

function Trend({ project, t }: { project: NonNullable<ProjectView>; t: T }) {
  const reduced = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const W = 560;
  const H = 200;
  const pad = { l: 28, r: 12, t: 12, b: 26 };
  const pts = project.trend;
  const x = (i: number) => pad.l + (i / (pts.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(pts.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const last = pts[pts.length - 1];
  const shown = hover ?? pts.length - 1;

  return (
    <section className="pt-card col-span-6 max-nav:col-span-12" aria-labelledby="pt-trend">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 id="pt-trend" className="pt-h2">
          {t.trendTitle}
        </h2>
        <span className="font-mono text-[13px] tabular-nums">
          <span className="text-muted">{weekLabel(pts[shown].week)}</span> {pts[shown].value}%
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`${t.trendTitle}: ${pts[0].value}% → ${last.value}%`}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="pt-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d7262e" stopOpacity=".22" />
            <stop offset="1" stopColor="#d7262e" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="stroke-line" strokeDasharray={v ? "3 4" : undefined} />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="fill-muted text-[10px]">
              {v}
            </text>
          </g>
        ))}
        <path d={area} fill="url(#pt-area)" className="pt-area" />
        <path d={line} pathLength={1} className={`pt-line fill-none stroke-accent ${reduced ? "" : "pt-draw"}`} strokeWidth="2" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={p.week}>
            <rect
              x={x(i) - (W - pad.l - pad.r) / (pts.length - 1) / 2}
              y={pad.t}
              width={(W - pad.l - pad.r) / (pts.length - 1)}
              height={H - pad.t - pad.b}
              fill="transparent"
              onPointerEnter={() => setHover(i)}
            />
            {(i % 3 === 0 || i === pts.length - 1) && (
              <text x={x(i)} y={H - 8} textAnchor="middle" className="fill-muted text-[10px]">
                {weekLabel(p.week)}
              </text>
            )}
          </g>
        ))}
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={y(0)} className="stroke-ink/20" />}
        <circle cx={x(shown)} cy={y(pts[shown].value)} r="9" className="pt-ping fill-accent/20" />
        <circle cx={x(shown)} cy={y(pts[shown].value)} r="4" className="fill-accent stroke-white" strokeWidth="2" />
      </svg>
    </section>
  );
}

/* ─── Payments ─────────────────────────────────────────────── */

const PAY_COLOR = { paid: "#1a1a1a", due: "#d7262e", scheduled: "#e1e3e5" } as const;

function Payments({ project, t, fmtDate }: { project: NonNullable<ProjectView>; t: T; fmtDate: FmtDate }) {
  return (
    <section className="pt-card col-span-3 max-nav:col-span-6 max-tab:col-span-12" aria-labelledby="pt-pay">
      <h2 id="pt-pay" className="pt-h2 mb-5">
        {t.paymentsTitle}
      </h2>
      <div className="flex h-2 gap-1" aria-hidden>
        {project.payments.map((p, i) => (
          <span
            key={p.label}
            className="pt-seg h-full"
            style={{ flexGrow: p.share, background: PAY_COLOR[p.status], animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
      <ul className="mt-5 flex flex-col">
        {project.payments.map((p) => (
          <li key={p.label} className="flex items-center justify-between gap-3 border-t border-line py-3 first:border-t-0 first:pt-0">
            <div className="flex flex-col">
              <span className="text-[14px]">
                {p.label} <span className="text-muted tabular-nums">{p.share}%</span>
              </span>
              <span className="text-[12px] text-muted tabular-nums">{fmtDate(p.date)}</span>
            </div>
            <span className="pt-status" data-status={p.status === "paid" ? "done" : p.status === "due" ? "active" : "upcoming"}>
              {t.paymentStatus[p.status]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ─── After launch ─────────────────────────────────────────── */

function Maintenance({ project, t, fmtDate }: { project: NonNullable<ProjectView>; t: T; fmtDate: FmtDate }) {
  const m = project.maintenance;
  return (
    <section className="pt-card col-span-3 max-nav:col-span-6 max-tab:col-span-12" aria-labelledby="pt-maint">
      <h2 id="pt-maint" className="pt-h2 mb-5">
        {t.maintenanceTitle}
      </h2>
      <div className="flex flex-col gap-4">
        <div className="flex items-stretch gap-3">
          <div className="flex flex-1 flex-col gap-1 bg-mist p-3">
            <span className="text-[12px] text-muted">{t.warranty}</span>
            <span className="text-[18px] tracking-[-0.02em]">{fill(t.months, m.warrantyMonths)}</span>
            <span className="text-[11px] text-muted tabular-nums">{fmtDate(project.launch)} ~</span>
          </div>
          <div className="flex flex-1 flex-col gap-1 border border-line p-3">
            <span className="text-[12px] text-muted">{t.monthly}</span>
            <span className="text-[13px] leading-snug">{m.plan}</span>
          </div>
        </div>
        <ul className="flex flex-col gap-2">
          {m.scope.map((s) => (
            <li key={s} className="flex items-start gap-2.5 text-[14px] leading-snug">
              <span className="mt-[7px] size-1.5 shrink-0 bg-accent" aria-hidden />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
