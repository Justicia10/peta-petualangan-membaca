import { Check, X } from "lucide-react";
import { cn } from "../../utils/cn";

interface QuizOptionProps {
  label: string;
  state: "idle" | "correct" | "incorrect" | "dimmed";
  disabled?: boolean;
  large?: boolean;
  onSelect: () => void;
}

/** Pilihan jawaban besar. Status ditunjukkan dengan ikon + teks, bukan warna saja. */
export function QuizOption({ label, state, disabled, large = false, onSelect }: QuizOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-label={
        state === "correct" ? `${label}, jawaban benar` : state === "incorrect" ? `${label}, belum tepat` : label
      }
      className={cn(
        "relative flex min-h-16 items-center justify-center gap-2 rounded-card border-[3px] px-5 py-3 font-extrabold shadow-card transition-transform duration-150",
        large ? "text-[40px] leading-none" : "text-[22px]",
        state === "idle" && "border-sand bg-surface hover:-translate-y-0.5 hover:border-info",
        state === "correct" && "border-success bg-mist",
        state === "incorrect" && "border-warning bg-honey/40",
        state === "dimmed" && "border-sand bg-surface opacity-60",
        disabled && state === "idle" && "opacity-60",
      )}
    >
      {state === "correct" && <Check size={26} aria-hidden="true" className="text-success" />}
      {state === "incorrect" && <X size={26} aria-hidden="true" className="text-warning" />}
      <span>{label}</span>
    </button>
  );
}
