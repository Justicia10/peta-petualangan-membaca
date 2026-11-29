import { BookOpenText, ChevronRight } from "lucide-react";
import { useCurrentReader, useSession } from "../../hooks/useSession";
import { cn } from "../../utils/cn";

/** Menampilkan giliran membaca dan tombol "Giliran Berikutnya". */
export function ReaderTurn({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { nextReader } = useSession();
  const reader = useCurrentReader();
  if (!reader) return null;
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-button border-2 border-honey bg-honey/30 py-1 pl-3 pr-1",
        className,
      )}
    >
      <BookOpenText size={20} aria-hidden="true" className="shrink-0" />
      <p className="text-[16px] leading-tight" aria-live="polite">
        <span className="font-semibold">Giliran membaca: </span>
        <strong className="text-[18px]">{reader}</strong>
      </p>
      <button
        type="button"
        onClick={nextReader}
        className="inline-flex min-h-10 items-center gap-1 rounded-[12px] bg-surface px-3 text-[15px] font-extrabold hover:bg-white"
      >
        {compact ? "Berikutnya" : "Giliran Berikutnya"}
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
