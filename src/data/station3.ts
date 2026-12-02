import type { StoryContent } from "../types/content";
import { audioAsset, imageAsset, PLANNED_AUDIO, PLANNED_IMAGES } from "./assetManifest";

/**
 * Materi Pos 3 — Kampung Kata, Cerita & Diskusi CIRC.
 * Cerita bertema kesehatan & keluarga, memakai kata dari Pos 2 (cuci, nyapu, sehat).
 * Seluruh materi berstatus final (approved).
 */
export const STORY: StoryContent = {
  id: "cerita-rumah-sehat",
  title: "Rumah Sehat Dina",
  theme: "health",
  sentences: [
    "Pagi ini Dina bangun lebih awal.",
    "Dina mencuci tangan dengan sabun.",
    "Ibu menyapu halaman rumah.",
    "Dina membantu ibu agar rumah tetap sehat.",
  ],
  imageSrc: imageAsset(PLANNED_IMAGES.story("cerita-rumah-sehat")),
  imageLabel: "Ilustrasi Dina dan ibu membersihkan rumah",
  audioSrc: audioAsset(PLANNED_AUDIO.story("cerita-rumah-sehat")),
  vocabulary: [
    {
      word: "sabun",
      meaning: "Benda untuk membersihkan tangan dan badan dari kuman.",
      imageSrc: imageAsset(PLANNED_IMAGES.vocabulary("sabun")),
      contentStatus: "approved",
    },
    {
      word: "halaman",
      meaning: "Tanah di depan atau di sekitar rumah.",
      imageSrc: imageAsset(PLANNED_IMAGES.vocabulary("halaman")),
      contentStatus: "approved",
    },
    {
      word: "membantu",
      meaning: "Ikut menolong orang lain bekerja.",
      imageSrc: imageAsset(PLANNED_IMAGES.vocabulary("membantu")),
      contentStatus: "approved",
    },
  ],
  discussionPrompts: [
    "Siapa saja yang ada di dalam cerita?",
    "Apa yang dilakukan Dina dan ibu?",
    "Apa yang kalian lakukan di rumah agar tetap sehat?",
  ],
  questions: [
    {
      id: "s3-q1",
      prompt: "Dina mencuci tangan dengan apa?",
      options: [
        { id: "sabun", label: "Sabun" },
        { id: "sapu", label: "Sapu" },
        { id: "baju", label: "Baju" },
      ],
      correctOptionId: "sabun",
      feedback: {
        correct: "Benar! Dina mencuci tangan dengan sabun.",
        incorrect: "Belum tepat. Ayo baca lagi kalimat kedua.",
        hint: "Lihat kalimat kedua cerita.",
      },
      contentStatus: "approved",
    },
    {
      id: "s3-q2",
      prompt: "Siapa yang menyapu halaman rumah?",
      options: [
        { id: "dina", label: "Dina" },
        { id: "ibu", label: "Ibu" },
        { id: "ayah", label: "Ayah" },
      ],
      correctOptionId: "ibu",
      feedback: {
        correct: "Tepat! Ibu yang menyapu halaman.",
        incorrect: "Hampir! Coba cari kata menyapu di cerita.",
        hint: "Lihat kalimat ketiga cerita.",
      },
      contentStatus: "approved",
    },
    {
      id: "s3-q3",
      prompt: "Mengapa Dina membantu ibu?",
      options: [
        { id: "bermain", label: "Agar bisa bermain" },
        { id: "sehat", label: "Agar rumah tetap sehat" },
        { id: "tidur", label: "Agar cepat tidur" },
      ],
      correctOptionId: "sehat",
      feedback: {
        correct: "Hebat! Agar rumah tetap sehat.",
        incorrect: "Belum pas. Diskusikan lagi bersama kelompok, ya.",
        hint: "Lihat kalimat terakhir cerita.",
      },
      contentStatus: "approved",
    },
  ],
  contentStatus: "approved",
};

/** Langkah diskusi CIRC (storyboard L-06, panel kanan). */
export const CIRC_STEPS = [
  "Baca bergantian: satu teman membaca satu kalimat.",
  "Teman yang lain menyimak dengan baik.",
  "Klik kata bergaris bawah jika belum tahu artinya.",
];
