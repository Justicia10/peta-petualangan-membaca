import type { RetellIdea, RetellRubric } from "../types/content";

/**
 * Pemeriksa cerita ulang (CR-10). Antarmuka ini sengaja dipisah agar penilai lain (mis. yang
 * disetujui sekolah) bisa dipasang tanpa mengubah komponen. Implementasi bawaan hanya
 * mencocokkan kata kunci secara lokal di peramban — BUKAN AI dan tidak mengirim data ke mana pun.
 */
export interface RetellEvaluation {
  passed: boolean;
  /** Ide cerita yang sudah disebut. */
  matchedIdeas: RetellIdea[];
  /** Ide cerita yang belum disebut. */
  missingIdeas: RetellIdea[];
  wordCount: number;
  /** Alasan bila belum lolos. */
  reason: "ok" | "empty" | "too-short" | "few-ideas";
}

export interface RetellEvaluator {
  evaluate(text: string, rubric: RetellRubric): RetellEvaluation;
}

/** Huruf kecil, tanpa tanda baca, tanda hubung dipertahankan sebagai pemisah kata. */
export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean);
}

/**
 * Kata kunci cocok bila muncul di dalam kata (mis. "cuci" ⊂ "mencuci", "bantu" ⊂ "membantu"),
 * sehingga bentuk berimbuhan dan kalimat dengan bahasa sendiri tetap dikenali.
 */
function mentions(words: string[], keyword: string): boolean {
  const key = keyword.toLowerCase();
  return words.some((word) => word.includes(key));
}

export const keywordRetellEvaluator: RetellEvaluator = {
  evaluate(text, rubric) {
    const words = normalizeWords(text);
    const matchedIdeas = rubric.ideas.filter((idea) => idea.keywords.some((keyword) => mentions(words, keyword)));
    const missingIdeas = rubric.ideas.filter((idea) => !matchedIdeas.includes(idea));
    let reason: RetellEvaluation["reason"] = "ok";
    if (words.length === 0) reason = "empty";
    else if (words.length < rubric.minWords) reason = "too-short";
    else if (matchedIdeas.length < rubric.minIdeas) reason = "few-ideas";
    return { passed: reason === "ok", matchedIdeas, missingIdeas, wordCount: words.length, reason };
  },
};

/** Umpan balik ramah anak: sebut satu ide yang sudah ada dan satu ide yang masih terlewat. */
export function describeEvaluation(result: RetellEvaluation): string {
  if (result.reason === "empty") return "Belum ada cerita. Yuk, tekan Mulai Bercerita atau tulis ceritanya dulu!";
  const praise = result.matchedIdeas[0] ? `Bagus! Kalian sudah menceritakan bagian "${result.matchedIdeas[0].label}".` : "";
  if (result.passed) {
    const extra = result.missingIdeas[0] ? ` Kalau mau, tambahkan juga bagian "${result.missingIdeas[0].label}".` : "";
    // Kalimat "Hore! ..." sudah disampaikan pemandu; di sini cukup rincian ide.
    return `${praise}${extra}`.trim() || "Cerita kalian sudah sesuai dengan isi cerita.";
  }
  if (result.reason === "too-short") return `${praise} Ceritanya masih pendek. Yuk, ceritakan lebih banyak!`.trim();
  const missing = result.missingIdeas[0] ? ` Coba tambahkan bagian "${result.missingIdeas[0].label}".` : "";
  return `${praise || "Ceritanya sudah dimulai!"}${missing}`.trim();
}
