import { describe, expect, it } from "vitest";
import { EVALUATION_QUIZ } from "../data/station4";
import { PASS_SCORE } from "../data/stations";
import {
  calculateScore,
  createInitialProgress,
  getRecommendedStation,
  getStationStatus,
  isPassingScore,
  isStationComplete,
} from "./progress";

const allCorrect = Object.fromEntries(EVALUATION_QUIZ.map((q) => [q.id, q.correctOptionId]));

describe("progress", () => {
  it("pos pertama direkomendasikan di awal", () => {
    expect(getRecommendedStation(createInitialProgress())).toBe("gerbang-huruf");
  });

  it("rekomendasi berpindah ke pos berikutnya yang belum selesai", () => {
    const progress = createInitialProgress();
    progress.stations["gerbang-huruf"].completed = true;
    expect(getRecommendedStation(progress)).toBe("hutan-suku-kata");
  });

  it("status pos memakai tiga keadaan", () => {
    const progress = createInitialProgress();
    expect(getStationStatus(progress, "kampung-cerita")).toBe("not-started");
    progress.stations["kampung-cerita"].started = true;
    expect(getStationStatus(progress, "kampung-cerita")).toBe("in-progress");
  });

  it("pos selesai hanya jika misinya selesai", () => {
    expect(isStationComplete("gerbang-huruf", [])).toBe(false);
    expect(isStationComplete("gerbang-huruf", ["s1-misi-bunyi"])).toBe(true);
    expect(isStationComplete("puncak-tantangan", ["s4-cerita-ulang", "s4-perasaan"])).toBe(false);
  });
});

describe("skor kuis evaluasi akhir", () => {
  it("menghitung skor 0–100", () => {
    expect(calculateScore(EVALUATION_QUIZ, allCorrect)).toBe(100);
    expect(calculateScore(EVALUATION_QUIZ, {})).toBe(0);
    expect(calculateScore(EVALUATION_QUIZ, { ...allCorrect, e1: "b", e2: "b" })).toBe(60);
  });

  it(`TC-012/TC-013: batas berhasil ${PASS_SCORE}`, () => {
    expect(isPassingScore(80)).toBe(true);
    expect(isPassingScore(70)).toBe(true);
    expect(isPassingScore(60)).toBe(false);
    expect(isPassingScore(null)).toBe(false);
  });
});
