import { useState } from "react";
import { useNavigate } from "react-router";
import { CheckCircle2, Flag, ListChecks } from "lucide-react";
import { ROUTES } from "../../app/routes";
import { AudioButton } from "../../components/audio/AudioButton";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { CHECKPOINT_TEXT } from "../../data/journey";
import { EVALUATION_QUIZ, FEELING_PROMPT, FEELINGS } from "../../data/station4";
import { useAudioManager } from "../../hooks/useAudio";
import { useSession } from "../../hooks/useSession";
import { evaluateCheckpoint, type PendingActivity } from "../../utils/progress";
import { CheckpointDialog } from "../evaluation/CheckpointDialog";
import { ChoiceQuiz } from "../evaluation/ChoiceQuiz";
import { FeelingSelector } from "./FeelingSelector";
import { MissionBoard } from "./MissionBoard";

const STATION = "puncak-tantangan" as const;

export function Station4Page() {
  const navigate = useNavigate();
  const audio = useAudioManager();
  const { state, completeActivity, recordAttempt, setMission, setFeeling, passCheckpoint } = useSession();
  const progress = state.progress;
  const done = progress?.stations[STATION].completedActivityIds ?? [];
  const feeling = state.reflection?.feeling ?? null;
  const feelingOption = FEELINGS.find((option) => option.id === feeling);
  const [quizOpen, setQuizOpen] = useState(false);
  const [pending, setPending] = useState<PendingActivity[] | null>(null);

  const checkReadiness = () => {
    const result = evaluateCheckpoint(progress);
    if (result.ready) {
      passCheckpoint();
      navigate(ROUTES.appreciation);
    } else {
      setPending(result.pending);
    }
  };

  return (
    <StationShell stationId={STATION} hideNextCta>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <MissionBoard
          mission={progress?.mission ?? { mode: null, text: "" }}
          completed={done.includes("s4-misi-kelompok")}
          onComplete={(mission) => {
            setMission(mission);
            completeActivity(STATION, "s4-misi-kelompok");
          }}
        />

        <div className="flex flex-col gap-4">
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-popup bg-surface p-6 shadow-card">
            <div>
              <h2 className="flex items-center gap-2 text-h3 font-extrabold">
                Kuis Evaluasi
                {done.includes("s4-kuis-evaluasi") && (
                  <CheckCircle2 size={22} className="text-success" aria-label="selesai" />
                )}
              </h2>
              <p className="text-[17px] text-muted">Ingat lagi semua pos yang sudah dilewati.</p>
            </div>
            <Button onClick={() => setQuizOpen(true)}>
              {done.includes("s4-kuis-evaluasi") ? "Ulangi Kuis" : "Mulai Kuis"}
            </Button>
          </section>

          <section aria-labelledby="judul-perasaan" className="flex flex-col gap-3 rounded-popup bg-lilac p-6 shadow-card">
            <h2 id="judul-perasaan" className="sr-only">
              Perasaan belajar
            </h2>
            <FeelingSelector
              legend={FEELING_PROMPT}
              value={feeling}
              onChange={(id) => {
                setFeeling(id);
                completeActivity(STATION, "s4-perasaan");
                audio.play(FEELINGS.find((option) => option.id === id)?.audioSrc, `effect:feeling-${id}`, "effect");
              }}
            />
            {feelingOption && (
              <FeedbackPanel kind="info" message={feelingOption.message}>
                <AudioButton
                  src={feelingOption.audioSrc}
                  id={`feeling:${feelingOption.id}`}
                  label="Dengar pesan"
                  showUnavailable={false}
                />
              </FeedbackPanel>
            )}
          </section>
        </div>
      </div>

      <section
        aria-labelledby="judul-checkpoint"
        className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-popup border-[3px] border-honey bg-honey/30 p-6"
      >
        <div className="flex items-center gap-3">
          <ListChecks size={36} aria-hidden="true" className="shrink-0 text-warning" />
          <div>
            <h2 id="judul-checkpoint" className="text-h3 font-extrabold">
              {CHECKPOINT_TEXT.title}
            </h2>
            <p className="text-[17px]">Periksa apakah semua misi di keempat pos sudah selesai.</p>
          </div>
        </div>
        <Button size="lg" onClick={checkReadiness} icon={<Flag size={22} aria-hidden="true" />}>
          Selesai & {CHECKPOINT_TEXT.button}
        </Button>
      </section>

      <Modal open={quizOpen} title="Kuis Evaluasi" onClose={() => setQuizOpen(false)} accent="lavender" size="lg">
        <ChoiceQuiz
          questions={EVALUATION_QUIZ}
          tone="lavender"
          onWrongAnswer={() => recordAttempt(STATION)}
          onComplete={() => completeActivity(STATION, "s4-kuis-evaluasi")}
          onClose={() => setQuizOpen(false)}
          completeMessage="Kalian sudah mengingat pelajaran dari semua pos!"
        />
      </Modal>

      <CheckpointDialog open={pending !== null} pending={pending ?? []} onClose={() => setPending(null)} />
    </StationShell>
  );
}
