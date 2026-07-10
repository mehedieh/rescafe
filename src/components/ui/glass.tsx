import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassPanel({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-white/45 bg-white/58 shadow-glass backdrop-blur-glass",
        "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-white/80",
        "dark:border-white/10 dark:bg-white/[0.075] dark:before:bg-white/20",
        className
      )}
      {...props}
    />
  );
}

export function SectionShell({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded-2xl bg-[linear-gradient(110deg,rgba(255,255,255,.34),rgba(255,255,255,.72),rgba(255,255,255,.34))] bg-[length:200%_100%] dark:bg-[linear-gradient(110deg,rgba(255,255,255,.05),rgba(255,255,255,.14),rgba(255,255,255,.05))]",
        className
      )}
    />
  );
}
