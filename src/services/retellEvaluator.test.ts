import { describe, expect, it } from "vitest";
import { RETELL_RUBRIC } from "../data/station4";
import { describeEvaluation, keywordRetellEvaluator, normalizeWords } from "./retellEvaluator";

const evaluate = (text: string) => keywordRetellEvaluator.evaluate(text, RETELL_RUBRIC);

describe("pemeriksa cerita ulang (CR-10)", () => {
  it("menormalkan huruf besar, tanda baca, dan tanda hubung", () => {
    expect(normalizeWords("Pagi-pagi, DINA bangun!")).toEqual(["pagi", "pagi", "dina", "bangun"]);
  });

  it("menerima parafrase dengan kata berimbuhan", () => {
    const result = evaluate("Waktu pagi Dina sudah bangun. Dia mencuci tangannya pakai sabun. Ibunya sedang menyapu.");
    expect(result.passed).toBe(true);
    expect(result.matchedIdeas.map((idea) => idea.id)).toEqual(["bangun", "cuci", "sapu"]);
    expect(result.missingIdeas.map((idea) => idea.id)).toEqual(["bantu"]);
  });

  it("cerita kosong, terlalu pendek, atau kurang ide belum lolos", () => {
    expect(evaluate("   ").reason).toBe("empty");
    expect(evaluate("Dina bangun").reason).toBe("too-short");
    const few = evaluate("Dina bangun pagi lalu bermain bola.");
    expect(few.reason).toBe("few-ideas");
    expect(few.passed).toBe(false);
  });

  it("umpan balik menyebut ide yang sudah ada dan satu ide yang terlewat", () => {
    const message = describeEvaluation(evaluate("Dina bangun pagi lalu bermain bola."));
    expect(message).toContain('"Dina bangun pagi"');
    expect(message).toContain('Coba tambahkan bagian "Dina mencuci tangan dengan sabun"');
    expect(describeEvaluation(evaluate(""))).toMatch(/Belum ada cerita/);
  });

  it("rubrik masih ditandai draft sampai dikonfirmasi guru", () => {
    expect(RETELL_RUBRIC.contentStatus).toBe("draft");
  });
});
