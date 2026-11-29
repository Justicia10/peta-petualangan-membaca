import { STATION_ORDER, STATIONS } from "../data/stations";
import type { ActivityDefinition, StationDefinition } from "../types/content";
import type { LearningProgress, StationId, StationProgress } from "../types/session";

export function createEmptyStationProgress(): StationProgress {
  return { started: false, completed: false, completedActivityIds: [], attempts: 0 };
}

export function createInitialProgress(): LearningProgress {
  return {
    stations: Object.fromEntries(
      STATION_ORDER.map((id) => [id, createEmptyStationProgress()]),
    ) as Record<StationId, StationProgress>,
    currentReaderIndex: 0,
    mission: { mode: null, text: "" },
    checkpointPassed: false,
    journeyCompletedAt: null,
  };
}

export function isStationComplete(stationId: StationId, completedActivityIds: string[]): boolean {
  return STATIONS[stationId].requiredActivities.every((activity) =>
    completedActivityIds.includes(activity.id),
  );
}

/** Pos berikutnya yang direkomendasikan: pos pertama (urutan 1–4) yang belum selesai. */
export function getRecommendedStation(progress: LearningProgress | null): StationId | null {
  if (!progress) return STATION_ORDER[0];
  return STATION_ORDER.find((id) => !progress.stations[id].completed) ?? null;
}

export type StationStatus = "not-started" | "in-progress" | "completed";

export function getStationStatus(progress: LearningProgress | null, id: StationId): StationStatus {
  const station = progress?.stations[id];
  if (!station) return "not-started";
  if (station.completed) return "completed";
  if (station.started || station.completedActivityIds.length > 0) return "in-progress";
  return "not-started";
}

export interface PendingActivity {
  station: StationDefinition;
  activity: ActivityDefinition;
}

/** Daftar aktivitas wajib yang belum selesai di semua pos (dasar checkpoint). */
export function getPendingActivities(progress: LearningProgress | null): PendingActivity[] {
  return STATION_ORDER.flatMap((id) => {
    const station = STATIONS[id];
    const done = progress?.stations[id]?.completedActivityIds ?? [];
    return station.requiredActivities
      .filter((activity) => !done.includes(activity.id))
      .map((activity) => ({ station, activity }));
  });
}

export interface CheckpointResult {
  ready: boolean;
  pending: PendingActivity[];
}

/** Checkpoint memeriksa aktivitas wajib, bukan sekadar kunjungan halaman. */
export function evaluateCheckpoint(progress: LearningProgress | null): CheckpointResult {
  const pending = getPendingActivities(progress);
  return { ready: pending.length === 0, pending };
}

export function countCompletedStations(progress: LearningProgress | null): number {
  if (!progress) return 0;
  return STATION_ORDER.filter((id) => progress.stations[id].completed).length;
}
