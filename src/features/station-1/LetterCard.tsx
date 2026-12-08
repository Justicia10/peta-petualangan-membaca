import { Volume2 } from "lucide-react";
import type { LetterItem } from "../../types/content";
import { cn } from "../../utils/cn";

const CARD_COLORS = [
  "bg-[#ff8787] border-[#e03131]",
  "bg-[#ffa94d] border-[#e8590c]",
  "bg-[#ffd43b] border-[#f08c00]",
  "bg-[#69db7c] border-[#2b8a3e]",
  "bg-[#74c0fc] border-[#1971c2]",
  "bg-[#b197fc] border-[#6741d9]",
  "bg-[#f783ac] border-[#c2255c]",
];

interface LetterCardProps {
  item: LetterItem;
  selected: boolean;
  colorIndex: number;
  onSelect: () => void;
  size?: "md" | "lg";
}

/** Kartu huruf warna-warni bersuara: klik untuk menyorot dan mendengar pelafalan. */
export function LetterCard({ item, selected, colorIndex, onSelect, size = "lg" }: LetterCardProps) {
  return (
    <button
      type="button"
      data-sfx="none"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Kartu huruf ${item.character}`}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-[22px] border-b-[6px] font-black text-text shadow-card transition-transform duration-150 hover:-translate-y-1 active:translate-y-0.5",
        size === "lg" ? "h-[92px] min-w-[86px] px-3 text-[54px]" : "h-[64px] min-w-[60px] px-2 text-[36px]",
        CARD_COLORS[colorIndex % CARD_COLORS.length],
        selected && "-translate-y-1 ring-[5px] ring-night ring-offset-2",
      )}
    >
      <span className="leading-none [text-shadow:0_2px_0_rgba(255,255,255,0.5)]">{item.character}</span>
      {item.audioSrc && (
        <Volume2 size={16} aria-hidden="true" className="absolute right-1.5 top-1.5 opacity-70" />
      )}
    </button>
  );
}
