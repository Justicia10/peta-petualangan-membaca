import { useContext } from "react";
import { SessionContext } from "../contexts/sessionStore";

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession harus dipakai di dalam SessionProvider");
  return context;
}

/** Nama siswa yang sedang mendapat giliran membaca. */
export function useCurrentReader(): string | null {
  const { state } = useSession();
  const order = state.activeSession?.readingOrder ?? [];
  if (order.length === 0) return null;
  const index = state.progress?.currentReaderIndex ?? 0;
  return order[index % order.length];
}
