import type { ChoiceQuestion, FeelingOption, RetellEvent } from "../types/content";
import { guideLine } from "./assetManifest";

/**
 * Materi Pos 4 — Puncak Tantangan, Misi Menceritakan Kembali, Evaluasi & Refleksi (L-07).
 * Label perasaan dan naskah pemandu mengikuti storyboard.
 */
export const FEELING_PROMPT = "Bagaimana perasaan kalian setelah berpetualang membaca hari ini?";

const feeling = (
  id: FeelingOption["id"],
  label: string,
  emoji: string,
  key: "perasaanHappy" | "perasaanLearning" | "perasaanConfused",
): FeelingOption => {
  const line = guideLine(key);
  return { id, label, emoji, message: line.text, audioSrc: line.audioSrc };
};

export const FEELINGS: FeelingOption[] = [
  feeling("happy", "Senang & Lancar", "😄", "perasaanHappy"),
  feeling("learning", "Mulai Bisa", "🙂", "perasaanLearning"),
  feeling("confused", "Masih Bingung", "🤔", "perasaanConfused"),
];

/**
 * Misi Menceritakan Kembali: kelompok menyusun alur cerita "Rumah Sehat Dina"
 * sesuai urutan kejadian, lalu klik Kirim Cerita. Urutan di sini adalah kunci jawaban.
 */
export const RETELL_EVENTS: RetellEvent[] = [
  { id: "bangun", text: "Dina bangun pagi-pagi." },
  { id: "cuci", text: "Dina mencuci tangan dengan sabun." },
  { id: "sapu", text: "Ibu menyapu halaman rumah." },
  { id: "bantu", text: "Dina membantu ibu agar rumah sehat." },
];

/** Urutan tampil kartu (diacak tetap agar konsisten dan mudah diuji). */
export const RETELL_DISPLAY_ORDER = ["sapu", "bangun", "bantu", "cuci"];

const letters = ["b", "d", "p", "q"].map((id) => ({ id, label: id }));

/** Kuis Evaluasi Akhir: 5 soal, masing-masing bernilai 20 (skor 0–100). */
export const EVALUATION_QUIZ: ChoiceQuestion[] = [
  {
    id: "e1",
    prompt: "Mana huruf d? Perutnya di kiri bawah.",
    options: letters,
    correctOptionId: "d",
    feedback: { correct: "", incorrect: "" },
    contentStatus: "approved",
  },
  {
    id: "e2",
    prompt: "Mana huruf p? Tangkainya turun ke bawah.",
    options: letters,
    correctOptionId: "p",
    feedback: { correct: "", incorrect: "" },
    contentStatus: "approved",
  },
  {
    id: "e3",
    prompt: "Kata nya-pu diawali bunyi apa?",
    options: [
      { id: "ng", label: "ng" },
      { id: "ny", label: "ny" },
    ],
    correctOptionId: "ny",
    feedback: { correct: "", incorrect: "" },
    contentStatus: "approved",
  },
  {
    id: "e4",
    prompt: "Susunan suku kata mana yang benar untuk kata baju?",
    options: [
      { id: "ba-ju", label: "ba-ju" },
      { id: "ju-ba", label: "ju-ba" },
      { id: "ba-ji", label: "ba-ji" },
    ],
    correctOptionId: "ba-ju",
    feedback: { correct: "", incorrect: "" },
    contentStatus: "approved",
  },
  {
    id: "e5",
    prompt: "Di cerita, Dina mencuci tangan dengan apa?",
    options: [
      { id: "sabun", label: "Sabun" },
      { id: "sapu", label: "Sapu" },
      { id: "baju", label: "Baju" },
    ],
    correctOptionId: "sabun",
    feedback: { correct: "", incorrect: "" },
    contentStatus: "approved",
  },
];
