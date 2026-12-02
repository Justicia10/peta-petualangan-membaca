import { describe, expect, it, vi } from "vitest";
import { AudioManager, type AudioElementLike } from "./audioManager";

class FakeAudio implements AudioElementLike {
  src = "";
  currentTime = 0;
  playing = false;
  listeners: Record<string, Array<() => void>> = {};
  playResult: Promise<void> = Promise.resolve();
  play = vi.fn(() => {
    this.playing = true;
    this.emit("playing");
    return this.playResult;
  });
  pause = vi.fn(() => {
    this.playing = false;
  });
  load = vi.fn();
  addEventListener(type: string, listener: () => void) {
    (this.listeners[type] ??= []).push(listener);
  }
  emit(type: string) {
    this.listeners[type]?.forEach((l) => l());
  }
}

function setup() {
  const fake = new FakeAudio();
  const manager = new AudioManager(() => fake);
  return { fake, manager };
}

describe("AudioManager", () => {
  it("tidak memutar apa pun tanpa sumber audio", () => {
    const { fake, manager } = setup();
    expect(manager.play(undefined, "x")).toBe(false);
    expect(fake.play).not.toHaveBeenCalled();
  });

  it("TC-010: audio baru menghentikan audio sebelumnya (tidak bertumpuk)", () => {
    const { fake, manager } = setup();
    manager.play("/a.mp3", "a");
    manager.play("/b.mp3", "b");
    expect(fake.pause).toHaveBeenCalled();
    expect(fake.src).toBe("/b.mp3");
    expect(manager.getState().currentId).toBe("b");
  });

  it("pause, resume, dan replay", () => {
    const { fake, manager } = setup();
    manager.play("/a.mp3", "a");
    expect(manager.getState().status).toBe("playing");
    manager.pause();
    expect(manager.getState().status).toBe("paused");
    manager.resume();
    expect(manager.getState().status).toBe("playing");
    fake.currentTime = 12;
    manager.replay();
    expect(fake.currentTime).toBe(0);
  });

  it("TC-018: file audio gagal dimuat → status error", async () => {
    const { fake, manager } = setup();
    fake.play = vi.fn(() => Promise.reject(new Error("NotFound")));
    manager.play("/hilang.mp3", "hilang");
    await Promise.resolve();
    await Promise.resolve();
    expect(manager.getState().status).toBe("error");
    fake.emit("error");
    expect(manager.getState().status).toBe("error");
  });

  it("efek dibisukan tidak diputar, audio materi tetap diputar", () => {
    const { fake, manager } = setup();
    manager.setEffectsMuted(true);
    expect(manager.play("/pujian.mp3", "effect:benar", "effect")).toBe(false);
    expect(manager.play("/b.mp3", "letter:b", "material")).toBe(true);
    expect(fake.play).toHaveBeenCalledTimes(1);
  });

  it("memberi tahu pendengar saat status berubah", () => {
    const { manager } = setup();
    const listener = vi.fn();
    const unsubscribe = manager.subscribe(listener);
    manager.play("/a.mp3", "a");
    expect(listener).toHaveBeenCalled();
    unsubscribe();
  });

  it("playSequence memutar audio berikutnya setelah yang pertama selesai", () => {
    const { fake, manager } = setup();
    manager.playSequence([
      { src: "/kata.mp3", id: "kata" },
      { src: undefined, id: "kosong" },
      { src: "/pujian.mp3", id: "pujian" },
    ]);
    expect(fake.src).toBe("/kata.mp3");
    fake.emit("ended");
    expect(fake.src).toBe("/pujian.mp3");
    expect(manager.getState().currentId).toBe("pujian");
  });

  it("audio pemandu (effect) yang gagal tidak menampilkan error", async () => {
    const { fake, manager } = setup();
    fake.play = vi.fn(() => Promise.reject(new Error("NotAllowedError")));
    manager.play("/sapaan.mp3", "guide:sapaan", "effect");
    await Promise.resolve();
    await Promise.resolve();
    expect(manager.getState().status).toBe("idle");
  });
});
