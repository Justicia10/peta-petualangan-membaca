import { describe, expect, it } from "vitest";
import { STATION1_QUIZ } from "../data/station1";
import { SYLLABLE_WORDS } from "../data/station2";
import { isChoiceCorrect, isRetellOrderCorrect, isSyllableOrderCorrect } from "./answers";
import { splitSentence } from "./vocabulary";

describe("pemeriksaan jawaban", () => {
  it("TC-007/TC-008: pilihan diperiksa berdasarkan data konten", () => {
    const question = STATION1_QUIZ[0];
    expect(isChoiceCorrect(question, question.correctOptionId)).toBe(true);
    expect(isChoiceCorrect(question, "q")).toBe(false);
  });

  it("TC-009: urutan suku kata harus tepat", () => {
    const baju = SYLLABLE_WORDS.find((w) => w.word === "baju")!;
    expect(isSyllableOrderCorrect(baju, ["ba", "ju"])).toBe(true);
    expect(isSyllableOrderCorrect(baju, ["ju", "ba"])).toBe(false);
    expect(isSyllableOrderCorrect(baju, ["ba"])).toBe(false);
  });

  it("kata contoh dari bahan ajar dipertahankan", () => {
    expect(SYLLABLE_WORDS.map((w) => w.correctSyllables.join("-"))).toEqual([
      "ba-ju",
      "cu-ci",
      "nga-ji",
      "nya-pu",
      "se-hat",
    ]);
    for (const word of SYLLABLE_WORDS) {
      for (const syllable of word.correctSyllables) expect(word.availableSyllables).toContain(syllable);
    }
  });

  it("seluruh materi berstatus final", () => {
    expect(STATION1_QUIZ.every((q) => q.contentStatus === "approved")).toBe(true);
    expect(SYLLABLE_WORDS.every((q) => q.contentStatus === "approved")).toBe(true);
  });
});

describe("misi menceritakan kembali", () => {
  it("urutan alur cerita harus tepat", () => {
    expect(isRetellOrderCorrect(["bangun", "cuci", "sapu", "bantu"])).toBe(true);
    expect(isRetellOrderCorrect(["cuci", "bangun", "sapu", "bantu"])).toBe(false);
    expect(isRetellOrderCorrect(["bangun"])).toBe(false);
  });
});

describe("kata sulit", () => {
  it("memecah kalimat dan menandai kata sulit utuh", () => {
    const parts = splitSentence("Dina mencuci tangan dengan sabun.", [
      { word: "sabun", meaning: "x", contentStatus: "draft" },
    ]);
    expect(parts.map((p) => p.text)).toEqual(["Dina mencuci tangan dengan ", "sabun", "."]);
    expect(parts[1].vocabulary?.word).toBe("sabun");
  });
});
