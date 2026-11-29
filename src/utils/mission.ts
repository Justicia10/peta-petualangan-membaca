import { MISSION } from "../data/station4";

/** Menghitung kalimat sederhana: dipisah oleh . ! ? atau baris baru. */
export function countSentences(text: string): number {
  return text
    .split(/[.!?\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

/** Tulisan misi: 1–2 kata/kalimat sederhana. Mengembalikan pesan ramah atau `null` jika valid. */
export function validateMissionText(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return "Tulis paling sedikit satu kata, ya.";
  if (trimmed.length > MISSION.write.maxLength) return "Tulisannya terlalu panjang. Cukup 1–2 kalimat saja.";
  if (countSentences(trimmed) > 2) return "Cukup 1–2 kalimat saja, ya.";
  return null;
}
