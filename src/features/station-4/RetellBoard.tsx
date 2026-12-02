import { useState } from "react";
import { CheckCircle2, Delete, RotateCcw, Send } from "lucide-react";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { Button } from "../../components/ui/Button";
import { guideLine } from "../../data/assetManifest";
import { RETELL_DISPLAY_ORDER, RETELL_EVENTS } from "../../data/station4";
import { useAudioManager } from "../../hooks/useAudio";
import { cn } from "../../utils/cn";
import { isRetellOrderCorrect } from "../../utils/answers";

const CARD_COLORS = ["bg-[#ffe066]", "bg-[#a5d8ff]", "bg-[#b2f2bb]", "bg-[#ffc9c9]"];

interface RetellBoardProps {
  done: boolean;
  text: string;
  onTextChange: (text: string) => void;
  onCorrect: () => void;
  onWrong: () => void;
}

/**
 * Misi Menceritakan Kembali: kelompok menyusun alur cerita (sambil menceritakannya dengan
 * bahasa sendiri), lalu klik Kirim Cerita. Sistem mengenali urutan yang tepat secara otomatis.
 */
export function RetellBoard({ done, text, onTextChange, onCorrect, onWrong }: RetellBoardProps) {
  const audio = useAudioManager();
  const [order, setOrder] = useState<string[]>([]);
  const [result, setResult] = useState<"idle" | "correct" | "incorrect">(done ? "correct" : "idle");
  const cards = RETELL_DISPLAY_ORDER.map((id) => RETELL_EVENTS.find((event) => event.id === id)!);
  const full = order.length === RETELL_EVENTS.length;
  const locked = result === "correct";

  const send = () => {
    const ok = isRetellOrderCorrect(order);
    setResult(ok ? "correct" : "incorrect");
    if (ok) {
      // Pujian pemandu, lalu arahan mengerjakan kuis evaluasi.
      audio.playSequence([
        { src: guideLine("ceritaBenar").audioSrc, id: "guide:ceritaBenar" },
        { src: guideLine("evaluasi").audioSrc, id: "guide:evaluasi" },
      ]);
    } else {
      audio.play(guideLine("ceritaSalah").audioSrc, "guide:ceritaSalah", "effect");
    }
    if (ok) onCorrect();
    else onWrong();
  };

  const reset = () => {
    setOrder([]);
    setResult("idle");
  };

  return (
    <section aria-labelledby="judul-cerita-ulang" className="flex flex-col gap-3 rounded-[28px] border-4 border-grape/40 bg-surface p-5 shadow-card">
      <h2 id="judul-cerita-ulang" className="flex items-center gap-2 text-h3 font-black text-grape-dark">
        <span className="rounded-full bg-grape-dark px-3 py-0.5 text-[16px] text-white">Misi 1</span> Menceritakan Kembali
      </h2>
      {locked ? (
        <p className="flex items-center gap-2 text-[19px] font-bold text-success-dark">
          <CheckCircle2 size={24} aria-hidden="true" /> Cerita kalian sudah tepat! Lanjut ke Kuis Evaluasi di bawah.
        </p>
      ) : (
        <>
          <p className="text-[18px]">
            Ceritakan kembali isi cerita <strong>“Rumah Sehat Dina”</strong> bersama kelompok. Sambil bercerita, klik kartu
            sesuai urutan kejadiannya.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {cards.map((event, index) => {
              const position = order.indexOf(event.id);
              return (
                <button
                  key={event.id}
                  type="button"
                  disabled={position !== -1}
                  onClick={() => {
                    setOrder([...order, event.id]);
                    setResult("idle");
                  }}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-[18px] border-b-[5px] border-black/15 px-4 py-2 text-left text-[19px] font-bold shadow-card transition-transform hover:-translate-y-0.5",
                    CARD_COLORS[index],
                    position !== -1 && "opacity-45 hover:translate-y-0",
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-[18px] font-black">
                    {position === -1 ? "?" : position + 1}
                  </span>
                  {event.text}
                </button>
              );
            })}
          </div>
          {order.length > 0 && (
            <ol aria-label="Urutan cerita kalian" className="flex flex-col gap-1 rounded-[18px] bg-lilac/70 p-3 text-[18px] font-bold">
              {order.map((id, index) => (
                <li key={id}>
                  {index + 1}. {RETELL_EVENTS.find((event) => event.id === id)?.text}
                </li>
              ))}
            </ol>
          )}
          <label htmlFor="tulis-cerita" className="text-[17px] font-extrabold">
            Tulis ceritamu dengan bahasa sendiri (boleh dikosongkan):
          </label>
          <textarea
            id="tulis-cerita"
            rows={2}
            maxLength={300}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Contoh: Dina rajin mencuci tangan."
            className="w-full rounded-input border-[3px] border-grape/30 bg-surface px-4 py-2 text-[19px] focus:border-grape focus:outline-none"
          />
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setOrder(order.slice(0, -1))} disabled={order.length === 0} icon={<Delete size={20} aria-hidden="true" />}>
              Hapus Satu
            </Button>
            <Button variant="secondary" onClick={reset} disabled={order.length === 0} icon={<RotateCcw size={20} aria-hidden="true" />}>
              Ulang
            </Button>
            <Button size="lg" onClick={send} disabled={!full || result !== "idle"} className="ml-auto" icon={<Send size={22} aria-hidden="true" />}>
              Kirim Cerita
            </Button>
          </div>
        </>
      )}
      {result === "correct" && !done && <FeedbackPanel kind="correct" message={guideLine("ceritaBenar").text} />}
      {result === "incorrect" && (
        <FeedbackPanel kind="incorrect" message={guideLine("ceritaSalah").text}>
          <Button variant="honey" onClick={reset} icon={<RotateCcw size={20} aria-hidden="true" />}>
            Coba Lagi
          </Button>
        </FeedbackPanel>
      )}
    </section>
  );
}
