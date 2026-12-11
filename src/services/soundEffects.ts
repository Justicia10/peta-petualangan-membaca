/**
 * Efek suara pendek (CLIENT_REVISION CR-08, CR-09), disintesis orisinal dengan Web Audio:
 * - "success": "ting-ting!" lonceng ceria + kilau naik (jawaban benar) — revisi klien 11 Des 2026
 *              meminta bunyi benar/salah yang jelas terdengar,
 * - "retry":   "uh-oh" kartun dua nada meluncur turun (jawaban salah), jelas tapi tidak mengagetkan,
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
    out.gain.value = name === "pop" ? 0.16 : name === "success" ? 0.3 : 0.34;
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
      // "Ting-ting!": dua denting lonceng (E6, A6), lalu kilau arpeggio naik C7–E7–G7.
      [1318.5, 1760].forEach((f, i) => {
        tone(f, t + i * 0.13, 0.6, "sine", 0.8);
        tone(f * 2.01, t + i * 0.13, 0.3, "sine", 0.18);
        tone(f * 3, t + i * 0.13, 0.15, "triangle", 0.08);
      });
      [2093, 2637, 3136].forEach((f, i) => tone(f, t + 0.3 + i * 0.06, 0.35, "sine", 0.25));
    } else if (name === "retry") {
      // "Uh-oh": dua nada kartun yang meluncur turun (A4→G4, lalu E4→C4).
      tone(440, t, 0.22, "triangle", 0.75, 392);
      tone(440, t, 0.22, "square", 0.08, 392);
      tone(329.6, t + 0.24, 0.42, "triangle", 0.75, 247);
      tone(329.6, t + 0.24, 0.42, "square", 0.08, 247);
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
