import { useState } from "react";
import { ArrowRight, RotateCcw, Trophy, Users } from "lucide-react";
import { AudioButton } from "../../components/audio/AudioButton";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { Button } from "../../components/ui/Button";
import { ProgressIndicator } from "../../components/ui/ProgressIndicator";
import { QuizOption } from "../../components/ui/QuizOption";
import { useFeedbackSound } from "../../hooks/useAudio";
import type { ChoiceQuestion } from "../../types/content";
import { isChoiceCorrect } from "../../utils/answers";

interface ChoiceQuizProps {
  questions: ChoiceQuestion[];
  /** Huruf besar untuk soal yang pilihannya berupa huruf. */
  largeOptions?: boolean;
  tone?: "forest" | "coral" | "sky" | "lavender";
  onWrongAnswer?: () => void;
  onComplete: () => void;
  onClose: () => void;
  completeMessage: string;
}

/**
 * Kuis pilihan ganda: satu soal per layar. Jawaban keliru menampilkan petunjuk
 * dan tombol Coba Lagi; kuis selesai setelah semua soal dijawab benar.
 */
export function ChoiceQuiz({
  questions,
  largeOptions = false,
  tone = "forest",
  onWrongAnswer,
  onComplete,
  onClose,
  completeMessage,
}: ChoiceQuizProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const playFeedback = useFeedbackSound();

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-honey animate-star" aria-hidden="true">
          <Trophy size={40} />
        </span>
        <p className="text-h3 font-extrabold">Latihan selesai!</p>
        <p className="text-body">{completeMessage}</p>
        <Button size="lg" onClick={onClose} data-autofocus>
          Kembali ke Pos
        </Button>
      </div>
    );
  }

  const question = questions[index];
  const answered = selected !== null;
  const correct = answered && isChoiceCorrect(question, selected);
  const isLast = index === questions.length - 1;

  const choose = (optionId: string) => {
    if (answered) return;
    setSelected(optionId);
    const ok = isChoiceCorrect(question, optionId);
    playFeedback(ok);
    if (!ok) onWrongAnswer?.();
  };

  const next = () => {
    if (isLast) {
      setFinished(true);
      onComplete();
      return;
    }
    setIndex(index + 1);
    setSelected(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <ProgressIndicator
          value={index}
          max={questions.length}
          label={`Soal ${index + 1} dari ${questions.length}`}
          tone={tone}
          className="min-w-48 flex-1"
        />
      </div>
      <div>
        <p className="text-[16px] font-bold text-muted">
          Soal {index + 1} dari {questions.length}
        </p>
        <p className="text-h3 font-extrabold" id={`soal-${question.id}`}>
          {question.prompt}
        </p>
        {question.display && (
          <p className="mt-2 inline-block rounded-button bg-cream px-4 py-2 text-[30px] font-extrabold tracking-wide">
            {question.display}
          </p>
        )}
        <p className="mt-2 flex items-center gap-2 text-[16px] text-muted">
          <Users size={18} aria-hidden="true" /> Diskusikan dulu bersama kelompok, lalu pilih satu jawaban.
        </p>
        {question.audioSrc && (
          <AudioButton src={question.audioSrc} id={`soal:${question.id}`} label="Dengar soal" className="mt-2" />
        )}
      </div>
      <div
        role="group"
        aria-labelledby={`soal-${question.id}`}
        className={largeOptions ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "grid gap-3 sm:grid-cols-3"}
      >
        {question.options.map((option) => {
          let state: "idle" | "correct" | "incorrect" | "dimmed" = "idle";
          if (answered) {
            if (option.id === selected) state = correct ? "correct" : "incorrect";
            else state = "dimmed";
          }
          return (
            <QuizOption
              key={option.id}
              label={option.label}
              state={state}
              large={largeOptions}
              disabled={answered}
              onSelect={() => choose(option.id)}
            />
          );
        })}
      </div>
      {answered && (
        <FeedbackPanel
          kind={correct ? "correct" : "incorrect"}
          message={correct ? question.feedback.correct : question.feedback.incorrect}
          hint={correct ? undefined : question.feedback.hint}
        >
          {correct ? (
            <Button onClick={next} icon={<ArrowRight size={20} aria-hidden="true" />} data-autofocus>
              {isLast ? "Selesai" : "Soal Berikutnya"}
            </Button>
          ) : (
            <Button variant="honey" onClick={() => setSelected(null)} icon={<RotateCcw size={20} aria-hidden="true" />}>
              Coba Lagi
            </Button>
          )}
        </FeedbackPanel>
      )}
    </div>
  );
}
