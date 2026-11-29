import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useSession } from "../hooks/useSession";
import { ROUTES } from "./routes";

/** Halaman petualangan membutuhkan sesi kelompok aktif. */
export function RequireSession({ children }: { children: ReactNode }) {
  const { state } = useSession();
  if (!state.activeSession || !state.progress) return <Navigate to={ROUTES.group} replace />;
  return <>{children}</>;
}
