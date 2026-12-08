/**
 * Musik latar anak-anak (CLIENT_REVISION CR-03).
 *
 * Prioritas sumber:
 * 1. File musik dari klien (`audio/music/children-background.mp3`, bila sudah didaftarkan di
 *    assetManifest) — diputar berulang.
 * 2. Bila belum ada: lagu instrumental anak ORISINAL yang dibuat khusus untuk proyek ini dan
 *    dimainkan langsung oleh Web Audio (bebas hak cipta, tanpa file, tetap jalan offline).
 *    Nada ceria bergaya glockenspiel/xylophone, tempo sedang, dengan bagian A (melodi) dan
 *    bagian B (arpeggio lembut) bergantian agar tidak cepat membosankan.
 *
 * Musik bervolume rendah, mengecil saat pemandu/cerita/umpan balik diputar, jeda saat tab
 * tidak terlihat, dan hanya mulai setelah interaksi pertama (aturan autoplay browser).
 */
import { getSharedAudioContext } from "./audioContext";

const BASE_VOLUME = 0.34;
const DUCKED_RATIO = 0.22;
const TEMPO = 104;
const BEAT = 60 / TEMPO;
const BAR = BEAT * 4;
const LOOKAHEAD = 2.5;

// Frekuensi nada.
const N: Record<string, number> = {
  G3: 196.0, A3: 220.0, B3: 246.94, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G2: 98.0, A2: 110.0, F2: 87.31, C2: 65.41,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5,
};

type Note = [name: string | null, beats: number];

/** Melodi orisinal 8 birama (C mayor). */
const MELODY: Note[][] = [
  [["E5", 1], ["D5", 0.5], ["C5", 0.5], ["D5", 1], ["E5", 1]],
  [["E5", 0.5], ["E5", 0.5], ["G5", 1], ["E5", 1], [null, 1]],
  [["F5", 1], ["E5", 0.5], ["D5", 0.5], ["C5", 1], ["A4", 1]],
  [["B4", 1], ["C5", 0.5], ["D5", 0.5], ["G4", 2]],
  [["E5", 1], ["D5", 0.5], ["C5", 0.5], ["D5", 1], ["E5", 1]],
  [["A5", 0.5], ["G5", 0.5], ["E5", 1], ["C5", 1], [null, 1]],
  [["F5", 1], ["A5", 1], ["G5", 1], ["B4", 1]],
  [["C5", 2], ["G4", 1], ["C5", 1]],
];
/** Akor per birama: [bas ketukan 1, bas ketukan 3, nada akor]. */
const HARMONY: Array<[string, string, string[]]> = [
  ["C3", "G2", ["C4", "E4", "G4"]],
  ["C3", "G2", ["C4", "E4", "G4"]],
  ["F2", "C3", ["F4", "A4", "C5"]],
  ["G2", "D3", ["G4", "B4", "D5"]],
  ["C3", "G2", ["C4", "E4", "G4"]],
  ["A2", "E3", ["A4", "C5", "E5"]],
  ["F2", "G2", ["F4", "A4", "C5"]],
  ["C3", "G2", ["C4", "E4", "G4"]],
];

export interface MusicState {
  enabled: boolean;
  playing: boolean;
}
type Listener = (state: MusicState) => void;

export interface BackgroundMusicOptions {
  fileSrc?: string;
  getContext?: () => AudioContext | null;
  enabled?: boolean;
}

export class BackgroundMusic {
  private state: MusicState;
  private listeners = new Set<Listener>();
  private volume = 0.6;
  private ducked = false;
  private fileSrc?: string;
  private getContext: () => AudioContext | null;
  // mode sintesis
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextBarTime = 0;
  private barIndex = 0;
  // mode file
  private element: HTMLAudioElement | null = null;

  constructor(options: BackgroundMusicOptions = {}) {
    this.fileSrc = options.fileSrc;
    this.getContext = options.getContext ?? getSharedAudioContext;
    this.state = { enabled: options.enabled ?? true, playing: false };
  }

  getState = (): MusicState => this.state;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private setState(patch: Partial<MusicState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener(this.state));
  }

  private level() {
    return BASE_VOLUME * this.volume * (this.ducked ? DUCKED_RATIO : 1);
  }

  /** Dipanggil dari interaksi pengguna. Aman dipanggil berkali-kali. */
  start() {
    if (!this.state.enabled || this.state.playing) return;
    if (this.fileSrc) this.startFile();
    else this.startSynth();
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.element) this.element.pause();
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    }
    if (this.state.playing) this.setState({ playing: false });
  }

  setEnabled(enabled: boolean) {
    if (enabled === this.state.enabled) return;
    this.setState({ enabled });
    if (!enabled) this.stop();
  }

  setVolume(volume: number) {
    this.volume = Math.min(1, Math.max(0, volume));
    this.applyLevel(0.3);
  }

  /** Kecilkan musik saat suara penting (pemandu, cerita, umpan balik) diputar. */
  setDucked(ducked: boolean) {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this.applyLevel(ducked ? 0.3 : 1.2);
  }

  setPageVisible(visible: boolean) {
    if (this.element && this.state.playing) {
      if (visible) void this.element.play().catch(() => undefined);
      else this.element.pause();
    }
    if (this.ctx && this.state.playing) {
      if (visible) void this.ctx.resume?.();
      else void this.ctx.suspend?.();
    }
  }

  private applyLevel(seconds: number) {
    if (this.element) this.element.volume = this.level();
    if (this.ctx && this.master && this.state.playing) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
      this.master.gain.exponentialRampToValueAtTime(Math.max(this.level(), 0.0001), now + seconds);
    }
  }

  private startFile() {
    try {
      if (!this.element) {
        this.element = new Audio(this.fileSrc);
        this.element.loop = true;
      }
      this.element.volume = this.level();
      void this.element.play().catch(() => this.setState({ playing: false }));
      this.setState({ playing: true });
    } catch {
      this.setState({ playing: false });
    }
  }

  private startSynth() {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      if (!this.master || this.ctx !== ctx) this.setup(ctx);
      void ctx.resume?.();
      const now = ctx.currentTime;
      this.master!.gain.cancelScheduledValues(now);
      this.master!.gain.setValueAtTime(0.0001, now);
      this.master!.gain.exponentialRampToValueAtTime(Math.max(this.level(), 0.0001), now + 2);
      this.nextBarTime = now + 0.15;
      this.barIndex = 0;
      this.schedule();
      this.timer = setInterval(() => this.schedule(), 500);
      this.setState({ playing: true });
    } catch {
      this.setState({ playing: false });
    }
  }

  private setup(ctx: AudioContext) {
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const compressor = ctx.createDynamicsCompressor();
    master.connect(compressor).connect(ctx.destination);
    this.master = master;
    // Derau pendek untuk "shaker" yang sangat lembut.
    const length = Math.floor(ctx.sampleRate * 0.05);
    const noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    this.noise = noise;
  }

  private schedule() {
    if (!this.ctx) return;
    while (this.nextBarTime < this.ctx.currentTime + LOOKAHEAD) {
      this.playBar(this.barIndex, this.nextBarTime);
      this.nextBarTime += BAR;
      this.barIndex += 1;
    }
  }

  private playBar(index: number, start: number) {
    const bar = index % 8;
    const sectionB = Math.floor(index / 8) % 2 === 1;
    const [bass1, bass3, chord] = HARMONY[bar];

    this.bass(N[bass1], start);
    this.bass(N[bass3], start + BEAT * 2);
    chord.forEach((note) => this.pad(N[note], start, BAR));
    for (let beat = 0; beat < 4; beat += 1) this.shaker(start + BEAT * (beat + 0.5));

    if (!sectionB) {
      let offset = 0;
      for (const [name, beats] of MELODY[bar]) {
        if (name) this.bell(N[name], start + offset * BEAT, Math.min(beats * BEAT + 0.4, 1.2), 0.1);
        offset += beats;
      }
    } else {
      // Bagian B: arpeggio lembut nada akor (naik-turun), tanpa melodi utama.
      const pattern = [0, 1, 2, 1, 0, 1, 2, 1];
      pattern.forEach((step, i) => {
        this.bell(N[chord[step]] * 2, start + i * (BEAT / 2), 0.6, 0.05);
      });
    }
  }

  private bell(frequency: number, start: number, duration: number, peak: number) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    gain.connect(this.master!);
    const tones: Array<[number, number]> = [
      [1, 1],
      [2.76, 0.12],
      [4, 0.05],
    ];
    for (const [ratio, level] of tones) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      g.gain.value = level;
      osc.type = "sine";
      osc.frequency.value = frequency * ratio;
      osc.connect(g).connect(gain);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    }
  }

  private bass(frequency: number, start: number) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.13, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + BEAT * 1.6);
    gain.connect(this.master!);
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    osc.connect(gain);
    osc.start(start);
    osc.stop(start + BEAT * 1.7);
  }

  private pad(frequency: number, start: number, duration: number) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.022, start + 0.4);
    gain.gain.setValueAtTime(0.022, start + duration - 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.2);
    gain.connect(this.master!);
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = frequency;
    osc.connect(gain);
    osc.start(start);
    osc.stop(start + duration + 0.3);
  }

  private shaker(start: number) {
    if (!this.noise) return;
    const ctx = this.ctx!;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 6000;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.025, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.05);
    source.connect(filter).connect(gain).connect(this.master!);
    source.start(start);
  }
}
