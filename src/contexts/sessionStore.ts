import { createContext } from "react";
import type { LoadStatus } from "../services/storage";
import type { Feeling, GroupSession, PersistedAppState, StationId } from "../types/session";

export interface SessionContextValue {
  state: PersistedAppState;
  loadStatus: LoadStatus;
  /** `true` jika penyimpanan terakhir gagal (mis. localStorage diblokir/penuh). */
  saveFailed: boolean;
  dismissLoadNotice: () => void;
  startSession: (session: Pick<GroupSession, "groupName" | "members" | "readingOrder">) => void;
  resetSession: () => void;
  startStation: (stationId: StationId) => void;
  completeActivity: (stationId: StationId, activityId: string) => void;
  recordAttempt: (stationId: StationId) => void;
  nextReader: () => void;
  setRetellText: (text: string) => void;
  setFeeling: (feeling: Feeling) => void;
  setEvaluationAnswer: (questionId: string, optionId: string) => void;
  submitScore: (score: number) => void;
  resetEvaluation: () => void;
  completeJourney: () => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);
