import { cn } from "../../utils/cn";

interface ProgressIndicatorProps {
  value: number;
  max: number;
  label: string;
  /** Teks yang terlihat di atas bilah (mis. "Pos selesai"). */
  caption?: string;
  tone?: "forest" | "coral" | "sky" | "lavender";
  className?: string;
}

const tones = {
  forest: "bg-forest",
  coral: "bg-[#d9816a]",
  sky: "bg-info",
  lavender: "bg-[#8f78b8]",
};

export function ProgressIndicator({ value, max, label, caption, tone = "forest", className }: ProgressIndicatorProps) {
  const percent = max === 0 ? 0 : Math.round((Math.min(value, max) / max) * 100);
  const bar = (
    <div className={cn("flex items-center gap-3", !caption && className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className="h-3.5 flex-1 overflow-hidden rounded-full border border-sand bg-surface"
      >
        <div className={cn("h-full rounded-full transition-[width] duration-300", tones[tone])} style={{ width: `${percent}%` }} />
      </div>
      <span className="shrink-0 text-[16px] font-bold text-muted">
        {value}/{max}
      </span>
    </div>
  );
  if (!caption) return bar;
  return (
    <div className={cn("rounded-card bg-surface/90 px-4 py-2.5 shadow-card", className)}>
      <p className="mb-1 text-[16px] font-extrabold">{caption}</p>
      {bar}
    </div>
  );
}
