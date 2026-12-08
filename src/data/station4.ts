import type { ChoiceQuestion, FeelingOption, RetellEvent, RetellRubric } from "../types/content";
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
 * Misi Menceritakan Kembali (CR-10): kelompok menceritakan kembali "Rumah Sehat Dina" dengan
 * suara atau tulisan. Kejadian di bawah diambil dari kalimat cerita Pos 3.
 */
export const RETELL_EVENTS: RetellEvent[] = [
  { id: "bangun", text: "Dina bangun pagi-pagi." },
  { id: "cuci", text: "Dina mencuci tangan dengan sabun." },
  { id: "sapu", text: "Ibu menyapu halaman rumah." },
  { id: "bantu", text: "Dina membantu ibu agar rumah sehat." },
];

/**
 * Rubrik pemeriksaan cerita ulang. STATUS: draft — kata kunci dan jumlah minimum ide perlu
 * dikonfirmasi guru/penyusun (lihat docs/CONTENT_STATUS.md). Satu ide dianggap disebut bila
 * salah satu kata kuncinya muncul (bentuk berimbuhan seperti "mencuci" tetap dikenali).
 */
export const RETELL_RUBRIC: RetellRubric = {
  contentStatus: "draft",
  minIdeas: 3,
  minWords: 4,
  ideas: [
    { id: "bangun", label: "Dina bangun pagi", keywords: ["bangun", "pagi"] },
    { id: "cuci", label: "Dina mencuci tangan dengan sabun", keywords: ["cuci", "sabun", "tangan"] },
    { id: "sapu", label: "Ibu menyapu halaman", keywords: ["sapu", "nyapu", "halaman"] },
    { id: "bantu", label: "Dina membantu ibu agar rumah sehat", keywords: ["bantu", "tolong", "sehat"] },
  ],
};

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
