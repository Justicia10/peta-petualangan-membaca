import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "../app/AppRoutes";
import { AudioProvider } from "../contexts/AudioProvider";
import { SessionProvider } from "../contexts/SessionProvider";
import { STATION_ORDER, STATIONS } from "../data/stations";
import { AudioManager } from "../services/audioManager";
import { SCHEMA_VERSION, STORAGE_KEY } from "../services/storage";
import type { PersistedAppState } from "../types/session";
import { createInitialProgress } from "../utils/progress";

export function renderApp(route = "/") {
  const manager = new AudioManager(() => null);
  const user = userEvent.setup();
  const utils = render(
    <SessionProvider>
      <AudioProvider manager={manager}>
        <MemoryRouter initialEntries={[route]}>
          <AppRoutes />
        </MemoryRouter>
      </AudioProvider>
    </SessionProvider>,
  );
  return { ...utils, user, manager };
}

/** Menyimpan sesi contoh ke localStorage sebelum aplikasi dirender. */
export function seedSession(options: { completeAll?: boolean; retellDone?: boolean; score?: number } = {}) {
  const progress = createInitialProgress();
  if (options.completeAll) {
    for (const id of STATION_ORDER) {
      progress.stations[id] = {
        started: true,
        completed: true,
        attempts: 0,
        completedActivityIds: STATIONS[id].requiredActivities.map((activity) => activity.id),
      };
    }
  }
  if (options.retellDone) progress.stations["puncak-tantangan"].completedActivityIds.push("s4-cerita-ulang");
  if (options.score !== undefined) progress.evaluation.score = options.score;
  const state: PersistedAppState = {
    schemaVersion: SCHEMA_VERSION,
    activeSession: {
      id: "uji",
      groupName: "Regu Pelangi",
      members: ["Ani", "Budi", "Citra", "Dodi"],
      readingOrder: ["Ani", "Budi", "Citra", "Dodi"],
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    },
    progress,
    reflection: null,
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}

export function readStored(): PersistedAppState {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
}
