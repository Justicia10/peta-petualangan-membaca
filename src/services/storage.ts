import { STATION_ORDER } from "../data/stations";
import type {
  Feeling,
  GroupReflection,
  GroupSession,
  LearningProgress,
  PersistedAppState,
  StationProgress,
} from "../types/session";

export const STORAGE_KEY = "peta-petualangan:session";
export const SCHEMA_VERSION = 1;

const FEELING_VALUES: Feeling[] = ["happy", "learning", "confused", null];

export type LoadStatus = "empty" | "restored" | "corrupted" | "unsupported-version" | "unavailable";

export interface LoadResult {
  state: PersistedAppState;
  status: LoadStatus;
}

export function createEmptyState(): PersistedAppState {
  return {
    schemaVersion: SCHEMA_VERSION,
    activeSession: null,
    progress: null,
    reflection: null,
    updatedAt: new Date().toISOString(),
  };
}

/** Mengembalikan localStorage jika dapat dipakai; `null` jika diblokir/tidak ada. */
function getStorage(): Storage | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

function isSession(value: unknown): value is GroupSession {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.groupName === "string" &&
    typeof value.leader === "string" &&
    isStringArray(value.members) &&
    isStringArray(value.readingOrder) &&
    value.members.length > 0
  );
}

function isStationProgress(value: unknown): value is StationProgress {
  return (
    isObject(value) &&
    typeof value.started === "boolean" &&
    typeof value.completed === "boolean" &&
    isStringArray(value.completedActivityIds)
  );
}

function isProgress(value: unknown): value is LearningProgress {
  if (!isObject(value) || !isObject(value.stations)) return false;
  const stations = value.stations;
  return (
    STATION_ORDER.every((id) => isStationProgress(stations[id])) &&
    typeof value.currentReaderIndex === "number" &&
    isObject(value.mission) &&
    typeof value.checkpointPassed === "boolean"
  );
}

function isReflection(value: unknown): value is GroupReflection {
  return isObject(value) && typeof value.note === "string" && typeof value.commitment === "string";
}

/** Validasi bentuk data agar data rusak tidak membuat aplikasi crash. */
export function parseState(raw: string): LoadResult {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { state: createEmptyState(), status: "corrupted" };
  }
  if (!isObject(data)) return { state: createEmptyState(), status: "corrupted" };
  if (data.schemaVersion !== SCHEMA_VERSION) {
    return { state: createEmptyState(), status: "unsupported-version" };
  }
  const session = data.activeSession;
  const progress = data.progress;
  const reflection = data.reflection;
  if (session !== null && !isSession(session)) return { state: createEmptyState(), status: "corrupted" };
  if (progress !== null && !isProgress(progress)) return { state: createEmptyState(), status: "corrupted" };
  if (reflection !== null && !isReflection(reflection)) {
    return { state: createEmptyState(), status: "corrupted" };
  }
  if (!session) return { state: createEmptyState(), status: "empty" };

  const normalizedProgress = progress
    ? {
        ...progress,
        stations: Object.fromEntries(
          STATION_ORDER.map((id) => [
            id,
            { ...progress.stations[id], attempts: Number(progress.stations[id].attempts) || 0 },
          ]),
        ) as LearningProgress["stations"],
        journeyCompletedAt: progress.journeyCompletedAt ?? null,
      }
    : null;

  return {
    state: {
      schemaVersion: SCHEMA_VERSION,
      activeSession: session,
      progress: normalizedProgress,
      reflection: reflection
        ? {
            ...reflection,
            feeling: FEELING_VALUES.includes(reflection.feeling) ? reflection.feeling : null,
            practiceAreas: Array.isArray(reflection.practiceAreas)
              ? reflection.practiceAreas.filter((id) => STATION_ORDER.includes(id))
              : [],
          }
        : null,
      updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : new Date().toISOString(),
    },
    status: "restored",
  };
}

export function loadState(): LoadResult {
  const storage = getStorage();
  if (!storage) return { state: createEmptyState(), status: "unavailable" };
  let raw: string | null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return { state: createEmptyState(), status: "unavailable" };
  }
  if (raw === null) return { state: createEmptyState(), status: "empty" };
  return parseState(raw);
}

/** Menyimpan state. Mengembalikan `false` jika penyimpanan gagal (penuh/diblokir). */
export function saveState(state: PersistedAppState): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function createId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    // jatuh ke cara sederhana di bawah
  }
  return `sesi-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
