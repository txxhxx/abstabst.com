import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { localePath, type Locale } from "@/lib/i18n";
import type { Admin } from "@/lib/portal/admin-auth";
import { UI } from "./copy";
import { AdminIdentity, AdminSignOutForm } from "./ui";

/** Admin chrome: app bar with the signed-in staff member and sign-out. */
export function AdminShell({ lang, admin, children }: { lang: Locale; admin: Admin; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur-md">
        <div className="page-x-tight flex min-h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href={localePath(lang, "/portal/admin")}
              aria-label="ABX Studio"
              className="py-2 transition-opacity hover:opacity-70"
            >
              <Wordmark className="w-[80px]" />
            </Link>
            <span className="h-5 w-px bg-line" />
            <span className="text-[14px] text-muted">{UI.console}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-muted max-tab:hidden">{admin.email}</span>
            <AdminIdentity id={admin.id} email={admin.email} />
            <AdminSignOutForm>
              <input type="hidden" name="lang" value={lang} />
              <button type="submit" className="pt-ghost">
                {UI.signOut}
              </button>
            </AdminSignOutForm>
          </div>
        </div>
      </header>
      <main className="page-x-tight py-6 max-tab:py-4">{children}</main>
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div className="min-h-dvh w-full bg-paper" aria-busy>
      <div className="h-16 border-b border-line bg-white" />
      <div className="page-x-tight grid gap-4 py-6">
        <div className="pt-skel h-[120px]" />
        <div className="pt-skel h-[480px]" />
      </div>
    </div>
  );
}
