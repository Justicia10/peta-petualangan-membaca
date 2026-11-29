import { cn } from "../../utils/cn";

interface ProgressIndicatorProps {
  value: number;
  max: number;
  label: string;
  tone?: "forest" | "coral" | "sky" | "lavender";
  className?: string;
}

const tones = {
  forest: "bg-forest",
  coral: "bg-[#d9816a]",
  sky: "bg-info",
  lavender: "bg-[#8f78b8]",
};

export function ProgressIndicator({ value, max, label, tone = "forest", className }: ProgressIndicatorProps) {
  const percent = max === 0 ? 0 : Math.round((Math.min(value, max) / max) * 100);
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className="h-3.5 flex-1 overflow-hidden rounded-full bg-sand/70"
      >
        <div className={cn("h-full rounded-full transition-[width] duration-300", tones[tone])} style={{ width: `${percent}%` }} />
      </div>
      <span className="shrink-0 text-[16px] font-bold text-muted">
        {value}/{max}
      </span>
    </div>
  );
}
