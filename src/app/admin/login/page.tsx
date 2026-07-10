import { LockKeyhole, Mail } from "lucide-react";
import Link from "next/link";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";

export default function LoginPage() {
  return (
    <PageBackdrop>
      <SectionShell className="grid min-h-[76vh] place-items-center">
        <GlassPanel className="w-full max-w-md p-6">
          <div className="text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-3xl bg-ink text-white dark:bg-white dark:text-ink">
              <LockKeyhole className="size-6" />
            </div>
            <h1 className="mt-5 text-3xl font-semibold">Snowy CRM Login</h1>
            <p className="mt-2 text-sm text-ink/60 dark:text-white/60">
              Supabase Auth email/password, secure sessions, password reset, and RBAC-ready routing.
            </p>
          </div>

          <form className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold">Email</span>
              <span className="mt-2 flex items-center gap-3 rounded-2xl bg-white/65 px-4 dark:bg-white/10">
                <Mail className="size-4 text-ink/45 dark:text-white/45" />
                <input className="h-12 flex-1 bg-transparent outline-none" placeholder="admin@rescafe.com" type="email" />
              </span>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Password</span>
              <span className="mt-2 flex items-center gap-3 rounded-2xl bg-white/65 px-4 dark:bg-white/10">
                <LockKeyhole className="size-4 text-ink/45 dark:text-white/45" />
                <input className="h-12 flex-1 bg-transparent outline-none" placeholder="••••••••" type="password" />
              </span>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="size-4 rounded" />
                Remember me
              </label>
              <a href="#" className="font-semibold">Reset password</a>
            </div>
            <Link href="/admin" className="block">
              <Button className="w-full">Sign in securely</Button>
            </Link>
          </form>
        </GlassPanel>
      </SectionShell>
    </PageBackdrop>
  );
}
