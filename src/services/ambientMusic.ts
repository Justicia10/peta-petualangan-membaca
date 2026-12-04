/**
 * Musik latar ambience yang hangat, disintesis langsung di browser dengan Web Audio API.
 * Tidak memakai file audio sehingga orisinal (bebas hak cipta), ringan, dan tetap jalan offline.
 *
 * Isi musik: pad akor lembut (C – Am – F – G, tiap akor ±8 detik), bas pelan, dan sesekali
 * nada "kotak musik" pentatonik. Volume rendah, otomatis mengecil saat pemandu berbicara.
 * Musik hanya mulai setelah ada klik/ketukan pertama (aturan autoplay browser).
 */
const STORAGE_KEY = "peta-petualangan:music";
const MASTER_VOLUME = 0.32;
const DUCKED_RATIO = 0.3;
const CHORD_SECONDS = 8;
const LOOKAHEAD_SECONDS = 4;

// Frekuensi (Hz). Akor: Cmaj9, Am7, Fmaj7, G6 — terdengar hangat dan tenang.
const CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 329.63, 293.66], // C3 G3 B3 E4 D4
  [110.0, 196.0, 261.63, 329.63], // A2 G3 C4 E4
  [87.31, 220.0, 261.63, 329.63], // F2 A3 C4 E4
  [98.0, 196.0, 246.94, 329.63], // G2 G3 B3 E4
];
// Nada kotak musik per akor (pentatonik C: C D E G A, oktaf 5).
const SPARKLES: number[][] = [
  [523.25, 587.33, 659.25, 783.99],
  [523.25, 659.25, 880.0, 783.99],
  [523.25, 659.25, 880.0, 698.46],
  [587.33, 783.99, 987.77, 659.25],
];

type Listener = (state: AmbientState) => void;
export interface AmbientState {
  enabled: boolean;
  playing: boolean;
}

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

function readPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function writePreference(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // preferensi suara tidak penting untuk disimpan jika storage diblokir
  }
}

export class AmbientMusic {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextChordTime = 0;
  private chordIndex = 0;
  private ducked = false;
  private state: AmbientState;
  private listeners = new Set<Listener>();
  private random: () => number;

  constructor(random: () => number = Math.random) {
    this.random = random;
    this.state = { enabled: typeof window === "undefined" ? true : readPreference(), playing: false };
  }

  getState = (): AmbientState => this.state;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private setState(patch: Partial<AmbientState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener(this.state));
  }

  /** Dipanggil dari interaksi pengguna. Aman dipanggil berkali-kali. */
  start() {
    if (!this.state.enabled || this.state.playing) return;
    const Ctor = getAudioContextCtor();
    if (!Ctor) return;
    try {
      if (!this.ctx) this.setupGraph(new Ctor());
      const ctx = this.ctx!;
      void ctx.resume?.();
      const now = ctx.currentTime;
      this.master!.gain.cancelScheduledValues(now);
      this.master!.gain.setValueAtTime(0.0001, now);
      this.master!.gain.exponentialRampToValueAtTime(this.targetVolume(), now + 3);
      this.nextChordTime = now + 0.1;
      this.schedule();
      this.timer = setInterval(() => this.schedule(), 1000);
      this.setState({ playing: true });
    } catch {
      this.setState({ playing: false });
    }
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    }
    this.setState({ playing: false });
  }

  setEnabled(enabled: boolean) {
    writePreference(enabled);
    this.setState({ enabled });
    if (enabled) this.start();
    else this.stop();
  }

  /** Kecilkan musik saat pemandu/audio materi diputar agar suara tetap jelas. */
  setDucked(ducked: boolean) {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    if (!this.ctx || !this.master || !this.state.playing) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(this.targetVolume(), now + (ducked ? 0.4 : 1.5));
  }

  /** Jeda saat tab disembunyikan, lanjut saat terlihat lagi. */
  setPageVisible(visible: boolean) {
    if (!this.ctx) return;
    if (visible && this.state.playing) void this.ctx.resume?.();
    if (!visible) void this.ctx.suspend?.();
  }

  private targetVolume() {
    return MASTER_VOLUME * (this.ducked ? DUCKED_RATIO : 1);
  }

  private setupGraph(ctx: AudioContext) {
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const compressor = ctx.createDynamicsCompressor();
    master.connect(compressor).connect(ctx.destination);

    // Bus utama → kering + gema lembut (reverb buatan dari derau yang meluruh).
    const bus = ctx.createGain();
    bus.gain.value = 1;
    const dry = ctx.createGain();
    dry.gain.value = 0.75;
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    const reverb = ctx.createConvolver();
    reverb.buffer = this.makeImpulse(ctx, 3.2);
    bus.connect(dry).connect(master);
    bus.connect(reverb).connect(wet).connect(master);

    this.master = master;
    this.bus = bus;
  }

  private makeImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i += 1) {
        data[i] = (this.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
      }
    }
    return impulse;
  }

  private schedule() {
    if (!this.ctx) return;
    while (this.nextChordTime < this.ctx.currentTime + LOOKAHEAD_SECONDS) {
      this.playChord(this.chordIndex, this.nextChordTime);
      this.nextChordTime += CHORD_SECONDS;
      this.chordIndex = (this.chordIndex + 1) % CHORDS.length;
    }
  }

  private playChord(index: number, start: number) {
    const end = start + CHORD_SECONDS + 2.5; // sedikit tumpang tindih agar mulus
    const [bass, ...upper] = CHORDS[index];

    this.pad(bass, start, end, 0.09, "sine");
    upper.forEach((frequency) => this.pad(frequency, start, end, 0.035, "triangle"));

    // 3–4 nada kotak musik tersebar dalam satu akor.
    const notes = SPARKLES[index];
    const count = 3 + Math.floor(this.random() * 2);
    for (let i = 0; i < count; i += 1) {
      const time = start + 0.8 + i * (CHORD_SECONDS / count) + this.random() * 0.6;
      const frequency = notes[Math.floor(this.random() * notes.length)];
      this.sparkle(frequency, time);
    }
  }

  private pad(frequency: number, start: number, end: number, peak: number, type: OscillatorType) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 2.2);
    gain.gain.setValueAtTime(peak, end - 3);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1100;
    filter.Q.value = 0.4;
    filter.connect(gain).connect(this.bus!);

    // Dua osilator sedikit berbeda nada → efek "chorus" hangat.
    for (const detune of [-5, 5]) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      osc.detune.value = detune;
      osc.connect(filter);
      osc.start(start);
      osc.stop(end + 0.1);
    }
  }

  private sparkle(frequency: number, start: number) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);
    gain.connect(this.bus!);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = frequency;
    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.value = frequency * 2;
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.18;
    osc.connect(gain);
    overtone.connect(overtoneGain).connect(gain);
    osc.start(start);
    overtone.start(start);
    osc.stop(start + 2.6);
    overtone.stop(start + 2.6);
  }
}
