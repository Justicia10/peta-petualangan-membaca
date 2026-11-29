import type { ChoiceQuestion, SyllableQuestion } from "../types/content";
import { audioAsset, imageAsset, PLANNED_AUDIO, PLANNED_IMAGES } from "./assetManifest";

/**
 * Materi Pos 2 — Hutan Suku Kata.
 * Kelima kata (ba-ju, cu-ci, nga-ji, nya-pu, se-hat) tercantum di bahan ajar.
 * Seluruh materi berstatus final (approved).
 * Pengecoh hanya diambil dari suku kata kelima kata tersebut (tidak menambah kata baru).
 */
const syllableAudio = (syllables: string[]) =>
  Object.fromEntries(syllables.map((s) => [s, audioAsset(PLANNED_AUDIO.syllable(s))]));

const word = (
  wordText: string,
  correctSyllables: string[],
  distractors: string[],
  imageLabel: string,
  meaningHint: string,
): SyllableQuestion => {
  const available = [...correctSyllables, ...distractors];
  return {
    id: `s2-${wordText}`,
    word: wordText,
    correctSyllables,
    // Urutan tampil ditetapkan di data agar konsisten dan mudah diuji.
    availableSyllables: [available[1], available[2], available[0], available[3]],
    imageSrc: imageAsset(PLANNED_IMAGES.word(wordText)),
    imageLabel,
    meaningHint,
    audioSrc: audioAsset(PLANNED_AUDIO.word(wordText)),
    syllableAudio: syllableAudio(available),
    feedback: {
      correct: `Hebat! ${correctSyllables.join("-")} menjadi ${wordText}.`,
      incorrect: "Hampir! Susunannya belum pas. Coba lagi, ya.",
      hint: `Kata ini diawali suku kata "${correctSyllables[0]}".`,
    },
    contentStatus: "approved",
  };
};

export const SYLLABLE_WORDS: SyllableQuestion[] = [
  word("baju", ["ba", "ju"], ["ci", "pu"], "Gambar baju", "Kita memakainya setiap hari."),
  word("cuci", ["cu", "ci"], ["ba", "hat"], "Gambar mencuci tangan", "Kita melakukannya agar tangan bersih."),
  word("ngaji", ["nga", "ji"], ["nya", "ju"], "Gambar anak mengaji", "Kegiatan membaca kitab suci bersama."),
  word("nyapu", ["nya", "pu"], ["nga", "se"], "Gambar sapu", "Membersihkan lantai dengan sapu."),
  word("sehat", ["se", "hat"], ["cu", "ji"], "Gambar anak sehat", "Badan kuat dan tidak sakit."),
];

export const STATION2_QUIZ: ChoiceQuestion[] = [
  {
    id: "s2-q1",
    prompt: "Suku kata apa yang hilang?",
    display: "ba – ___ = baju",
    options: [
      { id: "ju", label: "ju" },
      { id: "ji", label: "ji" },
      { id: "pu", label: "pu" },
    ],
    correctOptionId: "ju",
    feedback: {
      correct: "Pas sekali! ba-ju.",
      incorrect: "Belum pas. Coba baca pelan-pelan: ba… ?",
      hint: "Ucapkan kata baju, dengarkan bunyi akhirnya.",
    },
    contentStatus: "approved",
  },
  {
    id: "s2-q2",
    prompt: "Suku kata apa yang hilang?",
    display: "___ – hat = sehat",
    options: [
      { id: "se", label: "se" },
      { id: "cu", label: "cu" },
      { id: "nya", label: "nya" },
    ],
    correctOptionId: "se",
    feedback: {
      correct: "Hebat! se-hat.",
      incorrect: "Hampir! Coba dengarkan bunyi awalnya.",
      hint: "Ucapkan kata sehat pelan-pelan.",
    },
    contentStatus: "approved",
  },
  {
    id: "s2-q3",
    prompt: "Gabungan suku kata mana yang benar?",
    display: "nyapu",
    options: [
      { id: "nya-pu", label: "nya-pu" },
      { id: "nga-pu", label: "nga-pu" },
      { id: "nya-ju", label: "nya-ju" },
    ],
    correctOptionId: "nya-pu",
    feedback: {
      correct: "Luar biasa! nya-pu.",
      incorrect: "Belum tepat. Ingat bunyi ny dan ng berbeda, ya.",
      hint: "nyapu diawali bunyi ny.",
    },
    contentStatus: "approved",
  },
  {
    id: "s2-q4",
    prompt: "Gabungan suku kata mana yang benar?",
    display: "cuci",
    options: [
      { id: "cu-ji", label: "cu-ji" },
      { id: "cu-ci", label: "cu-ci" },
      { id: "ci-cu", label: "ci-cu" },
    ],
    correctOptionId: "cu-ci",
    feedback: {
      correct: "Tepat! cu-ci.",
      incorrect: "Coba lagi. Perhatikan urutannya, ya.",
      hint: "cuci diawali suku kata cu.",
    },
    contentStatus: "approved",
  },
];
