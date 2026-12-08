/**
 * Pembungkus Web Speech API untuk misi bercerita dengan suara (CR-10).
 *
 * Privasi: di sebagian peramban (mis. Chrome tanpa model lokal) suara diproses oleh layanan
 * pengenalan suara milik peramban di server penyedianya. Karena itu aplikasi:
 * - mendeteksi apakah pengenalan bisa berjalan di perangkat (`processLocally`), dan
 * - bila tidak, meminta persetujuan guru lebih dulu (lihat siteConfig.speech.mode).
 * Aplikasi tidak pernah merekam/menyimpan audio; hanya teks hasil pengenalan yang disimpan lokal.
 */

/** Bagian minimal dari SpeechRecognition yang dipakai (tipe DOM belum standar di TypeScript). */
interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: RecognitionAlternative;
}
interface RecognitionResultEvent {
  readonly resultIndex: number;
  readonly results: { readonly length: number; [index: number]: RecognitionResult };
}
interface RecognitionErrorEvent {
  readonly error: string;
}
export interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  processLocally?: boolean;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
export interface RecognitionCtor {
  new (): RecognitionLike;
  available?: (options: { langs: string[]; processLocally: boolean }) => Promise<string>;
}

export type SpeechSupport = "unsupported" | "local" | "cloud";

export type SpeechErrorKind = "permission" | "no-microphone" | "no-speech" | "network" | "language" | "other";

export function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** "local" bila model bahasa sudah tersedia di perangkat; "cloud" bila peramban memakai server. */
export async function detectSpeechSupport(lang: string, ctor: RecognitionCtor | null = getRecognitionCtor()): Promise<SpeechSupport> {
  if (!ctor) return "unsupported";
  if (typeof ctor.available !== "function") return "cloud";
  try {
    const status = await ctor.available({ langs: [lang], processLocally: true });
    return status === "available" ? "local" : "cloud";
  } catch {
    return "cloud";
  }
}

export function classifySpeechError(code: string): SpeechErrorKind {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "permission";
    case "audio-capture":
      return "no-microphone";
    case "no-speech":
      return "no-speech";
    case "network":
      return "network";
    case "language-not-supported":
      return "language";
    default:
      return "other";
  }
}

export const SPEECH_ERROR_MESSAGES: Record<SpeechErrorKind, string> = {
  permission: "Mikrofon belum diizinkan. Minta bantuan guru, atau tulis ceritanya di kotak, ya.",
  "no-microphone": "Mikrofon tidak ditemukan. Kalian bisa menulis ceritanya di kotak.",
  "no-speech": "Suaranya belum terdengar. Coba bicara lebih dekat ke laptop, lalu rekam lagi.",
  network: "Pengenal suara sedang tidak bisa dipakai. Tulis ceritanya di kotak, ya.",
  language: "Peramban ini belum bisa mengenali Bahasa Indonesia. Tulis ceritanya di kotak, ya.",
  other: "Ada kendala saat merekam. Coba lagi, atau tulis ceritanya di kotak.",
};

export interface ListenCallbacks {
  /** Teks final (yang sudah pasti) dan teks sementara yang masih bisa berubah. */
  onTranscript: (finalText: string, interimText: string) => void;
  onError: (kind: SpeechErrorKind) => void;
  onEnd: () => void;
}

export interface ListenSession {
  stop(): void;
  abort(): void;
}

/** Mulai mendengarkan. Hanya teks yang benar-benar dikenali peramban yang diteruskan. */
export function startListening(
  ctor: RecognitionCtor,
  options: { lang: string; processLocally: boolean },
  callbacks: ListenCallbacks,
): ListenSession {
  const recognition = new ctor();
  recognition.lang = options.lang;
  recognition.continuous = true;
  recognition.interimResults = true;
  if (options.processLocally) recognition.processLocally = true;

  let finalText = "";
  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      const text = result[0]?.transcript ?? "";
      if (result.isFinal) finalText = `${finalText} ${text}`.trim();
      else interim = `${interim} ${text}`.trim();
    }
    callbacks.onTranscript(finalText, interim);
  };
  recognition.onerror = (event) => callbacks.onError(classifySpeechError(event.error));
  recognition.onend = () => callbacks.onEnd();
  recognition.start();
  return {
    stop: () => recognition.stop(),
    abort: () => recognition.abort(),
  };
}
