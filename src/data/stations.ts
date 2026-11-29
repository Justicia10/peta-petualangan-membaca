import type { StationDefinition } from "../types/content";
import type { StationId } from "../types/session";

export const STATION_ORDER: StationId[] = [
  "gerbang-huruf",
  "hutan-suku-kata",
  "kampung-cerita",
  "puncak-tantangan",
];

/** Metadata pos. Judul & tujuan diambil dari bahan ajar (storyboard & matriks ITP). */
export const STATIONS: Record<StationId, StationDefinition> = {
  "gerbang-huruf": {
    id: "gerbang-huruf",
    number: 1,
    title: "Gerbang Huruf & Bunyi",
    shortTitle: "Gerbang Huruf",
    path: "/pos/gerbang-huruf",
    goal: "Mengenali huruf vokal dan konsonan, membedakan huruf b, p, d, q, serta bunyi ng dan ny.",
    intro: "Ketuk hurufnya, dengarkan bunyinya, dan perhatikan bedanya dengan cermat ya!",
    theme: "coral",
    requiredActivities: [
      {
        id: "s1-kenali-huruf",
        title: "Kenali huruf mirip dan bunyi ganda",
        todoHint: "Buka semua kartu huruf b, p, d, q, ng, dan ny.",
      },
      {
        id: "s1-latihan-bunyi",
        title: "Latihan Bunyi",
        todoHint: "Selesaikan semua soal Latihan Bunyi.",
      },
    ],
  },
  "hutan-suku-kata": {
    id: "hutan-suku-kata",
    number: 2,
    title: "Hutan Suku Kata",
    shortTitle: "Hutan Suku Kata",
    path: "/pos/hutan-suku-kata",
    goal: "Menyusun suku kata menjadi kata sederhana yang bermakna.",
    intro: "Gabungkan bunyi menjadi suku kata dan kata sederhana!",
    theme: "forest",
    requiredActivities: [
      {
        id: "s2-rangkai-kata",
        title: "Rangkai suku kata",
        todoHint: "Rangkai kelima kata di Hutan Suku Kata.",
      },
      {
        id: "s2-kuis-suku-kata",
        title: "Kuis Suku Kata",
        todoHint: "Selesaikan semua soal Kuis Suku Kata.",
      },
    ],
  },
  "kampung-cerita": {
    id: "kampung-cerita",
    number: 3,
    title: "Kampung Kata, Cerita & Diskusi",
    shortTitle: "Kampung Cerita",
    path: "/pos/kampung-cerita",
    goal: "Membaca kalimat pendek dengan lancar, memahami isi cerita, dan berdiskusi bersama kelompok.",
    intro: "Baca ceritanya bergantian, saling menyimak, lalu diskusikan bersama.",
    theme: "sky",
    requiredActivities: [
      {
        id: "s3-baca-bergantian",
        title: "Baca bergantian",
        todoHint: "Baca semua kalimat cerita secara bergantian.",
      },
      {
        id: "s3-diskusi",
        title: "Diskusi kelompok",
        todoHint: "Diskusikan semua pertanyaan diskusi bersama.",
      },
      {
        id: "s3-soal-cerita",
        title: "Soal Cerita",
        todoHint: "Jawab semua Soal Cerita.",
      },
    ],
  },
  "puncak-tantangan": {
    id: "puncak-tantangan",
    number: 4,
    title: "Puncak Tantangan & Refleksi",
    shortTitle: "Puncak Tantangan",
    path: "/pos/puncak-tantangan",
    goal: "Menceritakan kembali atau menulis kata/kalimat sederhana dan merefleksikan perasaan belajar.",
    intro: "Kerjakan misi tim, lalu ceritakan perasaan kalian hari ini.",
    theme: "lavender",
    requiredActivities: [
      {
        id: "s4-kuis-evaluasi",
        title: "Kuis Evaluasi",
        todoHint: "Selesaikan Kuis Evaluasi di Puncak Tantangan.",
      },
      {
        id: "s4-misi-kelompok",
        title: "Misi kelompok",
        todoHint: "Selesaikan misi: bercerita ulang atau menulis 1–2 kalimat.",
      },
      {
        id: "s4-perasaan",
        title: "Pilih perasaan",
        todoHint: "Pilih perasaan belajar kelompok kalian.",
      },
    ],
  },
};

export function getStationByPathSlug(slug: string | undefined): StationDefinition | undefined {
  return STATION_ORDER.map((id) => STATIONS[id]).find((station) => station.id === slug);
}
