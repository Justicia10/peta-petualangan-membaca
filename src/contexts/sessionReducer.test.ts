import { describe, expect, it } from "vitest";
import { createEmptyState } from "../services/storage";
import type { GroupSession } from "../types/session";
import { sessionReducer } from "./sessionReducer";

const session = (name: string): GroupSession => ({
  id: name,
  groupName: name,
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
    expect(state.progress?.evaluation).toEqual({ answers: {}, score: null });
  });

  it("TC-011: menyelesaikan misi menandai pos selesai dan tidak dicabut saat dibuka ulang", () => {
    let state = started();
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-misi-bunyi" });
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(true);
    state = sessionReducer(state, { type: "START_STATION", stationId: "gerbang-huruf" });
    expect(state.progress?.stations["gerbang-huruf"].completed).toBe(true);
  });

  it("skor ≥ 70 menyelesaikan kuis evaluasi; skor < 70 tidak", () => {
    let state = started();
    state = sessionReducer(state, { type: "SUBMIT_SCORE", score: 60 });
    expect(state.progress?.evaluation.score).toBe(60);
    expect(state.progress?.stations["puncak-tantangan"].completedActivityIds).not.toContain("s4-kuis-evaluasi");
    state = sessionReducer(state, { type: "SUBMIT_SCORE", score: 80 });
    expect(state.progress?.stations["puncak-tantangan"].completedActivityIds).toContain("s4-kuis-evaluasi");
  });

  it("Ulang Kuis mereset jawaban dan skor", () => {
    let state = started();
    state = sessionReducer(state, { type: "SET_EVALUATION_ANSWER", questionId: "e1", optionId: "d" });
    state = sessionReducer(state, { type: "SUBMIT_SCORE", score: 40 });
    state = sessionReducer(state, { type: "RESET_EVALUATION" });
    expect(state.progress?.evaluation).toEqual({ answers: {}, score: null });
  });

  it("TC-014: perasaan tersimpan dan menandai misi perasaan", () => {
    let state = started();
    state = sessionReducer(state, { type: "SET_FEELING", feeling: "learning" });
    expect(state.reflection?.feeling).toBe("learning");
    expect(state.progress?.stations["puncak-tantangan"].completedActivityIds).toContain("s4-perasaan");
  });

  it("giliran membaca berputar sesuai urutan", () => {
    let state = started();
    for (let i = 0; i < 5; i += 1) state = sessionReducer(state, { type: "NEXT_READER" });
    expect(state.progress?.currentReaderIndex).toBe(1);
  });

  it("TC-016: sesi baru tidak membawa data sesi lama", () => {
    let state = started();
    state = sessionReducer(state, { type: "COMPLETE_ACTIVITY", stationId: "gerbang-huruf", activityId: "s1-misi-bunyi" });
    state = sessionReducer(state, { type: "SET_FEELING", feeling: "happy" });
    state = sessionReducer(state, { type: "SUBMIT_SCORE", score: 100 });
    state = sessionReducer(state, { type: "START_SESSION", session: session("Mentari") });
    expect(state.activeSession?.groupName).toBe("Mentari");
    expect(state.progress?.stations["gerbang-huruf"].completedActivityIds).toEqual([]);
    expect(state.progress?.evaluation.score).toBeNull();
    expect(state.reflection).toBeNull();
  });

  it("aksi tanpa sesi diabaikan, RESET mengosongkan sesi", () => {
    const empty = createEmptyState();
    expect(sessionReducer(empty, { type: "NEXT_READER" })).toBe(empty);
    expect(sessionReducer(started(), { type: "RESET" }).activeSession).toBeNull();
  });
});
