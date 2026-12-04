import { afterEach, describe, expect, it, vi } from "vitest";
import { AmbientMusic } from "./ambientMusic";

/** AudioContext tiruan minimal untuk menguji penjadwalan tanpa suara sungguhan. */
class FakeParam {
  value = 0;
  setValueAtTime = vi.fn();
  exponentialRampToValueAtTime = vi.fn();
  cancelScheduledValues = vi.fn();
}
class FakeNode {
  gain = new FakeParam();
  frequency = new FakeParam();
  detune = new FakeParam();
  Q = new FakeParam();
  type = "";
  buffer: unknown = null;
  connect = vi.fn((target: unknown) => target);
  start = vi.fn();
  stop = vi.fn();
}
class FakeAudioContext {
  static oscillators = 0;
  currentTime = 0;
  sampleRate = 8000;
  destination = new FakeNode();
  resume = vi.fn(() => Promise.resolve());
  suspend = vi.fn(() => Promise.resolve());
  createGain = () => new FakeNode();
  createDynamicsCompressor = () => new FakeNode();
  createConvolver = () => new FakeNode();
  createBiquadFilter = () => new FakeNode();
  createOscillator = () => {
    FakeAudioContext.oscillators += 1;
    return new FakeNode();
  };
  createBuffer = (_channels: number, length: number) => ({ getChannelData: () => new Float32Array(length) });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("AmbientMusic", () => {
  it("tidak melakukan apa pun jika browser tidak mendukung Web Audio", () => {
    vi.stubGlobal("AudioContext", undefined);
    const music = new AmbientMusic();
    music.start();
    expect(music.getState().playing).toBe(false);
  });

  it("mulai memainkan akor setelah interaksi dan bisa dihentikan", () => {
    vi.useFakeTimers();
    vi.stubGlobal("AudioContext", FakeAudioContext);
    FakeAudioContext.oscillators = 0;
    const music = new AmbientMusic(() => 0.5);
    music.start();
    expect(music.getState().playing).toBe(true);
    expect(FakeAudioContext.oscillators).toBeGreaterThan(0);
    music.stop();
    expect(music.getState().playing).toBe(false);
  });

  it("pilihan mati/nyala disimpan di perangkat", () => {
    vi.stubGlobal("AudioContext", FakeAudioContext);
    const music = new AmbientMusic();
    music.setEnabled(false);
    expect(window.localStorage.getItem("peta-petualangan:music")).toBe("off");
    expect(new AmbientMusic().getState().enabled).toBe(false);
    music.start();
    expect(music.getState().playing).toBe(false);
  });

  it("mengecilkan volume saat pemandu berbicara tanpa error", () => {
    vi.useFakeTimers();
    vi.stubGlobal("AudioContext", FakeAudioContext);
    const music = new AmbientMusic(() => 0.5);
    music.start();
    expect(() => {
      music.setDucked(true);
      music.setDucked(false);
      music.setPageVisible(false);
      music.setPageVisible(true);
    }).not.toThrow();
    music.stop();
  });
});
