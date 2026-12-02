import { PASS_SCORE } from "../data/stations";
import { createEmptyState } from "../services/storage";
import type { Feeling, GroupSession, PersistedAppState, StationId } from "../types/session";
import { createInitialProgress, isStationComplete } from "../utils/progress";

export type SessionAction =
  | { type: "START_SESSION"; session: GroupSession }
  | { type: "RESET" }
  | { type: "START_STATION"; stationId: StationId }
  | { type: "COMPLETE_ACTIVITY"; stationId: StationId; activityId: string }
  | { type: "RECORD_ATTEMPT"; stationId: StationId }
  | { type: "NEXT_READER" }
  | { type: "SET_RETELL_TEXT"; text: string }
  | { type: "SET_FEELING"; feeling: Feeling }
  | { type: "SET_EVALUATION_ANSWER"; questionId: string; optionId: string }
  | { type: "SUBMIT_SCORE"; score: number }
  | { type: "RESET_EVALUATION" }
  | { type: "COMPLETE_JOURNEY" };

const now = () => new Date().toISOString();

export function sessionReducer(state: PersistedAppState, action: SessionAction): PersistedAppState {
  switch (action.type) {
    case "START_SESSION":
      // Sesi baru selalu dimulai dari progres kosong agar tidak tercampur dengan sesi lama.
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

  const withStation = (stationId: StationId, completedActivityIds: string[], extra = {}) => {
    const station = progress.stations[stationId];
    return {
      ...progress.stations,
      [stationId]: {
        ...station,
        ...extra,
        started: true,
        completedActivityIds,
        // Status selesai tidak pernah dicabut ketika pos dibuka kembali.
        completed: station.completed || isStationComplete(stationId, completedActivityIds),
      },
    };
  };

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
      return {
        ...state,
        progress: {
          ...progress,
          stations: withStation(action.stationId, [...station.completedActivityIds, action.activityId]),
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
    case "SET_RETELL_TEXT":
      return { ...state, progress: { ...progress, retellText: action.text }, updatedAt: now() };
    case "SET_FEELING": {
      const station = progress.stations["puncak-tantangan"];
      const ids = station.completedActivityIds.includes("s4-perasaan")
        ? station.completedActivityIds
        : [...station.completedActivityIds, "s4-perasaan"];
      return {
        ...state,
        progress: { ...progress, stations: withStation("puncak-tantangan", ids) },
        reflection: { feeling: action.feeling, updatedAt: now() },
        updatedAt: now(),
      };
    }
    case "SET_EVALUATION_ANSWER":
      return {
        ...state,
        progress: {
          ...progress,
          evaluation: {
            ...progress.evaluation,
            answers: { ...progress.evaluation.answers, [action.questionId]: action.optionId },
          },
        },
        updatedAt: now(),
      };
    case "SUBMIT_SCORE": {
      const station = progress.stations["puncak-tantangan"];
      const passed = action.score >= PASS_SCORE;
      const ids =
        passed && !station.completedActivityIds.includes("s4-kuis-evaluasi")
          ? [...station.completedActivityIds, "s4-kuis-evaluasi"]
          : station.completedActivityIds;
      return {
        ...state,
        progress: {
          ...progress,
          stations: withStation("puncak-tantangan", ids),
          evaluation: { ...progress.evaluation, score: action.score },
        },
        updatedAt: now(),
      };
    }
    case "RESET_EVALUATION":
      return {
        ...state,
        progress: { ...progress, evaluation: { answers: {}, score: null } },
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
