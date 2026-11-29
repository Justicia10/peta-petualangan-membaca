export type Feeling = "happy" | "learning" | "confused" | null;

export type StationId =
  | "gerbang-huruf"
  | "hutan-suku-kata"
  | "kampung-cerita"
  | "puncak-tantangan";

export interface GroupSession {
  id: string;
  groupName: string;
  leader: string;
  members: string[];
  readingOrder: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StationProgress {
  started: boolean;
  completed: boolean;
  completedActivityIds: string[];
  attempts: number;
}

export type MissionMode = "oral" | "write";

export interface MissionAnswer {
  mode: MissionMode | null;
  text: string;
}

export interface LearningProgress {
  stations: Record<StationId, StationProgress>;
  /** Indeks pada `readingOrder` untuk siswa yang sedang mendapat giliran membaca. */
  currentReaderIndex: number;
  mission: MissionAnswer;
  checkpointPassed: boolean;
  journeyCompletedAt: string | null;
}

export interface GroupReflection {
  feeling: Feeling;
  note: string;
  practiceAreas: StationId[];
  commitment: string;
  updatedAt: string;
}

export interface PersistedAppState {
  schemaVersion: number;
  activeSession: GroupSession | null;
  progress: LearningProgress | null;
  reflection: GroupReflection | null;
  updatedAt: string;
}
