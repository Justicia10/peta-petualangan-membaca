import { cn } from "../../utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "honey";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-button font-extrabold select-none " +
  "transition-[transform,box-shadow,background-color] duration-150 ease-out " +
  "active:translate-y-[2px] active:shadow-none disabled:opacity-55 disabled:active:translate-y-0 " +
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-info";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-forest text-white shadow-press hover:bg-forest-dark",
  secondary: "bg-surface text-text border-2 border-sand shadow-press hover:border-sage hover:bg-white",
  ghost: "bg-transparent text-text hover:bg-sand/60",
  danger: "bg-error text-white shadow-press hover:brightness-95",
  honey: "bg-honey text-text shadow-press hover:brightness-[1.03]",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[18px]",
  lg: "min-h-14 px-7 text-[20px]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra?: string) {
  return cn(base, variants[variant], sizes[size], extra);
}

