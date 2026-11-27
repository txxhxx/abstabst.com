"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { CONTACT_EMAIL } from "@/components/site-nav";

const kinds = ["Software", "Physical product", "Both", "Not sure yet"];
const stages = ["Just an idea", "Early design", "Something exists, needs rework", "Ready to build"];
const budgets = ["Under $25k", "$25k – $75k", "$75k – $150k", "$150k+", "Not sure"];

const field =
  "w-full border-0 border-b border-ink/40 bg-transparent py-3 text-base text-ink placeholder:text-subtle focus:border-ink focus:outline-none";
const label = "text-[13px] tracking-[0.04em] text-muted";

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
 * No backend yet: the brief is composed into an email in the visitor's mail app.
 * Swap `onSubmit` for a Server Action when there is somewhere to store briefs.
 */
export function BriefForm() {
  const [kind, setKind] = useState("");
  const [stage, setStage] = useState("");
  const [budget, setBudget] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const subject = `Project brief — ${company || name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "—"}`,
      `Email: ${data.get("email")}`,
      `What: ${kind || "—"}`,
      `Stage: ${stage || "—"}`,
      `Budget: ${budget || "—"}`,
      `Timeline: ${data.get("timeline") || "—"}`,
      "",
      String(data.get("about") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-8">
        <label className="flex flex-col gap-1">
          <span className={label}>Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Company (optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Timeline (optional)</span>
          <input name="timeline" placeholder="e.g. launch by spring" className={field} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>What are we making?</legend>
        <Choice name="kind" options={kinds} value={kind} onChange={setKind} />
      </fieldset>
      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>Where is it now?</legend>
        <Choice name="stage" options={stages} value={stage} onChange={setStage} />
      </fieldset>
      <fieldset className="flex flex-col gap-3">
        <legend className={`${label} pb-3`}>Budget range</legend>
        <Choice name="budget" options={budgets} value={budget} onChange={setBudget} />
      </fieldset>

      <label className="flex flex-col gap-1">
        <span className={label}>Tell us about it</span>
        <textarea
          name="about"
          required
          rows={5}
          placeholder="What is it, who is it for, and what feels too complicated right now?"
          className={`${field} resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-dark cursor-pointer">
          Send brief <ArrowRight />
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {sent ? (
            <>
              Your mail app should open with the brief filled in. If not, write to{" "}
              <a className="underline underline-offset-[3px]" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </>
          ) : (
            "Opens in your mail app. We reply within two working days."
          )}
        </p>
      </div>
    </form>
  );
}
