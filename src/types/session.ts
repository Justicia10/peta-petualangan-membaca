export type Feeling = "happy" | "learning" | "confused" | null;

export type StationId =
  | "gerbang-huruf"
  | "hutan-suku-kata"
  | "kampung-cerita"
  | "puncak-tantangan";

export interface GroupSession {
  id: string;
  /** Nama siswa atau nama kelompok (L-01). Dipakai juga di sertifikat. */
  groupName: string;
  /** Anggota kelompok (opsional) untuk fitur giliran membaca CIRC. */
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

export interface EvaluationState {
  /** Jawaban kuis evaluasi akhir: id soal → id pilihan. */
  answers: Record<string, string>;
  /** Skor terakhir (0–100) setelah klik "Lihat Skor & Selesai"; null jika belum. */
  score: number | null;
}

export interface LearningProgress {
  stations: Record<StationId, StationProgress>;
  /** Indeks pada `readingOrder` untuk siswa yang sedang mendapat giliran membaca. */
  currentReaderIndex: number;
  /** Tulisan cerita ulang (opsional). */
  retellText: string;
  evaluation: EvaluationState;
  journeyCompletedAt: string | null;
}

export interface GroupReflection {
  feeling: Feeling;
  updatedAt: string;
}

export interface PersistedAppState {
  schemaVersion: number;
  activeSession: GroupSession | null;
  progress: LearningProgress | null;
  reflection: GroupReflection | null;
  updatedAt: string;
}
