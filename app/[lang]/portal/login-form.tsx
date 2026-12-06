"use client";

import { useActionState } from "react";
import { ArrowRight } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { login, type LoginState } from "./actions";

type Labels = {
  codename: string;
  codenamePlaceholder: string;
  password: string;
  submit: string;
  submitting: string;
  errors: { codename: string; password: string; invalid: string; limited: string; server: string };
};

const field =
  "w-full border border-line bg-white px-4 py-3.5 text-base text-ink transition-[border-color,box-shadow] placeholder:text-subtle hover:border-line-strong focus:border-ink focus:shadow-[0_0_0_3px_rgb(58_91_255/.15)] focus:outline-none aria-invalid:border-[#c4362b]";
const label = "text-[13px] tracking-[0.02em] text-muted";
const err = "pt-error text-[13px] text-[#c4362b]";

export function LoginForm({ lang, t }: { lang: Locale; t: Labels }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const codenameError = state.error === "codename";
  const passwordError = state.error === "password" || state.error === "invalid";

  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <div className="flex flex-col gap-2">
        <label htmlFor="codename" className={label}>
          {t.codename}
        </label>
        <input
          id="codename"
          name="codename"
          className={`${field} font-mono uppercase tracking-[0.08em] placeholder:normal-case placeholder:tracking-normal`}
          placeholder={t.codenamePlaceholder}
          defaultValue={state.codename}
          autoComplete="username"
          autoCapitalize="characters"
          spellCheck={false}
          required
          aria-invalid={codenameError || undefined}
          aria-describedby={codenameError ? "codename-error" : undefined}
        />
        {codenameError && (
          <p id="codename-error" className={err} role="alert">
            {t.errors.codename}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className={label}>
          {t.password}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className={field}
          autoComplete="current-password"
          required
          aria-invalid={passwordError || undefined}
          aria-describedby={passwordError ? "password-error" : undefined}
        />
        {passwordError && (
          <p id="password-error" className={err} role="alert">
            {state.error === "invalid" ? t.errors.invalid : t.errors.password}
          </p>
        )}
      </div>
      {(state.error === "limited" || state.error === "server") && (
        <p className={`${err} border-l-2 border-[#c4362b] bg-[#fdf1f0] px-3 py-2.5`} role="alert">
          {t.errors[state.error]}
        </p>
      )}
      <button type="submit" className="pt-btn mt-2" disabled={pending}>
        <span>{pending ? t.submitting : t.submit}</span>
        {pending ? <span className="pt-spinner" aria-hidden /> : <ArrowRight />}
      </button>
    </form>
  );
}
