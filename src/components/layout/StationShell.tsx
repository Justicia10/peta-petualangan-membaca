import { useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Flag } from "lucide-react";
import { ROUTES } from "../../app/routes";
import { nextStation, previousStation, STATIONS } from "../../data/stations";
import { useSession } from "../../hooks/useSession";
import type { StationId } from "../../types/session";
import { cn } from "../../utils/cn";
import { GuideBubble } from "../guide/GuideBubble";
import { ButtonLink } from "../ui/Button";
import { AdventureLayout } from "./AdventureLayout";

const THEME_STYLES = {
  coral: { banner: "from-orange to-berry", badge: "bg-sun text-text", soft: "bg-peach", ring: "border-orange" },
  forest: { banner: "from-leaf-dark to-leaf", badge: "bg-sun text-text", soft: "bg-mist", ring: "border-leaf" },
  sky: { banner: "from-ocean-dark to-ocean", badge: "bg-sun text-text", soft: "bg-skylight", ring: "border-ocean" },
  lavender: { banner: "from-grape-dark to-berry", badge: "bg-sun text-text", soft: "bg-lilac", ring: "border-grape" },
} as const;

interface StationShellProps {
  stationId: StationId;
  children: ReactNode;
}

/** Kerangka pos (L-04 s.d. L-07): banner, pembahasan pemandu, isi, dan navigasi Kembali/Lanjut. */
export function StationShell({ stationId, children }: StationShellProps) {
  const { state, startStation } = useSession();
  const station = STATIONS[stationId];
  const theme = THEME_STYLES[station.theme];
  const progress = state.progress?.stations[stationId];
  const done = progress?.completedActivityIds ?? [];
  const completed = progress?.completed ?? false;
  const next = nextStation(stationId);
  const prev = previousStation(stationId);

  useEffect(() => {
    startStation(stationId);
  }, [startStation, stationId]);

  return (
    <AdventureLayout showReaderTurn className="py-4">
      <section
        aria-labelledby="judul-pos"
        className={cn("mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[28px] bg-linear-to-r px-5 py-3 text-white shadow-card", theme.banner)}
      >
        <span className={cn("flex size-16 shrink-0 flex-col items-center justify-center rounded-[20px] shadow-[0_4px_0_rgba(0,0,0,0.2)]", theme.badge)}>
          <span className="text-[13px] font-black uppercase leading-none">Pos</span>
          <span className="text-[32px] font-black leading-none">{station.number}</span>
        </span>
        <div className="min-w-0 flex-1">
          <h1 id="judul-pos" className="text-[34px] font-black leading-tight [text-shadow:0_3px_0_rgba(0,0,0,0.2)]">
            {station.title}
          </h1>
          <p className="text-[17px] font-bold opacity-95">{station.intro}</p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Misi di pos ini">
          {station.requiredActivities.map((activity) => {
            const isDone = done.includes(activity.id);
            return (
              <li
                key={activity.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[15px] font-extrabold",
                  isDone ? "bg-surface text-success-dark" : "bg-white/25 text-white",
                )}
              >
                {isDone ? <CheckCircle2 size={18} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}
                {activity.title}
                <span className="sr-only">{isDone ? "(selesai)" : "(belum selesai)"}</span>
              </li>
            );
          })}
          {completed && (
            <li className="flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-[15px] font-extrabold text-text">
              <Flag size={18} aria-hidden="true" /> Pos selesai!
            </li>
          )}
        </ul>
      </section>

      <GuideBubble line={station.explanationKey} autoPlay listenLabel="Dengar Pembahasan" className="mb-2" />

      {children}

      <nav aria-label="Navigasi pos" className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <ButtonLink to={prev ? prev.path : ROUTES.map} variant="secondary" icon={<ArrowLeft size={20} aria-hidden="true" />}>
          {prev ? `Kembali ke Pos ${prev.number}` : "Kembali ke Peta"}
        </ButtonLink>
        {next ? (
          <ButtonLink to={next.path} size="lg" variant={completed ? "mission" : "ocean"} icon={<ArrowRight size={22} aria-hidden="true" />}>
            Lanjut ke Pos {next.number}
          </ButtonLink>
        ) : (
          <ButtonLink to={ROUTES.map} variant="ocean" icon={<ArrowRight size={20} aria-hidden="true" />}>
            Ke Peta Utama
          </ButtonLink>
        )}
      </nav>
    </AdventureLayout>
  );
}
