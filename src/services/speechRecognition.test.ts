import { describe, expect, it, vi } from "vitest";
import { classifySpeechError, detectSpeechSupport, startListening, type RecognitionCtor, type RecognitionLike } from "./speechRecognition";

/** Pengenal suara palsu: hanya mengirim hasil yang diberikan test. */
function createFakeCtor(availability?: string) {
  const instances: Array<RecognitionLike & { emit: (parts: Array<[string, boolean]>) => void }> = [];
  class FakeRecognition implements RecognitionLike {
    lang = "";
    continuous = false;
    interimResults = false;
    processLocally?: boolean;
    onresult: RecognitionLike["onresult"] = null;
    onerror: RecognitionLike["onerror"] = null;
    onend: RecognitionLike["onend"] = null;
    start = vi.fn();
    stop = vi.fn(() => this.onend?.());
    abort = vi.fn();
    constructor() {
      instances.push(this);
    }
    emit(parts: Array<[string, boolean]>) {
      const results = parts.map(([transcript, isFinal]) => Object.assign([{ transcript }], { isFinal }));
      this.onresult?.({ resultIndex: 0, results });
    }
  }
  const ctor = FakeRecognition as unknown as RecognitionCtor;
  if (availability) ctor.available = vi.fn(async () => availability);
  return { ctor, instances };
}

describe("pengenalan suara (CR-10)", () => {
  it("mendeteksi dukungan: tidak ada, lokal, atau layanan peramban", async () => {
    expect(await detectSpeechSupport("id-ID", null)).toBe("unsupported");
    expect(await detectSpeechSupport("id-ID", createFakeCtor().ctor)).toBe("cloud");
    expect(await detectSpeechSupport("id-ID", createFakeCtor("available").ctor)).toBe("local");
    expect(await detectSpeechSupport("id-ID", createFakeCtor("downloadable").ctor)).toBe("cloud");
  });

  it("memakai id-ID, meneruskan teks final & sementara apa adanya", () => {
    const { ctor, instances } = createFakeCtor();
    const onTranscript = vi.fn();
    const onEnd = vi.fn();
    const session = startListening(ctor, { lang: "id-ID", processLocally: true }, { onTranscript, onError: vi.fn(), onEnd });
    const recognition = instances[0];
    expect(recognition.lang).toBe("id-ID");
    expect(recognition.processLocally).toBe(true);
    expect(recognition.start).toHaveBeenCalled();
    recognition.emit([["Dina bangun", true], ["pagi", false]]);
    expect(onTranscript).toHaveBeenLastCalledWith("Dina bangun", "pagi");
    session.stop();
    expect(onEnd).toHaveBeenCalled();
  });

  it("mengelompokkan kode galat menjadi pesan ramah", () => {
    expect(classifySpeechError("not-allowed")).toBe("permission");
    expect(classifySpeechError("audio-capture")).toBe("no-microphone");
    expect(classifySpeechError("no-speech")).toBe("no-speech");
    expect(classifySpeechError("aneh")).toBe("other");
  });
});
