import { cn } from "../../utils/cn";

const BLOCK_COLORS = [
  "bg-[#ffd43b] border-[#f08c00]",
  "bg-[#74c0fc] border-[#1971c2]",
  "bg-[#ffa94d] border-[#d9480f]",
  "bg-[#b197fc] border-[#6741d9]",
];

interface SyllableBlockProps {
  syllable: string;
  colorIndex?: number;
  used?: boolean;
  disabled?: boolean;
  onSelect: () => void;
  label?: string;
}

/** Balok suku kata warna-warni (click-to-select). */
export function SyllableBlock({ syllable, colorIndex = 0, used = false, disabled, onSelect, label }: SyllableBlockProps) {
  return (
    <button
      type="button"
      data-sfx="none"
      onClick={onSelect}
      disabled={disabled || used}
      aria-label={label ?? `Suku kata ${syllable}`}
      className={cn(
        "min-h-16 min-w-24 rounded-[20px] border-b-[6px] px-5 text-[34px] font-black leading-none shadow-card transition-transform duration-150",
        used
          ? "border-sand bg-sand/60 text-muted opacity-50"
          : cn(BLOCK_COLORS[colorIndex % BLOCK_COLORS.length], "hover:-translate-y-1 active:translate-y-0.5 active:border-b-2"),
      )}
    >
      {syllable}
    </button>
  );
}
