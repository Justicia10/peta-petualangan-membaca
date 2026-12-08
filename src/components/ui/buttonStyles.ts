import { cn } from "../../utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "honey" | "mission" | "ocean" | "grape";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-button font-extrabold select-none " +
  "transition-[transform,translate,scale,box-shadow,filter] duration-150 ease-out hover:-translate-y-0.5 hover:brightness-105 " +
  "active:translate-y-[3px] active:shadow-none disabled:opacity-55 disabled:hover:translate-y-0 disabled:active:translate-y-0 " +
  "focus-visible:outline-4 focus-visible:outline-dashed focus-visible:outline-offset-4 focus-visible:outline-info";

/** Tombol bergaya permen: warna cerah + bayangan bawah agar terasa "bisa ditekan". */
const variants: Record<ButtonVariant, string> = {
  primary: "bg-leaf-dark text-white shadow-[0_5px_0_#1b5e2a]",
  mission: "bg-orange-dark text-white shadow-[0_5px_0_#9c3408]",
  ocean: "bg-ocean-dark text-white shadow-[0_5px_0_#114a80]",
  grape: "bg-grape-dark text-white shadow-[0_5px_0_#45289c]",
  danger: "bg-berry-dark text-white shadow-[0_5px_0_#8a1640]",
  honey: "bg-sun text-text shadow-[0_5px_0_#d9a400]",
  secondary: "bg-surface text-text border-[3px] border-ocean/40 shadow-[0_5px_0_rgba(25,113,194,0.25)] hover:border-ocean",
  ghost: "bg-surface/70 text-text hover:bg-surface",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[18px]",
  lg: "min-h-14 px-7 text-[21px]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra?: string) {
  return cn(base, variants[variant], sizes[size], extra);
}
