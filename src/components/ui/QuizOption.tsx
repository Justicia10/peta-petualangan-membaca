import { Check, X } from "lucide-react";
import { cn } from "../../utils/cn";

/** Warna-warni pilihan jawaban agar ceria; status tetap ditandai ikon + teks. */
const OPTION_COLORS = [
  "border-ocean bg-skylight hover:bg-[#bfe0ff]",
  "border-orange bg-peach hover:bg-[#ffd3bb]",
  "border-leaf bg-mist hover:bg-[#bdf2c6]",
  "border-grape bg-lilac hover:bg-[#e0d2ff]",
];

interface QuizOptionProps {
  label: string;
  state: "idle" | "correct" | "incorrect" | "dimmed" | "selected";
  colorIndex?: number;
  disabled?: boolean;
  large?: boolean;
  className?: string;
  onSelect: () => void;
}

/** Pilihan jawaban besar. Status ditunjukkan dengan ikon + teks, bukan warna saja. */
export function QuizOption({ label, state, colorIndex = 0, disabled, large = false, className, onSelect }: QuizOptionProps) {
  return (
    <button
      type="button"
      data-sfx="none"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={state === "selected" ? true : undefined}
      aria-label={
        state === "correct" ? `${label}, jawaban benar` : state === "incorrect" ? `${label}, belum tepat` : label
      }
      className={cn(
        "relative flex min-h-16 min-w-24 items-center justify-center gap-2 rounded-card border-[3px] px-5 py-3 font-extrabold shadow-[0_4px_0_rgba(29,58,110,0.18)] transition-transform duration-150",
        large ? "text-[44px] leading-none" : "text-[21px]",
        (state === "idle" || state === "selected") && OPTION_COLORS[colorIndex % OPTION_COLORS.length],
        state === "idle" && "hover:-translate-y-1",
        state === "selected" && "-translate-y-1 ring-4 ring-sun ring-offset-2",
        state === "correct" && "border-success bg-[#b2f2bb]",
        state === "incorrect" && "border-warning bg-[#ffe066]",
        state === "dimmed" && "border-sand bg-surface opacity-55",
        className,
      )}
    >
      {state === "correct" && <Check size={28} strokeWidth={3} aria-hidden="true" className="text-success" />}
      {state === "incorrect" && <X size={28} strokeWidth={3} aria-hidden="true" className="text-warning" />}
      {state === "selected" && <Check size={24} strokeWidth={3} aria-hidden="true" className="text-text" />}
      <span>{label}</span>
    </button>
  );
}
