import { useState } from "react";
import { Rocket, Users } from "lucide-react";
import { StoryAudioPlayer } from "../../components/audio/StoryAudioPlayer";
import { ReaderTurn } from "../../components/layout/ReaderTurn";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { ImageOrPlaceholder } from "../../components/ui/ImagePlaceholder";
import { Modal } from "../../components/ui/Modal";
import { CIRC_STEPS, STORY } from "../../data/station3";
import { STATIONS } from "../../data/stations";
import { useSession } from "../../hooks/useSession";
import { splitSentence } from "../../utils/vocabulary";
import { ChoiceQuiz } from "../evaluation/ChoiceQuiz";
import { VocabularyPopup } from "./VocabularyPopup";

const STATION = "kampung-cerita" as const;
const STEP_COLORS = ["bg-ocean-dark", "bg-leaf-dark", "bg-orange-dark"];

/** L-06: Pos 3 – Kampung Cerita & Diskusi CIRC (Baca Bersama → Misi Cerita). */
export function Station3Page() {
  const { state, completeActivity, recordAttempt } = useSession();
  const done = state.progress?.stations[STATION].completedActivityIds ?? [];
  const hasMembers = (state.activeSession?.readingOrder.length ?? 0) > 0;
  const [quizOpen, setQuizOpen] = useState(false);

  return (
    <StationShell stationId={STATION}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <article aria-labelledby="judul-cerita" className="flex flex-col gap-3 rounded-[28px] border-4 border-ocean/40 bg-surface p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="judul-cerita" className="text-h2 font-black text-ocean-dark">
              {STORY.title}
            </h2>
            <StoryAudioPlayer src={STORY.audioSrc} id={`story:${STORY.id}`} title={STORY.title} />
          </div>
          <ImageOrPlaceholder src={STORY.imageSrc} label={STORY.imageLabel} className="h-40 w-full" />
          <ol className="flex flex-col gap-1.5">
            {STORY.sentences.map((sentence, index) => (
              <li key={sentence} className="flex items-start gap-3 rounded-[18px] px-2 py-1 odd:bg-skylight/60">
                <span
                  aria-hidden="true"
                  className="mt-2 flex size-8 shrink-0 items-center justify-center rounded-full bg-ocean-dark text-[16px] font-black text-white"
                >
                  {index + 1}
                </span>
                <p className="text-[26px] font-semibold leading-[1.6] tracking-[0.01em]">
                  {splitSentence(sentence, STORY.vocabulary).map((part, partIndex) =>
                    part.vocabulary ? (
                      <VocabularyPopup key={partIndex} item={part.vocabulary} text={part.text} />
                    ) : (
                      <span key={partIndex}>{part.text}</span>
                    ),
                  )}
                </p>
              </li>
            ))}
          </ol>
        </article>

        <aside className="flex flex-col gap-4">
          <section aria-labelledby="judul-circ" className="flex flex-col gap-3 rounded-[28px] bg-skylight p-5 shadow-card">
            <h2 id="judul-circ" className="flex items-center gap-2 text-h3 font-black text-ocean-dark">
              <Users size={26} aria-hidden="true" /> Langkah Diskusi CIRC
            </h2>
            <ol className="flex flex-col gap-2">
              {CIRC_STEPS.map((step, index) => (
                <li key={step} className="flex items-center gap-3 rounded-[18px] bg-surface p-3 text-[18px] font-bold shadow-card">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-white ${STEP_COLORS[index]}`}>
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            {hasMembers && <ReaderTurn />}
          </section>

          <Button size="lg" variant="mission" onClick={() => setQuizOpen(true)} className="min-h-16 text-[23px]" icon={<Rocket size={26} aria-hidden="true" />}>
            {done.includes("s3-misi-cerita") ? "Ulangi Misi Cerita" : STATIONS[STATION].missionLabel}
          </Button>
        </aside>
      </div>

      <Modal open={quizOpen} title="Misi Cerita: Soal Cerita" onClose={() => setQuizOpen(false)} accent="sky" size="lg">
        <ChoiceQuiz
          questions={STORY.questions}
          voice={{ correct: "pos3Benar", incorrect: "pos3Salah", complete: "pos3Selesai" }}
          tone="sky"
          onWrongAnswer={() => recordAttempt(STATION)}
          onComplete={() => completeActivity(STATION, "s3-misi-cerita")}
          onClose={() => setQuizOpen(false)}
          next={{ path: STATIONS["puncak-tantangan"].path, label: "Lanjut ke Pos 4" }}
        />
      </Modal>
    </StationShell>
  );
}
