import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_SOUND_SETTINGS, SoundSettingsStore } from "./soundSettings";

describe("pengaturan suara (CR-03/CR-09)", () => {
  beforeEach(() => window.localStorage.clear());

  it("default semua suara menyala", () => {
    expect(new SoundSettingsStore().getState()).toEqual(DEFAULT_SOUND_SETTINGS);
  });

  it("perubahan diingat setelah dimuat ulang dan memberi tahu pendengar", () => {
    const store = new SoundSettingsStore();
    const listener = vi.fn();
    store.subscribe(listener);
    store.update({ music: false, musicVolume: 0.3 });
    expect(listener).toHaveBeenCalled();
    expect(new SoundSettingsStore().getState()).toMatchObject({ music: false, musicVolume: 0.3, narration: true });
  });

  it("data rusak kembali ke default tanpa crash", () => {
    window.localStorage.setItem("peta-petualangan:sound", "{rusak");
    expect(new SoundSettingsStore().getState()).toEqual(DEFAULT_SOUND_SETTINGS);
  });
});
