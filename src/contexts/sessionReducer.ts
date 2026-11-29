import { createEmptyState } from "../services/storage";
import type {
  Feeling,
  GroupSession,
  MissionAnswer,
  PersistedAppState,
  StationId,
} from "../types/session";
import { createInitialProgress, isStationComplete } from "../utils/progress";

export type SessionAction =
  | { type: "START_SESSION"; session: GroupSession }
  | { type: "RESET" }
  | { type: "START_STATION"; stationId: StationId }
  | { type: "COMPLETE_ACTIVITY"; stationId: StationId; activityId: string }
  | { type: "RECORD_ATTEMPT"; stationId: StationId }
  | { type: "NEXT_READER" }
  | { type: "SET_MISSION"; mission: MissionAnswer }
  | { type: "SET_FEELING"; feeling: Feeling }
  | { type: "PASS_CHECKPOINT" }
  | {
      type: "SAVE_REFLECTION";
      note: string;
      practiceAreas: StationId[];
      commitment: string;
    }
  | { type: "COMPLETE_JOURNEY" };

const now = () => new Date().toISOString();

export function sessionReducer(state: PersistedAppState, action: SessionAction): PersistedAppState {
  switch (action.type) {
    case "START_SESSION":
      // Sesi baru selalu dimulai dari progres & refleksi kosong agar tidak tercampur.
      return {
        ...createEmptyState(),
        activeSession: action.session,
        progress: createInitialProgress(),
        reflection: null,
        updatedAt: now(),
      };
    case "RESET":
      return createEmptyState();
  }

  const progress = state.progress;
  if (!state.activeSession || !progress) return state;

  switch (action.type) {
    case "START_STATION": {
      const station = progress.stations[action.stationId];
      if (station.started) return state;
      return {
        ...state,
        progress: {
          ...progress,
          stations: { ...progress.stations, [action.stationId]: { ...station, started: true } },
        },
        updatedAt: now(),
      };
    }
    case "COMPLETE_ACTIVITY": {
      const station = progress.stations[action.stationId];
      if (station.completedActivityIds.includes(action.activityId)) return state;
      const completedActivityIds = [...station.completedActivityIds, action.activityId];
      return {
        ...state,
        progress: {
          ...progress,
          stations: {
            ...progress.stations,
            [action.stationId]: {
              ...station,
              started: true,
              completedActivityIds,
              // Status selesai tidak pernah dicabut ketika pos dibuka kembali.
              completed: station.completed || isStationComplete(action.stationId, completedActivityIds),
            },
          },
        },
        updatedAt: now(),
      };
    }
    case "RECORD_ATTEMPT": {
      const station = progress.stations[action.stationId];
      return {
        ...state,
        progress: {
          ...progress,
          stations: {
            ...progress.stations,
            [action.stationId]: { ...station, attempts: station.attempts + 1 },
          },
        },
        updatedAt: now(),
      };
    }
    case "NEXT_READER": {
      const total = state.activeSession.readingOrder.length || 1;
      return {
        ...state,
        progress: { ...progress, currentReaderIndex: (progress.currentReaderIndex + 1) % total },
        updatedAt: now(),
      };
    }
    case "SET_MISSION":
      return { ...state, progress: { ...progress, mission: action.mission }, updatedAt: now() };
    case "SET_FEELING":
      return {
        ...state,
        reflection: {
          note: "",
          practiceAreas: [],
          commitment: "",
          ...state.reflection,
          feeling: action.feeling,
          updatedAt: now(),
        },
        updatedAt: now(),
      };
    case "PASS_CHECKPOINT":
      if (progress.checkpointPassed) return state;
      return { ...state, progress: { ...progress, checkpointPassed: true }, updatedAt: now() };
    case "SAVE_REFLECTION":
      return {
        ...state,
        reflection: {
          feeling: state.reflection?.feeling ?? null,
          note: action.note,
          practiceAreas: action.practiceAreas,
          commitment: action.commitment,
          updatedAt: now(),
        },
        updatedAt: now(),
      };
    case "COMPLETE_JOURNEY":
      return {
        ...state,
        progress: { ...progress, journeyCompletedAt: progress.journeyCompletedAt ?? now() },
        updatedAt: now(),
      };
    default:
      return state;
  }
}
