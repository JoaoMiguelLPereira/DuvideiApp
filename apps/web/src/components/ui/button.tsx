import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "obsidian"
  | "accent"
  | "secondary"
  | "ghost"
  | "danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-bold transition-[background-color,color,transform,box-shadow,border-width] duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "fokar-3d fokar-primary fokar-edge-brand bg-brand-600 text-white hover:bg-brand-700",
  obsidian: "fokar-3d fokar-edge-ink bg-ink-900 text-ink-50 hover:bg-ink-800",
  accent: "fokar-3d fokar-edge-accent bg-accent-500 text-white hover:bg-accent-600",
  secondary:
    "fokar-3d fokar-edge-soft bg-surface text-ink-800 ring-2 ring-inset ring-ink-200 hover:bg-ink-50",
  // sem 3D: é o botão discreto, que não chama atenção
  ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
  danger: "fokar-3d fokar-edge-danger bg-red-600 text-white hover:bg-red-700",
};

const sizes: Record<ButtonSize, string> = {
  xs: "fokar-3d-thin h-8 px-2.5 text-xs sm:h-7 sm:px-2",
  sm: "h-10 px-3.5 text-sm sm:h-9 sm:px-3.5",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      {...props}
    />
  );
}
