import type { Metadata } from "next";
import Link from "next/link";
import { Starfield, Wordmark } from "@/components/brand";
import { getI18n } from "@/dictionaries";
import { CONTACT_EMAIL } from "@/components/site-nav";
import { pageMetadata } from "@/lib/seo";
import { STAGE_IDS } from "@/lib/portal/stages";
import { LoginForm } from "./login-form";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    ...pageMetadata({
      locale,
      t,
      path: "/portal",
      title: t.portal.metaTitle,
      description: t.portal.metaDescription,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function PortalLoginPage() {
  const { locale, t, href } = await getI18n();
  const p = t.portal;

  return (
    <main className="grid min-h-dvh w-full grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] bg-paper text-ink max-tab:grid-cols-1">
      {/* Brand side: what the portal tracks, drawn as the stage rail */}
      <section className="relative flex flex-col justify-between gap-12 overflow-hidden bg-space px-[clamp(20px,5vw,72px)] py-10 text-paper max-tab:gap-8 max-tab:pb-12">
        <Starfield count={90} seed={11} className="opacity-70" />
        <div className="pt-glow" aria-hidden />
        <Link
          href={href("/")}
          aria-label="ABX Studio"
          className="relative z-10 self-start py-2 transition-opacity hover:opacity-80"
        >
          <Wordmark className="w-[96px]" />
        </Link>

        <div className="relative z-10 flex max-w-[560px] flex-col gap-5" data-enter>
          <h1 className="text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-bold tracking-[-0.03em] text-balance">
            {p.title}
          </h1>
          <p className="max-w-[460px] text-[16px] leading-[1.6] text-subtle text-pretty">{p.lead}</p>
        </div>

        <ol className="pt-rail relative z-10 grid max-w-[560px] grid-cols-3 gap-x-6 gap-y-5 max-tab:hidden" aria-hidden>
          {STAGE_IDS.map((id, i) => (
            <li key={id} className="pt-rail-item" style={{ "--i": i } as React.CSSProperties}>
              <span className="pt-rail-dot" />
              <span className="font-mono text-[11px] text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[14px] text-paper/90">{p.stages[id]}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Sign-in */}
      <section className="flex flex-col justify-center px-[clamp(20px,6vw,96px)] py-14">
        <div className="mx-auto flex w-full max-w-[420px] flex-col gap-10" data-enter style={{ animationDelay: "120ms" }}>
          <LoginForm
            lang={locale}
            t={{
              codename: p.codename,
              codenamePlaceholder: p.codenamePlaceholder,
              password: p.password,
              submit: p.submit,
              submitting: p.submitting,
              errors: p.errors,
            }}
          />
          <div className="flex flex-col gap-3 border-t border-line pt-6 text-[14px] text-muted">
            <p>
              {p.help}{" "}
              <a className="pt-underline text-ink" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <Link href={href("/")} className="pt-underline self-start text-ink">
              {p.backToSite}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
