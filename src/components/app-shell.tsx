"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChefHat,
  LayoutDashboard,
  MonitorSmartphone,
  ReceiptText,
  ShoppingBag,
  Snowflake
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/order", label: "Order", icon: ShoppingBag },
  { href: "/pos", label: "POS", icon: ReceiptText },
  { href: "/kitchen", label: "KDS", icon: ChefHat },
  { href: "/admin", label: "Snowy CRM", icon: Snowflake }
] as const;

export function FloatingNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-3 bottom-4 z-50 mx-auto flex max-w-3xl items-center justify-between rounded-full border border-white/45 bg-white/68 p-2 shadow-glass backdrop-blur-glass dark:border-white/10 dark:bg-ink/72 md:top-4 md:bottom-auto"
      aria-label="Primary"
    >
      <Link href="/" className="flex items-center gap-2 rounded-full px-3 py-2 font-semibold">
        <span className="grid size-8 place-items-center rounded-full bg-ink text-xs text-white dark:bg-white dark:text-ink">
          R
        </span>
        <span className="hidden sm:inline">REScafe</span>
      </Link>
      <div className="flex items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group grid min-h-11 min-w-11 place-items-center rounded-full px-3 text-sm font-medium transition sm:flex sm:gap-2",
                active
                  ? "bg-ink text-white dark:bg-white dark:text-ink"
                  : "text-ink/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10"
              )}
              aria-label={item.label}
              title={item.label}
            >
              <Icon className="size-4" aria-hidden />
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function PageBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-mist text-ink selection:bg-aurora dark:bg-[#090A0F] dark:text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(184,242,230,.5),transparent_28%),radial-gradient(circle_at_76%_18%,rgba(255,209,102,.34),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(255,122,122,.26),transparent_35%)] dark:opacity-60" />
      <FloatingNav />
      <main className="pb-28 pt-4 md:pt-24">{children}</main>
    </div>
  );
}
