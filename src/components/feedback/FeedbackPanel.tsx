import { Lightbulb, PartyPopper, Star } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../utils/cn";

interface FeedbackPanelProps {
  kind: "correct" | "incorrect" | "info";
  message: string;
  hint?: string;
  children?: ReactNode;
  className?: string;
}

/** Umpan balik ramah: benar = apresiasi + bintang; keliru = petunjuk + ajakan mencoba lagi. */
export function FeedbackPanel({ kind, message, hint, children, className }: FeedbackPanelProps) {
  const isCorrect = kind === "correct";
  const isInfo = kind === "info";
  const ref = useRef<HTMLDivElement>(null);

  // Pastikan umpan balik & tombol lanjutannya terlihat tanpa harus menggulir manual.
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView?.({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [kind, message]);

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-start gap-4 rounded-card border-2 p-5 animate-fade-in",
        isCorrect && "border-success/50 bg-mist",
        kind === "incorrect" && "border-warning/40 bg-honey/35",
        isInfo && "border-info/40 bg-skylight",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-full",
          isCorrect ? "bg-success text-white animate-star" : isInfo ? "bg-info text-white" : "bg-honey text-[#7a5222]",
        )}
      >
        {isCorrect ? <Star size={26} fill="currentColor" /> : isInfo ? <PartyPopper size={24} /> : <Lightbulb size={26} />}
      </span>
      <div className="flex-1">
        <p className="text-[15px] font-extrabold uppercase tracking-wide text-muted">
          {isCorrect ? "Benar!" : isInfo ? "Pesan untuk kalian" : "Coba lagi"}
        </p>
        <p className="text-body font-bold">{message}</p>
        {hint && (
          <p className="mt-1 text-[18px]">
            <span className="font-bold">Petunjuk: </span>
            {hint}
          </p>
        )}
        {children && <div className="mt-3 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}
