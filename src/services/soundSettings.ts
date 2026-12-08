/**
 * Pengaturan suara global (CLIENT_REVISION CR-03, CR-08, CR-09): setiap jenis suara
 * dapat dinyalakan/dimatikan terpisah. Disimpan di perangkat (bukan data siswa).
 */
export interface SoundSettings {
  /** Musik latar anak-anak. */
  music: boolean;
  /** Suara pemandu yang otomatis diputar (tombol speaker tetap bisa diputar manual). */
  narration: boolean;
  /** Bunyi jawaban benar / coba lagi. */
  effects: boolean;
  /** Bunyi "pop" lembut saat menekan tombol. */
  buttons: boolean;
  /** Volume musik latar 0–1. */
  musicVolume: number;
}

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  music: true,
  narration: true,
  effects: true,
  buttons: true,
  musicVolume: 0.6,
};

const STORAGE_KEY = "peta-petualangan:sound";
type Listener = (settings: SoundSettings) => void;

function read(): SoundSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SOUND_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SoundSettings>;
    const settings = { ...DEFAULT_SOUND_SETTINGS };
    for (const key of ["music", "narration", "effects", "buttons"] as const) {
      if (typeof parsed[key] === "boolean") settings[key] = parsed[key];
    }
    if (typeof parsed.musicVolume === "number" && parsed.musicVolume >= 0 && parsed.musicVolume <= 1) {
      settings.musicVolume = parsed.musicVolume;
    }
    return settings;
  } catch {
    return DEFAULT_SOUND_SETTINGS;
  }
}

export class SoundSettingsStore {
  private settings: SoundSettings;
  private listeners = new Set<Listener>();

  constructor(initial?: SoundSettings) {
    this.settings = initial ?? (typeof window === "undefined" ? DEFAULT_SOUND_SETTINGS : read());
  }

  getState = (): SoundSettings => this.settings;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  update(patch: Partial<SoundSettings>) {
    this.settings = { ...this.settings, ...patch };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // pengaturan suara tidak wajib tersimpan
    }
    this.listeners.forEach((listener) => listener(this.settings));
  }
}
