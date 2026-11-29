import type { ChoiceQuestion, FeelingOption } from "../types/content";
import { audioAsset, PLANNED_AUDIO } from "./assetManifest";

/**
 * Materi Pos 4 — Puncak Tantangan, Evaluasi & Refleksi.
 * Label perasaan (Senang & Lancar, Mulai Bisa, Masih Bingung) dan teks pertanyaan
 * perasaan diambil dari storyboard. Seluruh materi berstatus final (approved).
 */
export const FEELING_PROMPT =
  "Hebat! Bagaimana perasaanmu setelah berpetualang membaca hari ini?";

export const FEELINGS: FeelingOption[] = [
  {
    id: "happy",
    label: "Senang & Lancar",
    emoji: "😄",
    message: "Wah, hebat sekali! Kalian membaca dengan lancar. Terus semangat, ya!",
    audioSrc: audioAsset(PLANNED_AUDIO.feeling("happy")),
  },
  {
    id: "learning",
    label: "Mulai Bisa",
    emoji: "🙂",
    message: "Bagus! Kalian sudah mulai bisa. Sedikit latihan lagi pasti makin lancar.",
    audioSrc: audioAsset(PLANNED_AUDIO.feeling("learning")),
  },
  {
    id: "confused",
    label: "Masih Bingung",
    emoji: "🤔",
    message:
      "Tidak apa-apa merasa bingung. Itu tanda kalian sedang belajar. Ayo minta bantuan guru dan coba lagi bersama!",
    audioSrc: audioAsset(PLANNED_AUDIO.feeling("confused")),
  },
];

export const MISSION = {
  title: "Misi Tim Puncak",
  description: "Pilih satu misi dan kerjakan bersama kelompok.",
  oral: {
    label: "Cerita Ulang",
    steps: [
      "Ingat lagi cerita di Kampung Cerita.",
      "Setiap teman menceritakan satu bagian dengan kata-kata sendiri.",
      "Teman lain menyimak dengan baik.",
    ],
    confirmLabel: "Kami sudah bercerita ulang",
  },
  write: {
    label: "Menulis",
    instruction: "Tulis 1–2 kata atau kalimat sederhana tentang cerita atau pelajaran hari ini.",
    placeholder: "Contoh: Aku cuci tangan.",
    maxLength: 160,
  },
  contentStatus: "approved" as const,
};

export const EVALUATION_QUIZ: ChoiceQuestion[] = [
  {
    id: "s4-q1",
    prompt: "Mana huruf d?",
    options: ["b", "d", "p", "q"].map((id) => ({ id, label: id })),
    correctOptionId: "d",
    feedback: {
      correct: "Hebat! Itu huruf d.",
      incorrect: "Hampir! Ingat, perut huruf d di kiri bawah.",
      hint: "Tongkat ke atas, perut di kiri.",
    },
    contentStatus: "approved",
  },
  {
    id: "s4-q2",
    prompt: "Susunan suku kata mana yang benar untuk kata ngaji?",
    options: [
      { id: "nga-ji", label: "nga-ji" },
      { id: "nya-ji", label: "nya-ji" },
      { id: "ji-nga", label: "ji-nga" },
    ],
    correctOptionId: "nga-ji",
    feedback: {
      correct: "Tepat! nga-ji.",
      incorrect: "Belum pas. Ucapkan pelan-pelan: nga… ji.",
      hint: "ngaji diawali bunyi ng.",
    },
    contentStatus: "approved",
  },
  {
    id: "s4-q3",
    prompt: "Di cerita, apa yang dilakukan Dina agar sehat?",
    options: [
      { id: "cuci", label: "Mencuci tangan dengan sabun" },
      { id: "main", label: "Bermain di jalan" },
      { id: "tidur", label: "Tidur sepanjang hari" },
    ],
    correctOptionId: "cuci",
    feedback: {
      correct: "Benar! Dina mencuci tangan dengan sabun.",
      incorrect: "Coba ingat lagi cerita di Kampung Cerita.",
      hint: "Lihat kalimat kedua cerita Dina.",
    },
    contentStatus: "approved",
  },
];
