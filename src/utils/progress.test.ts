import { describe, expect, it } from "vitest";
import { STATION_ORDER, STATIONS } from "../data/stations";
import type { LearningProgress } from "../types/session";
import {
  createInitialProgress,
  evaluateCheckpoint,
  getRecommendedStation,
  getStationStatus,
  isStationComplete,
} from "./progress";

function completeAll(): LearningProgress {
  const progress = createInitialProgress();
  for (const id of STATION_ORDER) {
    progress.stations[id] = {
      started: true,
      completed: true,
      attempts: 0,
      completedActivityIds: STATIONS[id].requiredActivities.map((a) => a.id),
    };
  }
  return progress;
}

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

  it("pos selesai hanya jika semua aktivitas wajib selesai", () => {
    expect(isStationComplete("gerbang-huruf", ["s1-kenali-huruf"])).toBe(false);
    expect(isStationComplete("gerbang-huruf", ["s1-kenali-huruf", "s1-latihan-bunyi"])).toBe(true);
  });

  it("TC-012: checkpoint belum tuntas jika ada aktivitas wajib belum selesai", () => {
    const progress = completeAll();
    progress.stations["kampung-cerita"].completedActivityIds = ["s3-baca-bergantian"];
    // Kunjungan halaman (started) tidak cukup.
    progress.stations["kampung-cerita"].started = true;
    const result = evaluateCheckpoint(progress);
    expect(result.ready).toBe(false);
    expect(result.pending.map((p) => p.activity.id)).toEqual(["s3-diskusi", "s3-soal-cerita"]);
  });

  it("TC-013: checkpoint tuntas jika semua aktivitas wajib selesai", () => {
    expect(evaluateCheckpoint(completeAll())).toEqual({ ready: true, pending: [] });
  });
});
