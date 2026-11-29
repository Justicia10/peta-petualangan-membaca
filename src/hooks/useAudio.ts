import { useCallback, useContext, useSyncExternalStore } from "react";
import { AudioManagerContext } from "../contexts/audioStore";
import { FEEDBACK_AUDIO } from "../data/assetManifest";

export function useAudioManager() {
  const manager = useContext(AudioManagerContext);
  if (!manager) throw new Error("useAudioManager harus dipakai di dalam AudioProvider");
  return manager;
}

export function useAudioState() {
  const manager = useAudioManager();
  return useSyncExternalStore(manager.subscribe, manager.getState, manager.getState);
}

/** Memutar suara pujian/penyemangat jika asetnya tersedia dan efek tidak dibisukan. */
export function useFeedbackSound() {
  const manager = useAudioManager();
  return useCallback(
    (correct: boolean) => {
      const src = correct ? FEEDBACK_AUDIO.correct : FEEDBACK_AUDIO.incorrect;
      manager.play(src, `effect:${correct ? "correct" : "incorrect"}`, "effect");
    },
    [manager],
  );
}
