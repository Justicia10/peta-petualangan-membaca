import { createContext } from "react";
import type { LoadStatus } from "../services/storage";
import type {
  Feeling,
  GroupSession,
  MissionAnswer,
  PersistedAppState,
  StationId,
} from "../types/session";

export interface SessionContextValue {
  state: PersistedAppState;
  loadStatus: LoadStatus;
  /** `true` jika penyimpanan terakhir gagal (mis. localStorage diblokir/penuh). */
  saveFailed: boolean;
  dismissLoadNotice: () => void;
  startSession: (session: Omit<GroupSession, "id" | "createdAt" | "updatedAt">) => void;
  resetSession: () => void;
  startStation: (stationId: StationId) => void;
  completeActivity: (stationId: StationId, activityId: string) => void;
  recordAttempt: (stationId: StationId) => void;
  nextReader: () => void;
  setMission: (mission: MissionAnswer) => void;
  setFeeling: (feeling: Feeling) => void;
  passCheckpoint: () => void;
  saveReflection: (input: { note: string; practiceAreas: StationId[]; commitment: string }) => void;
  completeJourney: () => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);
