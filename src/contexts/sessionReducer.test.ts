import { describe, expect, it } from "vitest";
import { createEmptyState } from "../services/storage";
import type { GroupSession } from "../types/session";
import { sessionReducer } from "./sessionReducer";

const session = (name: string): GroupSession => ({
  id: name,
  groupName: name,
  leader: "Ani",
  members: ["Ani", "Budi", "Citra", "Dodi"],
  readingOrder: ["Ani", "Budi", "Citra", "Dodi"],
  createdAt: "",
  updatedAt: "",
});

const started = () => sessionReducer(createEmptyState(), { type: "START_SESSION", session: session("Pelangi") });

describe("sessionReducer", () => {
  it("TC-004: memulai sesi membuat progres awal", () => {
    const state = started();
    expect(state.activeSession?.groupName).toBe("Pelangi");
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(false);
  });

  it("TC-011: menyelesaikan semua aktivitas wajib menandai pos selesai", () => {
    let state = started();
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-kenali-huruf" });
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(false);
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-latihan-bunyi" });
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(true);
  });

  it("membuka kembali pos selesai tidak menghapus status selesai", () => {
    let state = started();
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-kenali-huruf" });
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-latihan-bunyi" });
    state = sessionReducer(state, { type: "START_STATION", stationId: "gerbang-huruf" });
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-kenali-huruf" });
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(true);
  });

  it("giliran membaca berputar sesuai urutan", () => {
    let state = started();
    for (let i = 0; i < 5; i += 1) state = sessionReducer(state, { type: "NEXT_READER" });
    expect(state.progress?.currentReaderIndex).toBe(1);
  });

  it("TC-014: refleksi tersimpan bersama perasaan", () => {
    let state = started();
    state = sessionReducer(state, { type: "SET_FEELING", feeling: "learning" });
    state = sessionReducer(state, { type: "SAVE_REFLECTION", note: "Seru", practiceAreas: ["kampung-cerita"], commitment: "Baca tiap hari" });
    expect(state.reflection).toMatchObject({ feeling: "learning", note: "Seru", commitment: "Baca tiap hari" });
  });

  it("TC-016: sesi baru tidak membawa data sesi lama", () => {
    let state = started();
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-kenali-huruf" });
    state = sessionReducer(state, { type: "SET_FEELING", feeling: "happy" });
    state = sessionReducer(state, { type: "PASS_CHECKPOINT" });
    state = sessionReducer(state, { type: "START_SESSION", session: session("Mentari") });
    expect(state.activeSession?.groupName).toBe("Mentari");
    expect(state.progress?.stations["gerbang-huruf"].completedActivityIds).toEqual([]);
    expect(state.progress?.checkpointPassed).toBe(false);
    expect(state.reflection).toBeNull();
  });

  it("aksi tanpa sesi diabaikan", () => {
    const empty = createEmptyState();
    expect(sessionReducer(empty, { type: "NEXT_READER" })).toBe(empty);
  });

  it("RESET mengosongkan sesi", () => {
    expect(sessionReducer(started(), { type: "RESET" }).activeSession).toBeNull();
  });
});
