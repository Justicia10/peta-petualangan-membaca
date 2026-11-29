import { cn } from "../../utils/cn";

interface SyllableBlockProps {
  syllable: string;
  used?: boolean;
  disabled?: boolean;
  onSelect: () => void;
  label?: string;
}

/** Balok suku kata (click-to-select). */
export function SyllableBlock({ syllable, used = false, disabled, onSelect, label }: SyllableBlockProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled || used}
      aria-label={label ?? `Suku kata ${syllable}`}
      className={cn(
        "min-h-16 min-w-24 rounded-card border-b-[6px] px-5 text-[34px] font-extrabold leading-none shadow-card transition-transform duration-150",
        used
          ? "border-sand bg-sand/50 text-muted opacity-60"
          : "border-[#c9a24a] bg-honey hover:-translate-y-1 active:translate-y-0.5 active:border-b-2",
      )}
    >
      {syllable}
    </button>
  );
}
