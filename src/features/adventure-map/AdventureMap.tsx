import { WorldMap } from "../../components/illustrations/WorldMap";
import { MAP_POSITIONS } from "../../data/mapPositions";
import { STATION_ORDER, STATIONS } from "../../data/stations";
import type { LearningProgress, StationId } from "../../types/session";
import { getStationStatus } from "../../utils/progress";
import { MapLocation } from "./MapLocation";
import { Link } from "react-router";

interface AdventureMapProps {
  progress: LearningProgress | null;
  recommended: StationId | null;
}

/** Peta ilustratif sebagai pusat navigasi; versi daftar untuk layar sempit. */
export function AdventureMap({ progress, recommended }: AdventureMapProps) {
  return (
    <>
      <nav aria-label="Peta empat pos" className="relative mx-auto hidden aspect-[1200/740] w-full overflow-hidden min-[820px]:w-[min(100cqw,calc(100cqh*1200/740))] rounded-popup shadow-popup md:block">
        <WorldMap className="absolute inset-0 h-full w-full" />
        {STATION_ORDER.map((id, index) => (
          <MapLocation
            key={id}
            index={index}
            station={STATIONS[id]}
            status={getStationStatus(progress, id)}
            recommended={recommended === id}
            x={MAP_POSITIONS[id].x}
            y={MAP_POSITIONS[id].y}
          />
        ))}
      </nav>
      <nav aria-label="Daftar pos" className="md:hidden">
        <ol className="flex flex-col gap-3">
          {STATION_ORDER.map((id) => {
            const station = STATIONS[id];
            const status = getStationStatus(progress, id);
            return (
              <li key={id}>
                <Link
                  to={station.path}
                  className="flex items-center gap-3 rounded-card bg-surface p-4 shadow-card"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-honey text-[22px] font-extrabold">
                    {station.number}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[20px] font-extrabold">{station.shortTitle}</span>
                    <span className="text-[15px] font-bold text-muted">
                      {status === "completed" ? "✓ Selesai" : status === "in-progress" ? "Sedang dikerjakan" : "Belum dimulai"}
                      {recommended === id && " · Disarankan"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
