import { afterEach, describe, expect, it, vi } from "vitest";
import { createInitialProgress } from "../utils/progress";
import { clearState, createEmptyState, loadState, parseState, saveState, STORAGE_KEY } from "./storage";

const sampleState = () => ({
  ...createEmptyState(),
  activeSession: {
    id: "s1",
    groupName: "Pelangi",
    members: ["Ani", "Budi", "Citra", "Dodi"],
    readingOrder: ["Ani", "Budi", "Citra", "Dodi"],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  progress: createInitialProgress(),
});

afterEach(() => vi.restoreAllMocks());

describe("storage", () => {
  it("TC-015: state tersimpan dapat dipulihkan", () => {
    const state = sampleState();
    state.progress.stations["gerbang-huruf"].completedActivityIds = ["s1-misi-bunyi"];
    expect(saveState(state)).toBe(true);
    const loaded = loadState();
    expect(loaded.status).toBe("restored");
    expect(loaded.state.activeSession?.groupName).toBe("Pelangi");
    expect(loaded.state.progress?.stations["gerbang-huruf"].completedActivityIds).toEqual(["s1-misi-bunyi"]);
  });

  it("tanpa data → status empty", () => {
    expect(loadState().status).toBe("empty");
  });

  it("TC-017: JSON rusak tidak membuat crash", () => {
    window.localStorage.setItem(STORAGE_KEY, "{bukan json");
    const loaded = loadState();
    expect(loaded.status).toBe("corrupted");
    expect(loaded.state.activeSession).toBeNull();
  });

  it("bentuk data salah dianggap rusak", () => {
    expect(parseState(JSON.stringify({ schemaVersion: 2, activeSession: { id: 3 }, progress: null, reflection: null })).status).toBe(
      "corrupted",
    );
  });

  it("versi skema lama/tidak dikenal ditangani", () => {
    expect(parseState(JSON.stringify({ schemaVersion: 99 })).status).toBe("unsupported-version");
    expect(parseState(JSON.stringify({ schemaVersion: 1 })).status).toBe("unsupported-version");
  });

  it("localStorage gagal → saveState mengembalikan false tanpa melempar", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceeded");
    });
    expect(saveState(sampleState())).toBe(false);
  });

  it("localStorage tidak dapat dibaca → status unavailable", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    expect(loadState().status).toBe("unavailable");
  });

  it("clearState menghapus key", () => {
    saveState(sampleState());
    clearState();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
