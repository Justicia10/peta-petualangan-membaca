import type { SyllableQuestion } from "../types/content";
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
