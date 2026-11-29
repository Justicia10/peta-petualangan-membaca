/**
 * Audio manager terpusat. Hanya ada satu elemen audio aktif sehingga audio
 * tidak pernah bertumpuk: memutar audio baru selalu menghentikan audio sebelumnya.
 *
 * - Audio "material" (pelafalan, narasi) selalu boleh diputar karena dipicu klik pengguna.
 * - Audio "effect" (pujian/penyemangat/latar) tidak diputar ketika suara efek dibisukan.
 */
export type AudioStatus = "idle" | "loading" | "playing" | "paused" | "ended" | "error";
export type AudioChannel = "material" | "effect";

export interface AudioState {
  currentId: string | null;
  currentSrc: string | null;
  status: AudioStatus;
  effectsMuted: boolean;
}

export interface AudioElementLike {
  src: string;
  currentTime: number;
  play: () => Promise<void> | void;
  pause: () => void;
  load: () => void;
  addEventListener: (type: string, listener: () => void) => void;
}

type Listener = (state: AudioState) => void;

export class AudioManager {
  private element: AudioElementLike | null = null;
  private state: AudioState = { currentId: null, currentSrc: null, status: "idle", effectsMuted: false };
  private listeners = new Set<Listener>();
  private readonly createElement: () => AudioElementLike | null;

  constructor(createElement?: () => AudioElementLike | null) {
    this.createElement =
      createElement ??
      (() => (typeof Audio === "undefined" ? null : (new Audio() as unknown as AudioElementLike)));
  }

  getState = (): AudioState => this.state;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private setState(patch: Partial<AudioState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener(this.state));
  }

  private ensureElement(): AudioElementLike | null {
    if (this.element) return this.element;
    const element = this.createElement();
    if (!element) return null;
    element.addEventListener("playing", () => this.setState({ status: "playing" }));
    element.addEventListener("pause", () => {
      if (this.state.status === "playing") this.setState({ status: "paused" });
    });
    element.addEventListener("ended", () => this.setState({ status: "ended" }));
    element.addEventListener("error", () => this.setState({ status: "error" }));
    this.element = element;
    return element;
  }

  /** Memutar audio. Mengembalikan `false` jika tidak diputar (tanpa sumber/dibisukan/gagal). */
  play(src: string | undefined, id: string, channel: AudioChannel = "material"): boolean {
    if (!src) return false;
    if (channel === "effect" && this.state.effectsMuted) return false;
    const element = this.ensureElement();
    if (!element) {
      this.setState({ currentId: id, currentSrc: src, status: "error" });
      return false;
    }
    element.pause();
    element.src = src;
    element.currentTime = 0;
    this.setState({ currentId: id, currentSrc: src, status: "loading" });
    try {
      const result = element.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => {
          if (this.state.currentId === id) this.setState({ status: "error" });
        });
      }
    } catch {
      this.setState({ status: "error" });
      return false;
    }
    return true;
  }

  pause() {
    if (!this.element || this.state.status !== "playing") return;
    this.element.pause();
    this.setState({ status: "paused" });
  }

  resume() {
    if (!this.element || this.state.status !== "paused") return;
    const result = this.element.play();
    this.setState({ status: "playing" });
    if (result && typeof result.catch === "function") {
      result.catch(() => this.setState({ status: "error" }));
    }
  }

  replay() {
    const { currentSrc, currentId } = this.state;
    if (currentSrc && currentId) this.play(currentSrc, currentId, "material");
  }

  stop() {
    if (this.element) {
      this.element.pause();
      this.element.currentTime = 0;
    }
    this.setState({ currentId: null, currentSrc: null, status: "idle" });
  }

  setEffectsMuted(muted: boolean) {
    if (muted && this.state.currentId?.startsWith("effect:")) this.stop();
    this.setState({ effectsMuted: muted });
  }
}
