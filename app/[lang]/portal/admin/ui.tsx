"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import posthog from "posthog-js";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import {
  adminLogin,
  adminLogout,
  createProjectAction,
  resetPasswordAction,
  type AdminLoginState,
  type CredentialsState,
} from "./actions";
import { UI } from "./copy";

export const field =
  "w-full border border-line bg-white px-3 py-2.5 text-[14px] text-ink transition-[border-color,box-shadow] placeholder:text-subtle hover:border-line-strong focus:border-ink focus:shadow-[0_0_0_3px_rgb(58_91_255/.15)] focus:outline-none";
export const labelCls = "flex flex-col gap-1.5 text-[12px] text-muted";

/**
 * Identifies the signed-in staff member to PostHog. The distinct id is the Supabase Auth user id;
 * the email is a person property only. Sign-in is a server action plus redirect, so the first
 * admin page is where the browser learns who this is. Re-identifying the same id is a no-op.
 */
export function AdminIdentity({ id, email }: { id: string; email: string }) {
  useEffect(() => {
    posthog.identify(id, { ...(email ? { email } : {}), user_type: "admin" });
  }, [id, email]);
  return null;
}

/** Sign-out form that also clears the PostHog identity in the browser. */
export function AdminSignOutForm({ children }: { children: React.ReactNode }) {
  return (
    <form action={adminLogout} onSubmit={() => posthog.reset()}>
      {children}
    </form>
  );
}

/** Submit button that shows the pending state of its own form. */
export function Submit({
  children,
  pending: pendingLabel,
  variant = "dark",
  className = "",
  confirm,
}: {
  children: React.ReactNode;
  pending?: string;
  variant?: "dark" | "ghost" | "danger" | "link";
  className?: string;
  /** Asks before submitting. */
  confirm?: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    dark: "pt-adm-btn bg-ink text-paper hover:bg-accent",
    ghost: "pt-adm-btn border border-line bg-white hover:border-ink",
    danger: "pt-adm-btn bg-[#c4362b] text-white hover:bg-[#a52c23]",
    link: "min-h-9 px-1 text-[13px] text-muted underline-offset-4 hover:text-ink hover:underline",
  }[variant];
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${styles} ${className}`}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {pending && pendingLabel ? pendingLabel : children}
      {pending && <span className="pt-spinner pt-spinner-ink" aria-hidden />}
    </button>
  );
}

/** Range + number for a 0–100 value, kept in step. */
export function ProgressField({ name, defaultValue, label }: { name: string; defaultValue: number; label: string }) {
  const [v, setV] = useState(defaultValue);
  return (
    <label className={labelCls}>
      <span className="flex justify-between">
        {label} <span className="font-mono text-ink tabular-nums">{v}%</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        name={name}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="pt-range"
        style={{ "--v": `${v}%` } as React.CSSProperties}
      />
    </label>
  );
}

function CopyButton({ text, label = UI.copy }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="pt-adm-btn border border-line bg-white px-3 hover:border-ink"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? UI.copied : label}
    </button>
  );
}

/** The one time a password is shown: copy it now or reset it later. */
function Credentials({ c, lang, openHref }: { c: NonNullable<CredentialsState["credentials"]>; lang: Locale; openHref?: string }) {
  const url = typeof window === "undefined" ? "" : `${window.location.origin}${localePath(lang, "/portal")}`;
  const all = `${UI.portalUrl}: ${url}\n${UI.codename}: ${c.codename}\n${UI.password}: ${c.password}`;
  return (
    <div className="pt-cred flex flex-col gap-4 border border-accent bg-[#fdf1ef] p-5" role="status">
      <div className="flex flex-col gap-1">
        <p className="text-[15px] font-medium">{UI.credentialsTitle}</p>
        <p className="text-[13px] text-muted">{UI.credentialsNote}</p>
      </div>
      <dl className="flex flex-col gap-2">
        {[
          [UI.portalUrl, url],
          [UI.codename, c.codename],
          [UI.password, c.password],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center gap-3 bg-white px-3 py-2">
            <dt className="w-24 shrink-0 text-[12px] text-muted">{k}</dt>
            <dd className="min-w-0 flex-1 truncate font-mono text-[14px]">{v}</dd>
            <CopyButton text={v} />
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={all} label={UI.copyAll} />
        {openHref && (
          <Link href={openHref} className="pt-adm-btn bg-ink text-paper hover:bg-accent">
            {UI.openProject} →
          </Link>
        )}
      </div>
    </div>
  );
}

export function AdminLoginForm({ lang }: { lang: Locale }) {
  const [state, action] = useActionState<AdminLoginState, FormData>(adminLogin, {});
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="lang" value={lang} />
      <label className={labelCls}>
        {UI.email}
        <input name="email" type="email" autoComplete="username" className={field} defaultValue={state.email} required />
      </label>
      <label className={labelCls}>
        {UI.password}
        <input name="password" type="password" autoComplete="current-password" className={field} required />
      </label>
      {state.error && (
        <p className="pt-error border-l-2 border-[#c4362b] bg-[#fdf1f0] px-3 py-2.5 text-[13px] text-[#c4362b]" role="alert">
          {UI.loginErrors[state.error]}
        </p>
      )}
      <Submit pending={UI.signingIn} className="mt-2 w-full justify-between">
        {UI.signInButton}
      </Submit>
    </form>
  );
}

export function CreateProjectForm({ lang, today }: { lang: Locale; today: string }) {
  const [state, action] = useActionState<CredentialsState, FormData>(createProjectAction, {});
  return (
    <div className="flex flex-col gap-5">
      {state.credentials && (
        <Credentials
          key={state.credentials.password}
          c={state.credentials}
          lang={lang}
          openHref={localePath(lang, `/portal/admin/${state.credentials.projectId}`)}
        />
      )}
      <form action={action} className="grid grid-cols-2 gap-3">
        <label className={`${labelCls} col-span-2`}>
          {UI.name}
          <input name="name" className={field} required maxLength={200} />
        </label>
        <label className={labelCls}>
          {UI.clientName}
          <input name="clientName" className={field} maxLength={200} />
        </label>
        <label className={labelCls}>
          {UI.pmName}
          <input name="pmName" className={field} maxLength={100} />
        </label>
        <label className={labelCls}>
          {UI.startedOn}
          <input name="startedOn" type="date" className={field} defaultValue={today} />
        </label>
        <label className={labelCls}>
          {UI.launchOn}
          <input name="launchOn" type="date" className={field} />
        </label>
        <label className={`${labelCls} col-span-2`}>
          {UI.projectLocale}
          <select name="projectLocale" className={field} defaultValue="kr">
            <option value="kr">{UI.localeKr}</option>
            <option value="en">{UI.localeEn}</option>
          </select>
        </label>
        {state.error && <p className="col-span-2 text-[13px] text-[#c4362b]" role="alert">{state.error}</p>}
        <Submit pending={UI.creating} className="col-span-2 mt-1 justify-between">
          {UI.create} <span aria-hidden>→</span>
        </Submit>
      </form>
    </div>
  );
}

export function ResetPasswordForm({ lang, projectId, codename }: { lang: Locale; projectId: string; codename: string }) {
  const [state, action] = useActionState<CredentialsState, FormData>(resetPasswordAction, {});
  return (
    <div className="flex flex-col gap-3">
      <form action={action}>
        <input type="hidden" name="projectId" value={projectId} />
        <input type="hidden" name="codename" value={codename} />
        <Submit variant="ghost" pending={UI.resetting} confirm={UI.resetConfirm}>
          {UI.resetPassword}
        </Submit>
      </form>
      {state.error && <p className="text-[13px] text-[#c4362b]">{state.error}</p>}
      {state.credentials && <Credentials key={state.credentials.password} c={state.credentials} lang={lang} />}
    </div>
  );
}
