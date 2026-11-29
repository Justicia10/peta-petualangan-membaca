import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { ProgressIndicator } from "../../components/ui/ProgressIndicator";
import { STATION2_QUIZ, SYLLABLE_WORDS } from "../../data/station2";
import { useSession } from "../../hooks/useSession";
import { cn } from "../../utils/cn";
import { ChoiceQuiz } from "../evaluation/ChoiceQuiz";
import { SyllableBuilder } from "./SyllableBuilder";

const STATION = "hutan-suku-kata" as const;

export function Station2Page() {
  const { state, completeActivity, recordAttempt } = useSession();
  const done = state.progress?.stations[STATION].completedActivityIds ?? [];
  const builtAlready = done.includes("s2-rangkai-kata");
  const [solved, setSolved] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [quizOpen, setQuizOpen] = useState(false);

  const isSolved = (id: string) => builtAlready || solved.includes(id);
  const solvedCount = SYLLABLE_WORDS.filter((word) => isSolved(word.id)).length;
  const question = SYLLABLE_WORDS[current];

  const markSolved = () => {
    if (solved.includes(question.id)) return;
    const next = [...solved, question.id];
    setSolved(next);
    if (SYLLABLE_WORDS.every((word) => next.includes(word.id))) completeActivity(STATION, "s2-rangkai-kata");
  };

  const goNext = () => {
    const nextUnsolved = SYLLABLE_WORDS.findIndex((word, index) => index > current && !isSolved(word.id));
    const firstUnsolved = SYLLABLE_WORDS.findIndex((word) => !isSolved(word.id) && word.id !== question.id);
    const target = nextUnsolved !== -1 ? nextUnsolved : firstUnsolved !== -1 ? firstUnsolved : (current + 1) % SYLLABLE_WORDS.length;
    setCurrent(target);
  };

  return (
    <StationShell stationId={STATION}>
      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4">
          <nav aria-label="Daftar kata" className="rounded-popup bg-surface p-5 shadow-card">
            <h2 className="mb-3 text-[20px] font-extrabold">Kata di hutan</h2>
            <ol className="flex flex-col gap-1.5">
              {SYLLABLE_WORDS.map((word, index) => (
                <li key={word.id}>
                  <button
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-current={index === current ? "step" : undefined}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between gap-2 rounded-button border-2 px-4 text-left text-[18px] font-bold",
                      index === current ? "border-forest bg-mist" : "border-sand bg-surface hover:border-sage",
                    )}
                  >
                    <span>Kata {index + 1}{isSolved(word.id) && `: ${word.correctSyllables.join("-")}`}</span>
                    {isSolved(word.id) ? (
                      <CheckCircle2 size={20} className="text-success" aria-label="selesai" />
                    ) : (
                      <span className="text-[14px] text-muted">belum</span>
                    )}
                  </button>
                </li>
              ))}
            </ol>
            <ProgressIndicator className="mt-3" value={solvedCount} max={SYLLABLE_WORDS.length} label="Kata yang sudah dirangkai" />
          </nav>
          <section className="flex flex-col gap-3 rounded-popup bg-mist p-5 shadow-card">
            <h2 className="text-[20px] font-extrabold">Kuis Suku Kata</h2>
            <p className="text-[17px]">Pilih suku kata yang tepat bersama kelompok.</p>
            <Button onClick={() => setQuizOpen(true)}>
              {done.includes("s2-kuis-suku-kata") ? "Ulangi Kuis" : "Mulai Kuis"}
            </Button>
          </section>
        </aside>

        <section aria-labelledby="judul-rangkai" className="rounded-popup bg-surface p-6 shadow-card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-rangkai" className="text-h3 font-extrabold">
              Rangkai Kata {current + 1}
            </h2>
          </div>
          <SyllableBuilder
            key={question.id}
            question={question}
            solved={isSolved(question.id)}
            isLast={solvedCount === SYLLABLE_WORDS.length}
            onSolved={markSolved}
            onWrong={() => recordAttempt(STATION)}
            onNext={goNext}
          />
        </section>
      </div>

      <Modal open={quizOpen} title="Kuis Suku Kata" onClose={() => setQuizOpen(false)} accent="forest" size="lg">
        <ChoiceQuiz
          questions={STATION2_QUIZ}
          onWrongAnswer={() => recordAttempt(STATION)}
          onComplete={() => completeActivity(STATION, "s2-kuis-suku-kata")}
          onClose={() => setQuizOpen(false)}
          completeMessage="Hebat! Kalian sudah pandai menggabungkan suku kata."
        />
      </Modal>
    </StationShell>
  );
}
