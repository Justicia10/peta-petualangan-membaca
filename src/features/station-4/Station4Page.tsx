import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Trophy } from "lucide-react";
import { ROUTES } from "../../app/routes";
import { AudioButton } from "../../components/audio/AudioButton";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { GuideBubble } from "../../components/guide/GuideBubble";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { QuizOption } from "../../components/ui/QuizOption";
import { EVALUATION_QUIZ, FEELING_PROMPT, FEELINGS } from "../../data/station4";
import { useAudioManager } from "../../hooks/useAudio";
import { useSession } from "../../hooks/useSession";
import { calculateScore, isPassingScore } from "../../utils/progress";
import { FeelingSelector } from "./FeelingSelector";
import { RemedialDialog } from "./RemedialDialog";
import { RetellBoard } from "./RetellBoard";

const STATION = "puncak-tantangan" as const;

/** L-07: Pos 4 – Puncak Tantangan, Misi Menceritakan Kembali, Evaluasi, & Refleksi. */
export function Station4Page() {
  const navigate = useNavigate();
  const audio = useAudioManager();
  const quizRef = useRef<HTMLElement>(null);
  const { state, completeActivity, recordAttempt, setRetellText, setFeeling, setEvaluationAnswer, submitScore, resetEvaluation } =
    useSession();
  const progress = state.progress;
  const done = progress?.stations[STATION].completedActivityIds ?? [];
  const retellDone = done.includes("s4-cerita-ulang");
  const answers = progress?.evaluation.answers ?? {};
  const feeling = state.reflection?.feeling ?? null;
  const feelingOption = FEELINGS.find((option) => option.id === feeling);
  const answeredCount = EVALUATION_QUIZ.filter((question) => answers[question.id]).length;
  const allAnswered = answeredCount === EVALUATION_QUIZ.length;
  const [remedialScore, setRemedialScore] = useState<number | null>(null);

  const showScore = () => {
    const score = calculateScore(EVALUATION_QUIZ, answers);
    submitScore(score);
    if (isPassingScore(score)) navigate(ROUTES.certificate);
    else setRemedialScore(score);
  };

  const retryQuiz = () => {
    resetEvaluation();
    setRemedialScore(null);
    quizRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
  };

  // Setelah cerita ulang tepat, pemandu mengarahkan ke kuis evaluasi.
  const wasRetellDone = useRef(retellDone);
  useEffect(() => {
    if (retellDone && !wasRetellDone.current) {
      wasRetellDone.current = true;
      quizRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    }
  }, [retellDone]);

  const missing = [
    !retellDone && "selesaikan Misi Menceritakan Kembali",
    !allAnswered && `jawab semua soal kuis (${answeredCount}/${EVALUATION_QUIZ.length})`,
    !feeling && "pilih perasaan kalian",
  ].filter(Boolean) as string[];

  return (
    <StationShell stationId={STATION}>
      <div className="flex flex-col gap-4">
        <RetellBoard
          done={retellDone}
          text={progress?.retellText ?? ""}
          onTextChange={setRetellText}
          onCorrect={() => completeActivity(STATION, "s4-cerita-ulang")}
          onWrong={() => recordAttempt(STATION)}
        />

        <section
          ref={quizRef}
          aria-labelledby="judul-kuis-evaluasi"
          className="relative flex scroll-mt-24 flex-col gap-4 rounded-[28px] border-4 border-ocean/40 bg-surface p-5 shadow-card"
        >
          <h2 id="judul-kuis-evaluasi" className="flex items-center gap-2 text-h3 font-black text-ocean-dark">
            <span className="rounded-full bg-ocean-dark px-3 py-0.5 text-[16px] text-white">Misi 2</span> Kuis Evaluasi Akhir
          </h2>
          {retellDone ? (
            <>
              <GuideBubble line="evaluasi" />
              <ol className="flex flex-col gap-4">
                {EVALUATION_QUIZ.map((question, number) => (
                  <li key={question.id} className="rounded-[22px] bg-cream p-4">
                    <p id={`eval-${question.id}`} className="mb-3 text-[20px] font-extrabold">
                      {number + 1}. {question.prompt}
                    </p>
                    <div role="group" aria-labelledby={`eval-${question.id}`} className="flex flex-wrap gap-3">
                      {question.options.map((option, optionIndex) => (
                        <QuizOption
                          key={option.id}
                          label={option.label}
                          colorIndex={optionIndex}
                          state={answers[question.id] === option.id ? "selected" : "idle"}
                          onSelect={() => setEvaluationAnswer(question.id, option.id)}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="flex items-center gap-2 rounded-[18px] bg-skylight p-4 text-[18px] font-bold">
              <Lock size={22} aria-hidden="true" /> Kuis terbuka setelah cerita kalian tepat. Ayo selesaikan Misi 1 dulu!
            </p>
          )}
        </section>

        <section aria-labelledby="judul-perasaan" className="flex flex-col gap-3 rounded-[28px] bg-linear-to-br from-lilac to-peach p-5 shadow-card">
          <h2 id="judul-perasaan" className="flex items-center gap-2 text-h3 font-black text-grape-dark">
            <span className="rounded-full bg-berry-dark px-3 py-0.5 text-[16px] text-white">Misi 3</span> Jurnal Perasaan
          </h2>
          <FeelingSelector
            legend={FEELING_PROMPT}
            value={feeling}
            onChange={(id) => {
              setFeeling(id);
              audio.play(FEELINGS.find((option) => option.id === id)?.audioSrc, `feeling:${id}`, "effect");
            }}
          />
          {feelingOption && (
            <FeedbackPanel kind="info" message={feelingOption.message}>
              <AudioButton src={feelingOption.audioSrc} id={`feeling:${feelingOption.id}`} label="Dengar pesan" showUnavailable={false} />
            </FeedbackPanel>
          )}
        </section>

        <section className="flex flex-col items-center gap-2 rounded-[28px] border-4 border-sun bg-surface p-5 text-center shadow-card">
          <Button
            size="lg"
            variant="honey"
            onClick={showScore}
            disabled={missing.length > 0}
            className="min-h-16 min-w-80 text-[24px]"
            icon={<Trophy size={28} aria-hidden="true" />}
          >
            Lihat Skor & Selesai
          </Button>
          {missing.length > 0 && <p className="text-[17px] font-semibold text-muted">Sebelum melihat skor, {missing.join(", ")}.</p>}
        </section>
      </div>

      <RemedialDialog
        score={remedialScore}
        onRetryQuiz={retryQuiz}
        onRetryMaterial={() => {
          resetEvaluation();
          navigate(ROUTES.map);
        }}
        onClose={() => setRemedialScore(null)}
      />
    </StationShell>
  );
}
