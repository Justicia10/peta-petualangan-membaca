import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { ImageOrPlaceholder } from "../../components/ui/ImagePlaceholder";
import type { VocabularyItem } from "../../types/content";

/** Kata sulit yang dapat diklik untuk membuka arti/gambar (popover ringan, bukan modal). */
export function VocabularyPopup({ item, text }: { item: VocabularyItem; text: string }) {
  const [open, setOpen] = useState(false);
  const popoverId = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={popoverId}
        onClick={() => setOpen(!open)}
        className="rounded-[8px] bg-honey/50 px-1 font-extrabold underline decoration-warning decoration-dotted decoration-[3px] underline-offset-4 hover:bg-honey"
      >
        {text}
        <span className="sr-only"> (kata sulit, klik untuk melihat arti)</span>
      </button>
      {open && (
        <span
          id={popoverId}
          role="dialog"
          aria-label={`Arti kata ${item.word}`}
          className="absolute left-0 top-full z-20 mt-2 flex w-[300px] flex-col gap-2 rounded-card border-2 border-honey bg-surface p-4 text-left text-[18px] font-normal leading-normal shadow-popup animate-pop-in"
        >
          <span className="flex items-center justify-between gap-2">
            <strong className="text-[22px]">{item.word}</strong>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-9 items-center gap-1 rounded-button px-2 text-[15px] font-bold text-muted hover:bg-sand/60"
            >
              <X size={16} aria-hidden="true" /> Tutup
            </button>
          </span>
          <ImageOrPlaceholder src={item.imageSrc} label={`Gambar ${item.word}`} className="h-24 w-full" />
          <span>{item.meaning}</span>
        </span>
      )}
    </span>
  );
}
