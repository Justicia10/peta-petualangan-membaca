import type { StationDefinition } from "../types/content";
import type { StationId } from "../types/session";

export const STATION_ORDER: StationId[] = [
  "gerbang-huruf",
  "hutan-suku-kata",
  "kampung-cerita",
  "puncak-tantangan",
];

/** Skor minimum kuis evaluasi akhir untuk mendapat sertifikat (storyboard L-08/L-09). */
export const PASS_SCORE = 70;

/** Metadata pos sesuai storyboard (L-04 s.d. L-07): pembahasan dulu, lalu misi. */
export const STATIONS: Record<StationId, StationDefinition> = {
  "gerbang-huruf": {
    id: "gerbang-huruf",
    number: 1,
    title: "Gerbang Huruf & Bunyi",
    shortTitle: "Gerbang Huruf",
    path: "/pos/gerbang-huruf",
    goal: "Mengenali huruf vokal dan konsonan, membedakan huruf b, p, d, q, serta bunyi ng dan ny.",
    intro: "Ketuk hurufnya, dengarkan bunyinya, lalu kerjakan misinya!",
    theme: "coral",
    explanationKey: "pos1Pembahasan",
    missionLabel: "Mulai Misi Bunyi",
    requiredActivities: [
      { id: "s1-misi-bunyi", title: "Misi Bunyi", todoHint: "Selesaikan Misi Bunyi di Gerbang Huruf." },
    ],
  },
  "hutan-suku-kata": {
    id: "hutan-suku-kata",
    number: 2,
    title: "Hutan Suku Kata",
    shortTitle: "Hutan Suku Kata",
    path: "/pos/hutan-suku-kata",
    goal: "Menyusun suku kata menjadi kata sederhana yang bermakna.",
    intro: "Gabungkan suku kata menjadi kata!",
    theme: "forest",
    explanationKey: "pos2Pembahasan",
    missionLabel: "Mulai Misi Kata",
    requiredActivities: [
      { id: "s2-misi-kata", title: "Misi Kata", todoHint: "Selesaikan Misi Kata di Hutan Suku Kata." },
    ],
  },
  "kampung-cerita": {
    id: "kampung-cerita",
    number: 3,
    title: "Kampung Cerita & Diskusi CIRC",
    shortTitle: "Kampung Cerita",
    path: "/pos/kampung-cerita",
    goal: "Membaca kalimat pendek dengan fasih, memahami isi cerita, dan berdiskusi bersama kelompok.",
    intro: "Baca ceritanya bergantian, lalu jawab misinya!",
    theme: "sky",
    explanationKey: "pos3Pembahasan",
    missionLabel: "Mulai Misi Cerita",
    requiredActivities: [
      { id: "s3-misi-cerita", title: "Misi Cerita", todoHint: "Selesaikan Misi Cerita di Kampung Cerita." },
    ],
  },
  "puncak-tantangan": {
    id: "puncak-tantangan",
    number: 4,
    title: "Puncak Tantangan",
    shortTitle: "Puncak Tantangan",
    path: "/pos/puncak-tantangan",
    goal: "Menceritakan kembali isi cerita, mengerjakan kuis evaluasi, dan merefleksikan perasaan belajar.",
    intro: "Ceritakan kembali, kerjakan kuis, lalu lihat skormu!",
    theme: "lavender",
    explanationKey: "pos4Misi",
    missionLabel: "Kirim Cerita",
    requiredActivities: [
      { id: "s4-cerita-ulang", title: "Cerita ulang", todoHint: "Ceritakan kembali isi cerita." },
      { id: "s4-kuis-evaluasi", title: "Kuis evaluasi", todoHint: "Kerjakan Kuis Evaluasi Akhir." },
      { id: "s4-perasaan", title: "Pilih perasaan", todoHint: "Pilih perasaan belajar kalian." },
    ],
  },
};

export function nextStation(id: StationId): StationDefinition | null {
  const index = STATION_ORDER.indexOf(id);
  const next = STATION_ORDER[index + 1];
  return next ? STATIONS[next] : null;
}

export function previousStation(id: StationId): StationDefinition | null {
  const index = STATION_ORDER.indexOf(id);
  const prev = STATION_ORDER[index - 1];
  return prev ? STATIONS[prev] : null;
}
