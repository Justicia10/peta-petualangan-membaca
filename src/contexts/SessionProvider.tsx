import { useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { clearState, createId, loadState, saveState, type LoadStatus } from "../services/storage";
import { sessionReducer } from "./sessionReducer";
import { SessionContext, type SessionContextValue } from "./sessionStore";

type Actions = Omit<SessionContextValue, "state" | "loadStatus" | "saveFailed" | "dismissLoadNotice">;

export function SessionProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadState);
  const [state, dispatch] = useReducer(sessionReducer, initial.state);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>(initial.status);
  const [saveFailed, setSaveFailed] = useState(false);
  const lastSaved = useRef(initial.state);

  // Simpan otomatis setiap perubahan bermakna.
  useEffect(() => {
    if (lastSaved.current === state) return;
    lastSaved.current = state;
    const ok = state.activeSession ? saveState(state) : clearState();
    setSaveFailed(!ok);
  }, [state]);

  // Aksi dibuat sekali agar referensinya stabil.
  const actions = useMemo<Actions>(
    () => ({
      startSession: (input) => {
        const timestamp = new Date().toISOString();
        dispatch({
          type: "START_SESSION",
          session: { ...input, id: createId(), createdAt: timestamp, updatedAt: timestamp },
        });
      },
      resetSession: () => dispatch({ type: "RESET" }),
      startStation: (stationId) => dispatch({ type: "START_STATION", stationId }),
      completeActivity: (stationId, activityId) =>
        dispatch({ type: "COMPLETE_ACTIVITY", stationId, activityId }),
      recordAttempt: (stationId) => dispatch({ type: "RECORD_ATTEMPT", stationId }),
      nextReader: () => dispatch({ type: "NEXT_READER" }),
      setRetellText: (text) => dispatch({ type: "SET_RETELL_TEXT", text }),
      setFeeling: (feeling) => dispatch({ type: "SET_FEELING", feeling }),
      setEvaluationAnswer: (questionId, optionId) =>
        dispatch({ type: "SET_EVALUATION_ANSWER", questionId, optionId }),
      submitScore: (score) => dispatch({ type: "SUBMIT_SCORE", score }),
      resetEvaluation: () => dispatch({ type: "RESET_EVALUATION" }),
      completeJourney: () => dispatch({ type: "COMPLETE_JOURNEY" }),
    }),
    [],
  );

  const value = useMemo<SessionContextValue>(
    () => ({
      ...actions,
      state,
      loadStatus,
      saveFailed,
      dismissLoadNotice: () => setLoadStatus("empty"),
    }),
    [actions, state, loadStatus, saveFailed],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
