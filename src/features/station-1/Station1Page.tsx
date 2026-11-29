import { useState } from "react";
import { Ear, Sparkles } from "lucide-react";
import { AudioButton } from "../../components/audio/AudioButton";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { ProgressIndicator } from "../../components/ui/ProgressIndicator";
import { DIGRAPHS, FOCUS_LETTER_IDS, SIMILAR_LETTERS, STATION1_QUIZ, VOWELS } from "../../data/station1";
import { useAudioManager } from "../../hooks/useAudio";
import { useSession } from "../../hooks/useSession";
import type { LetterItem } from "../../types/content";
import { ChoiceQuiz } from "../evaluation/ChoiceQuiz";
import { LetterCard } from "./LetterCard";

const STATION = "gerbang-huruf" as const;
const ALL_LETTERS = [...VOWELS, ...SIMILAR_LETTERS, ...DIGRAPHS];

export function Station1Page() {
  const { state, completeActivity, recordAttempt } = useSession();
  const audio = useAudioManager();
  const done = state.progress?.stations[STATION].completedActivityIds ?? [];
  const exploredAlready = done.includes("s1-kenali-huruf");
  const [selectedId, setSelectedId] = useState<string>("b");
  const [opened, setOpened] = useState<string[]>([]);
  const [quizOpen, setQuizOpen] = useState(false);

  const openedFocus = exploredAlready ? FOCUS_LETTER_IDS : FOCUS_LETTER_IDS.filter((id) => opened.includes(id));
  const selected = ALL_LETTERS.find((item) => item.id === selectedId) ?? SIMILAR_LETTERS[0];

  const selectLetter = (item: LetterItem) => {
    setSelectedId(item.id);
    audio.play(item.audioSrc, `letter:${item.id}`);
    if (!FOCUS_LETTER_IDS.includes(item.id) || opened.includes(item.id)) return;
    const next = [...opened, item.id];
    setOpened(next);
    if (FOCUS_LETTER_IDS.every((id) => next.includes(id))) completeActivity(STATION, "s1-kenali-huruf");
  };

  const isOpened = (id: string) => exploredAlready || opened.includes(id);

  return (
    <StationShell stationId={STATION}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section aria-labelledby="judul-kartu" className="flex flex-col gap-4 rounded-popup bg-surface p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-kartu" className="text-h3 font-extrabold">
              Kartu huruf
            </h2>
          </div>

          <div>
            <h3 className="mb-2 text-[18px] font-extrabold text-muted">Huruf vokal</h3>
            <div className="flex flex-wrap gap-2">
              {VOWELS.map((item) => (
                <LetterCard
                  key={item.id}
                  item={item}
                  size="md"
                  selected={selectedId === item.id}
                  opened={false}
                  onSelect={() => selectLetter(item)}
                />
              ))}
            </div>
            <p className="mt-1 text-[16px] text-muted">Huruf lainnya disebut huruf konsonan, seperti b, d, p, q.</p>
          </div>

          <div>
            <h3 className="mb-2 flex items-center gap-2 text-[18px] font-extrabold">
              <Sparkles size={18} aria-hidden="true" className="text-[#c8735c]" /> Huruf mirip — sering tertukar!
            </h3>
            <div className="flex flex-wrap gap-3">
              {SIMILAR_LETTERS.map((item) => (
                <LetterCard
                  key={item.id}
                  item={item}
                  selected={selectedId === item.id}
                  opened={isOpened(item.id)}
                  onSelect={() => selectLetter(item)}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 flex items-center gap-2 text-[18px] font-extrabold">
              <Ear size={18} aria-hidden="true" className="text-[#c8735c]" /> Bunyi konsonan ganda
            </h3>
            <div className="flex flex-wrap gap-3">
              {DIGRAPHS.map((item) => (
                <LetterCard
                  key={item.id}
                  item={item}
                  selected={selectedId === item.id}
                  opened={isOpened(item.id)}
                  onSelect={() => selectLetter(item)}
                />
              ))}
            </div>
          </div>

          <ProgressIndicator
            value={openedFocus.length}
            max={FOCUS_LETTER_IDS.length}
            label="Kartu huruf mirip dan bunyi ganda yang sudah dibuka"
            tone="coral"
          />
        </section>

        <aside className="flex flex-col gap-4">
          <section aria-live="polite" aria-labelledby="judul-huruf-terpilih" className="flex flex-col items-center gap-3 rounded-popup bg-peach/70 p-6 text-center shadow-card">
            <h2 id="judul-huruf-terpilih" className="sr-only">
              Huruf yang dipilih
            </h2>
            <p className="text-[110px] font-extrabold leading-none" aria-label={`Huruf ${selected.character}`}>
              {selected.character}
            </p>
            {selected.description && <p className="text-body font-semibold">{selected.description}</p>}
            <AudioButton src={selected.audioSrc} id={`letter:${selected.id}`} label={`Dengar bunyi huruf ${selected.character}`} />
          </section>

          <section className="flex flex-col gap-3 rounded-popup bg-surface p-6 shadow-card">
            <h2 className="text-h3 font-extrabold">Latihan Bunyi</h2>
            <p className="text-[18px]">Pilih huruf yang benar bersama kelompok. Jika keliru, baca petunjuknya dan coba lagi.</p>
            <Button size="lg" onClick={() => setQuizOpen(true)}>
              {done.includes("s1-latihan-bunyi") ? "Ulangi Latihan Bunyi" : "Mulai Latihan Bunyi"}
            </Button>
          </section>
        </aside>
      </div>

      <Modal open={quizOpen} title="Latihan Bunyi" onClose={() => setQuizOpen(false)} accent="coral" size="lg">
        <ChoiceQuiz
          questions={STATION1_QUIZ}
          largeOptions
          tone="coral"
          onWrongAnswer={() => recordAttempt(STATION)}
          onComplete={() => completeActivity(STATION, "s1-latihan-bunyi")}
          onClose={() => setQuizOpen(false)}
          completeMessage="Kalian sudah bisa membedakan huruf mirip dan bunyi ganda!"
        />
      </Modal>
    </StationShell>
  );
}
