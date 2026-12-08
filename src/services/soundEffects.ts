/**
 * Efek suara pendek (CLIENT_REVISION CR-08, CR-09), disintesis orisinal dengan Web Audio:
 * - "success": denting ceria naik (jawaban benar),
 * - "retry":   dua nada lembut turun, tidak mengagetkan (coba lagi),
 * - "pop":     bunyi "pop" memantul yang halus untuk tombol.
 * Jika klien menyediakan file (lihat assetManifest SFX_FILES), file itu dipakai sebagai gantinya.
 * Efek sejenis tidak bertumpuk: efek baru menghentikan efek sebelumnya.
 */
import { getSharedAudioContext } from "./audioContext";

export type SfxName = "success" | "retry" | "pop";

interface Voice {
  stop: () => void;
}

export class SoundEffects {
  private current: Partial<Record<SfxName, Voice>> = {};
  private lastPop = 0;
  private files: Partial<Record<SfxName, string | undefined>>;
  private getContext: () => AudioContext | null;

  constructor(files: Partial<Record<SfxName, string | undefined>> = {}, getContext = getSharedAudioContext) {
    this.files = files;
    this.getContext = getContext;
  }

  play(name: SfxName) {
    if (name === "pop") {
      const now = Date.now();
      if (now - this.lastPop < 90) return; // klik beruntun tidak menumpuk bunyi
      this.lastPop = now;
    }
    this.current[name]?.stop();
    const file = this.files[name];
    this.current[name] = file ? this.playFile(file, name) : this.synth(name);
  }

  private playFile(src: string, name: SfxName): Voice {
    try {
      const audio = new Audio(src);
      audio.volume = name === "pop" ? 0.35 : 0.6;
      void audio.play().catch(() => undefined);
      return { stop: () => audio.pause() };
    } catch {
      return { stop: () => undefined };
    }
  }

  private synth(name: SfxName): Voice {
    const ctx = this.getContext();
    if (!ctx) return { stop: () => undefined };
    void ctx.resume?.();
    const out = ctx.createGain();
    out.gain.value = name === "pop" ? 0.16 : 0.22;
    out.connect(ctx.destination);
    const t = ctx.currentTime + 0.01;
    const nodes: OscillatorNode[] = [];

    const tone = (frequency: number, start: number, duration: number, type: OscillatorType, peak: number, glideTo?: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, start);
      if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, start + duration * 0.8);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain).connect(out);
      osc.start(start);
      osc.stop(start + duration + 0.02);
      nodes.push(osc);
    };

    if (name === "success") {
      // C6 – E6 – G6 – C7: naik cepat seperti lonceng ceria.
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
        tone(f, t + i * 0.085, 0.55, "sine", 0.7);
        tone(f * 2, t + i * 0.085, 0.25, "sine", 0.12);
      });
    } else if (name === "retry") {
      // Dua nada lembut turun (G4 → E4), gelombang segitiga yang hangat.
      tone(392, t, 0.28, "triangle", 0.55);
      tone(329.6, t + 0.2, 0.42, "triangle", 0.5);
    } else {
      // "Pop" memantul: nada naik cepat lalu pantulan kecil.
      tone(420, t, 0.09, "sine", 0.9, 880);
      tone(660, t + 0.07, 0.07, "sine", 0.35, 990);
    }

    return {
      stop: () =>
        nodes.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // sudah berhenti
          }
        }),
    };
  }
}
