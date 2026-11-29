import { Check } from "lucide-react";
import type { LetterItem } from "../../types/content";
import { cn } from "../../utils/cn";

interface LetterCardProps {
  item: LetterItem;
  selected: boolean;
  opened: boolean;
  onSelect: () => void;
  size?: "md" | "lg";
}

/** Kartu huruf: klik untuk menyorot dan (jika ada) mendengar pelafalan. */
export function LetterCard({ item, selected, opened, onSelect, size = "lg" }: LetterCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Kartu huruf ${item.character}${opened ? ", sudah dibuka" : ""}`}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-card border-[3px] bg-surface font-extrabold shadow-card transition-transform duration-150 hover:-translate-y-1",
        size === "lg" ? "h-[104px] min-w-[96px] px-3 text-[60px]" : "h-[72px] min-w-[64px] px-2 text-[38px]",
        selected ? "-translate-y-1 border-[#c8735c] bg-peach ring-4 ring-coral/60" : "border-sand hover:border-coral",
      )}
    >
      <span className="leading-none">{item.character}</span>
      {opened && (
        <span className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-success text-white">
          <Check size={16} aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
