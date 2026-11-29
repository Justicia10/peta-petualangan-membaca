import type { VocabularyItem } from "../types/content";

export type SentencePart = { text: string; vocabulary?: VocabularyItem };

/** Memecah kalimat menjadi potongan teks biasa dan kata sulit (pencocokan kata utuh, tanpa beda huruf besar). */
export function splitSentence(sentence: string, vocabulary: VocabularyItem[]): SentencePart[] {
  if (vocabulary.length === 0) return [{ text: sentence }];
  const escaped = vocabulary.map((item) => item.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(?<![\\p{L}])(${escaped.join("|")})(?![\\p{L}])`, "giu");
  const parts: SentencePart[] = [];
  let lastIndex = 0;
  for (const match of sentence.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push({ text: sentence.slice(lastIndex, index) });
    const found = vocabulary.find((item) => item.word.toLowerCase() === match[0].toLowerCase());
    parts.push({ text: match[0], vocabulary: found });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < sentence.length) parts.push({ text: sentence.slice(lastIndex) });
  return parts;
}
