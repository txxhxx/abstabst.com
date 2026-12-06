import type { Metadata } from "next";
import { Wordmark } from "@/components/brand";
import { getI18n } from "@/dictionaries";
import { AdminLoginForm } from "../ui";
import { UI } from "../copy";

export const metadata: Metadata = {
  title: UI.signIn,
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const { locale } = await getI18n();
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-paper px-5 py-12 text-ink">
      <div className="pt-card flex w-full max-w-[400px] flex-col gap-8" data-enter>
        <div className="flex flex-col gap-3">
          <Wordmark title="ABX Studio" className="w-[80px]" />
          <h1 className="text-[26px] leading-tight tracking-[-0.03em]">{UI.signIn}</h1>
          <p className="text-[14px] leading-relaxed text-muted">{UI.signInLead}</p>
        </div>
        <AdminLoginForm lang={locale} />
      </div>
    </main>
  );
}
