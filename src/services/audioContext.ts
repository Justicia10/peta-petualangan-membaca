/** Satu AudioContext bersama untuk musik dan efek suara (dibuat setelah interaksi pengguna). */
type AudioContextCtor = typeof AudioContext;

let shared: AudioContext | null = null;

export function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

export function getSharedAudioContext(): AudioContext | null {
  if (shared) return shared;
  const Ctor = getAudioContextCtor();
  if (!Ctor) return null;
  try {
    shared = new Ctor();
  } catch {
    shared = null;
  }
  return shared;
}

/** Untuk pengujian: lupakan AudioContext bersama. */
export function resetSharedAudioContext() {
  shared = null;
}
