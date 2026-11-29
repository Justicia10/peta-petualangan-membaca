import { useEffect, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Circle, Flag, Map } from "lucide-react";
import { STATIONS } from "../../data/stations";
import { useSession } from "../../hooks/useSession";
import type { StationId } from "../../types/session";
import { getRecommendedStation } from "../../utils/progress";
import { cn } from "../../utils/cn";
import { ROUTES } from "../../app/routes";
import { ButtonLink } from "../ui/Button";
import { AdventureLayout } from "./AdventureLayout";

const badgeTone = {
  coral: "bg-coral",
  forest: "bg-sage",
  sky: "bg-sky",
  lavender: "bg-lavender",
};

interface StationShellProps {
  stationId: StationId;
  children: ReactNode;
  /** Sembunyikan CTA "pos berikutnya" (dipakai Pos 4 yang punya checkpoint sendiri). */
  hideNextCta?: boolean;
}

/** Kerangka halaman pos: judul, tujuan, daftar misi wajib, dan navigasi konsisten ke peta. */
export function StationShell({ stationId, children, hideNextCta = false }: StationShellProps) {
  const { state, startStation } = useSession();
  const station = STATIONS[stationId];
  const progress = state.progress?.stations[stationId];
  const done = progress?.completedActivityIds ?? [];
  const completed = progress?.completed ?? false;
  const nextId = getRecommendedStation(state.progress);
  const next = nextId && nextId !== stationId ? STATIONS[nextId] : null;

  useEffect(() => {
    startStation(stationId);
  }, [startStation, stationId]);

  return (
    <AdventureLayout background={station.theme} showReaderTurn>
      <section aria-labelledby="judul-pos" className="mb-4 flex flex-wrap items-start gap-x-6 gap-y-3">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <span
            className={cn(
              "flex size-16 shrink-0 flex-col items-center justify-center rounded-card text-text shadow-card",
              badgeTone[station.theme],
            )}
          >
            <span className="text-[13px] font-extrabold uppercase leading-none">Pos</span>
            <span className="text-[30px] font-extrabold leading-none">{station.number}</span>
          </span>
          <div className="min-w-0">
            <h1 id="judul-pos" className="text-h1 font-extrabold">
              {station.title}
            </h1>
            <p className="text-[18px] text-muted">{station.intro}</p>
          </div>
        </div>
        <div className="w-full rounded-card bg-surface/90 px-4 py-3 shadow-card sm:w-auto sm:min-w-[300px]">
          <p className="mb-2 flex items-center gap-2 text-[16px] font-extrabold">
            {completed ? (
              <>
                <Flag size={18} aria-hidden="true" className="text-success" /> Pos selesai!
              </>
            ) : (
              "Misi di pos ini"
            )}
          </p>
          <ul className="flex flex-col gap-0.5">
            {station.requiredActivities.map((activity) => {
              const isDone = done.includes(activity.id);
              return (
                <li key={activity.id} className="flex items-center gap-2 text-[16px]">
                  {isDone ? (
                    <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-success" />
                  ) : (
                    <Circle size={20} aria-hidden="true" className="shrink-0 text-muted" />
                  )}
                  <span className={isDone ? "font-bold" : undefined}>{activity.title}</span>
                  <span className="sr-only">{isDone ? "(selesai)" : "(belum selesai)"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {children}

      <nav aria-label="Navigasi pos" className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <ButtonLink to={ROUTES.map} variant="secondary" icon={<Map size={20} aria-hidden="true" />}>
          Kembali ke Peta
        </ButtonLink>
        {completed && !hideNextCta && next && (
          <ButtonLink to={next.path} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
            Lanjut ke Pos {next.number}: {next.shortTitle}
          </ButtonLink>
        )}
      </nav>
    </AdventureLayout>
  );
}
