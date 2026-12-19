"use client";

import { useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import { useState } from "react";
import { offers } from "@/components/business";
import { ArrowRight } from "@/components/icons";
import { CONTACT_EMAIL } from "@/components/site-nav";
import type { Dictionary } from "@/dictionaries/en";

const field =
  "w-full border-0 border-b border-ink/40 bg-transparent py-3 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const label = "text-[13px] text-muted";

function Choice({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label
          key={o}
          className={`cursor-pointer border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
            value === o
              ? "border-ink bg-ink text-paper"
              : "border-ink/30 text-ink hover:border-ink"
          }`}
        >
          <input
            type="radio"
            name={name}
            value={o}
            checked={value === o}
            onChange={() => onChange(o)}
            className="sr-only"
          />
          {o}
        </label>
      ))}
    </div>
  );
}

/**
 * `?service=<offer slug>` preselects that service: offer pages link here with it.
 * `t.kinds` lists the offers in `offers` order, then "not sure".
 */
export function BriefFormFromQuery({ t }: { t: Dictionary["briefForm"] }) {
  const service = useSearchParams().get("service");
  const i = offers.findIndex((o) => o.slug === service);
  return <BriefForm key={i} t={t} initialKind={i >= 0 ? t.kinds[i] : ""} />;
}

/**
 * No backend yet: the request is composed into an email in the visitor's mail app.
 * Swap `onSubmit` for a Server Action when there is somewhere to store requests.
 */
export function BriefForm({ t, initialKind = "" }: { t: Dictionary["briefForm"]; initialKind?: string }) {
  const [kind, setKind] = useState(initialKind);
  const [stage, setStage] = useState("");
  const [budget, setBudget] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const m = t.mail;
    const subject = `${m.subject} — ${company || name}`;
    const body = [
      `${m.name}: ${name}`,
      `${m.company}: ${company || "—"}`,
      `${m.email}: ${data.get("email")}`,
      `${m.kind}: ${kind || "—"}`,
      `${m.stage}: ${stage || "—"}`,
      `${m.budget}: ${budget || "—"}`,
      `${m.timeline}: ${data.get("timeline") || "—"}`,
      "",
      String(data.get("about") ?? ""),
    ].join("\n");
    posthog.capture("brief_form_submitted", {
      service_kind: kind || null,
      project_stage: stage || null,
      budget: budget || null,
      has_company: Boolean(company),
      has_timeline: Boolean(data.get("timeline")),
    });
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-8">
        <label className="flex flex-col gap-1">
          <span className={label}>{t.name}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>{t.email}</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>{t.company}</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>{t.timeline}</span>
          <input name="timeline" placeholder={t.timelinePlaceholder} className={field} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>{t.kindLegend}</legend>
        <Choice name="kind" options={t.kinds} value={kind} onChange={setKind} />
      </fieldset>
      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>{t.stageLegend}</legend>
        <Choice name="stage" options={t.stages} value={stage} onChange={setStage} />
      </fieldset>
      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>{t.budgetLegend}</legend>
        <Choice name="budget" options={t.budgets} value={budget} onChange={setBudget} />
      </fieldset>

      <label className="flex flex-col gap-1">
        <span className={label}>{t.about}</span>
        <textarea
          name="about"
          required
          rows={5}
          placeholder={t.aboutPlaceholder}
          className={`${field} resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-dark cursor-pointer">
          {t.submit} <ArrowRight />
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {sent ? (
            <>
              {t.sentBefore}{" "}
              <a className="underline underline-offset-[3px]" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              {t.sentAfter}
            </>
          ) : (
            t.hint
          )}
        </p>
      </div>
    </form>
  );
}
