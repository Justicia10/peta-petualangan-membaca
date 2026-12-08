import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: "md" | "lg";
  /** Warna aksen bar atas sesuai wilayah pos. */
  accent?: "coral" | "forest" | "sky" | "lavender" | "honey";
  closeLabel?: string;
}

const accents = {
  coral: "bg-coral",
  forest: "bg-sage",
  sky: "bg-sky",
  lavender: "bg-lavender",
  honey: "bg-honey",
};

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Pop-up yang aksesibel: fokus terjebak di dalam, Escape menutup, fokus kembali saat ditutup. */
export function Modal({
  open,
  title,
  onClose,
  children,
  footer,
  size = "md",
  accent = "honey",
  closeLabel = "Tutup",
}: ModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("[data-autofocus]") ?? panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      <div className="absolute inset-0 bg-text/60 backdrop-blur-[2px] animate-fade-in" aria-hidden="true" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-full w-full flex-col overflow-hidden rounded-popup bg-surface shadow-popup animate-pop-in",
          size === "lg" ? "max-w-[860px]" : "max-w-[560px]",
        )}
      >
        <div className={cn("h-3 w-full shrink-0", accents[accent])} aria-hidden="true" />
        <div className="flex items-start justify-between gap-4 px-7 pt-4">
          <h2 id={titleId} className="text-h3 font-extrabold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-button px-3 text-[16px] font-bold text-muted hover:bg-sand/60"
          >
            <X aria-hidden="true" size={20} />
            {closeLabel}
          </button>
        </div>
        <div className="overflow-y-auto px-7 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-3 border-t border-border px-7 py-3">{footer}</div>}
      </div>
    </div>,
    // Dirender di dalam panggung agar ikut terskala dan selalu muat di layar.
    document.getElementById("stage-root") ?? document.body,
  );
}
