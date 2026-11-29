import { CheckCircle2, CircleDashed, Footprints, Sparkles } from "lucide-react";
import { Link } from "react-router";
import type { StationDefinition } from "../../types/content";
import type { StationStatus } from "../../utils/progress";
import { cn } from "../../utils/cn";

const markerTone = {
  coral: "bg-coral",
  forest: "bg-sage",
  sky: "bg-sky",
  lavender: "bg-lavender",
};

const statusText: Record<StationStatus, string> = {
  "not-started": "Belum dimulai",
  "in-progress": "Sedang dikerjakan",
  completed: "Selesai",
};

interface MapLocationProps {
  station: StationDefinition;
  status: StationStatus;
  recommended: boolean;
  x: number;
  y: number;
}

/** Lokasi pos di peta. Semua pos dapat dibuka; status ditunjukkan dengan ikon + teks. */
export function MapLocation({ station, status, recommended, x, y }: MapLocationProps) {
  const StatusIcon = status === "completed" ? CheckCircle2 : status === "in-progress" ? Footprints : CircleDashed;
  return (
    <Link
      to={station.path}
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-label={`Pos ${station.number}: ${station.title}. ${statusText[status]}${recommended ? ". Disarankan berikutnya" : ""}`}
      className={cn(
        "group absolute flex w-[190px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-card text-center",
      )}
    >
      {recommended && (
        <span className="mb-0.5 inline-flex items-center gap-1 rounded-full bg-forest px-3 py-0.5 text-[14px] font-extrabold text-white shadow-card">
          <Sparkles size={14} aria-hidden="true" /> Disarankan
        </span>
      )}
      <span
        className={cn(
          "relative flex size-[72px] items-center justify-center rounded-full border-4 border-surface text-[32px] font-extrabold shadow-popup transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105",
          markerTone[station.theme],
          recommended && "ring-4 ring-forest ring-offset-2 ring-offset-surface",
        )}
      >
        {station.number}
        {status === "completed" && (
          <span className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-full bg-success text-white shadow-card">
            <CheckCircle2 size={22} aria-hidden="true" />
          </span>
        )}
      </span>
      <span className="flex flex-col items-center rounded-card bg-surface/95 px-3 py-1.5 shadow-card group-hover:bg-white">
        <span className="text-[18px] font-extrabold leading-tight">{station.shortTitle}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-[14px] font-bold",
            status === "completed" ? "text-success-dark" : "text-muted",
          )}
        >
          <StatusIcon size={16} aria-hidden="true" />
          {statusText[status]}
        </span>
      </span>
    </Link>
  );
}
