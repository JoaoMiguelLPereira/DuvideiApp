import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "brand" | "success" | "warning" | "danger";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-ink-100 text-ink-600",
  brand: "bg-brand-50 text-link-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-danger-700",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Alert({
  tone = "info",
  className,
  children,
}: {
  tone?: "info" | "error" | "success";
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    info: "bg-brand-50 text-link-800 ring-brand-100",
    error: "bg-red-50 text-danger-700 ring-red-100",
    success: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  } as const;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl px-4 py-3 text-sm ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}
