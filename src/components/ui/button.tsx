import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-ink text-white shadow-lg shadow-ink/20 hover:-translate-y-0.5 dark:bg-white dark:text-ink",
    secondary:
      "border border-white/55 bg-white/58 text-ink shadow-sm backdrop-blur-xl hover:bg-white/80 dark:border-white/10 dark:bg-white/10 dark:text-white",
    ghost: "text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10",
    danger: "bg-coral text-white shadow-lg shadow-coral/25"
  };

  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
