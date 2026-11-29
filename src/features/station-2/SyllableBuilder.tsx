import { useState } from "react";
import { ArrowRight, Delete, RotateCcw, SearchCheck } from "lucide-react";
import { AudioButton } from "../../components/audio/AudioButton";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { Button } from "../../components/ui/Button";
import { ImageOrPlaceholder } from "../../components/ui/ImagePlaceholder";
import { useAudioManager, useFeedbackSound } from "../../hooks/useAudio";
import type { SyllableQuestion } from "../../types/content";
import { isSyllableOrderCorrect, joinSyllables } from "../../utils/answers";
import { SyllableBlock } from "./SyllableBlock";

interface SyllableBuilderProps {
  question: SyllableQuestion;
  solved: boolean;
  isLast: boolean;
  onSolved: () => void;
  onWrong: () => void;
  onNext: () => void;
}

type Result = "idle" | "correct" | "incorrect";

/** Area merangkai: klik balok → masuk ke rangkaian; dapat dihapus satu per satu atau diulang. */
export function SyllableBuilder({ question, solved, isLast, onSolved, onWrong, onNext }: SyllableBuilderProps) {
  const audio = useAudioManager();
  const playFeedback = useFeedbackSound();
  const [selected, setSelected] = useState<number[]>([]);
  const [result, setResult] = useState<Result>("idle");

  const picked = selected.map((index) => question.availableSyllables[index]);
  const slots = question.correctSyllables.length;
  const full = picked.length === slots;

  const pick = (index: number) => {
    if (full || result === "correct") return;
    const syllable = question.availableSyllables[index];
    audio.play(question.syllableAudio[syllable], `syllable:${syllable}`);
    setSelected([...selected, index]);
    setResult("idle");
  };

  const check = () => {
    const ok = isSyllableOrderCorrect(question, picked);
    setResult(ok ? "correct" : "incorrect");
    playFeedback(ok);
    if (ok) onSolved();
    else onWrong();
  };

  const clear = () => {
    setSelected([]);
    setResult("idle");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start gap-5">
        <ImageOrPlaceholder src={question.imageSrc} label={question.imageLabel} className="size-28 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-bold text-muted">Petunjuk kata</p>
          <p className="text-body font-bold">{question.meaningHint}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <AudioButton src={question.audioSrc} id={`word:${question.word}`} label={`Dengar kata ${question.word}`} />
            {solved && (
              <span className="rounded-full bg-mist px-3 py-1 text-[16px] font-bold text-success-dark">
                ✓ Sudah dirangkai: {question.correctSyllables.join("-")}
              </span>
            )}
          </div>
        </div>
      </div>

      <div>
        <p id="area-rangkai" className="mb-2 text-[18px] font-extrabold">
          Rangkaian kalian
        </p>
        <div
          aria-labelledby="area-rangkai"
          aria-live="polite"
          className="flex min-h-20 flex-wrap items-center gap-3 rounded-card border-[3px] border-dashed border-sage bg-mist/60 p-2"
        >
          {Array.from({ length: slots }).map((_, slot) => (
            <span
              key={slot}
              className={
                picked[slot]
                  ? "flex min-h-16 min-w-24 items-center justify-center rounded-card bg-surface px-5 text-[34px] font-extrabold shadow-card animate-pop-in"
                  : "flex min-h-16 min-w-24 items-center justify-center rounded-card border-2 border-dashed border-sage/80 text-[18px] font-bold text-muted"
              }
            >
              {picked[slot] ?? `${slot + 1}`}
            </span>
          ))}
          {full && (
            <span className="ml-2 text-[30px] font-extrabold">
              = {joinSyllables(picked)}
            </span>
          )}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[18px] font-extrabold">Pilih balok suku kata</p>
        <div className="flex flex-wrap gap-3">
          {question.availableSyllables.map((syllable, index) => (
            <SyllableBlock
              key={`${syllable}-${index}`}
              syllable={syllable}
              used={selected.includes(index)}
              disabled={full || result === "correct"}
              onSelect={() => pick(index)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setSelected(selected.slice(0, -1));
            setResult("idle");
          }}
          disabled={selected.length === 0 || result === "correct"}
          icon={<Delete size={20} aria-hidden="true" />}
        >
          Hapus Satu
        </Button>
        <Button variant="secondary" onClick={clear} disabled={selected.length === 0} icon={<RotateCcw size={20} aria-hidden="true" />}>
          Ulang
        </Button>
        <Button
          onClick={check}
          disabled={!full || result !== "idle"}
          icon={<SearchCheck size={20} aria-hidden="true" />}
          className="ml-auto"
        >
          Periksa
        </Button>
      </div>

      {result === "correct" && (
        <FeedbackPanel kind="correct" message={question.feedback.correct}>
          <Button onClick={onNext} icon={<ArrowRight size={20} aria-hidden="true" />}>
            {isLast ? "Lihat Semua Kata" : "Kata Berikutnya"}
          </Button>
        </FeedbackPanel>
      )}
      {result === "incorrect" && (
        <FeedbackPanel kind="incorrect" message={question.feedback.incorrect} hint={question.feedback.hint}>
          <Button variant="honey" onClick={clear} icon={<RotateCcw size={20} aria-hidden="true" />}>
            Coba Lagi
          </Button>
        </FeedbackPanel>
      )}
    </div>
  );
}
