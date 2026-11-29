import { useState } from "react";
import { BookOpenCheck, CheckCircle2, MessagesSquare, Users } from "lucide-react";
import { StoryAudioPlayer } from "../../components/audio/StoryAudioPlayer";
import { ReaderTurn } from "../../components/layout/ReaderTurn";
import { StationShell } from "../../components/layout/StationShell";
import { Button } from "../../components/ui/Button";
import { ImageOrPlaceholder } from "../../components/ui/ImagePlaceholder";
import { Modal } from "../../components/ui/Modal";
import { CIRC_STEPS, STORY } from "../../data/station3";
import { useCurrentReader, useSession } from "../../hooks/useSession";
import { cn } from "../../utils/cn";
import { splitSentence } from "../../utils/vocabulary";
import { ChoiceQuiz } from "../evaluation/ChoiceQuiz";
import { VocabularyPopup } from "./VocabularyPopup";

const STATION = "kampung-cerita" as const;

export function Station3Page() {
  const { state, completeActivity, recordAttempt, nextReader } = useSession();
  const reader = useCurrentReader();
  const done = state.progress?.stations[STATION].completedActivityIds ?? [];
  const readAlready = done.includes("s3-baca-bergantian");
  const discussedAlready = done.includes("s3-diskusi");
  const [readBy, setReadBy] = useState<Record<number, string>>({});
  const [discussed, setDiscussed] = useState<number[]>([]);
  const [quizOpen, setQuizOpen] = useState(false);

  const markRead = (index: number) => {
    if (readBy[index] !== undefined) return;
    const next = { ...readBy, [index]: reader ?? "Kelompok" };
    setReadBy(next);
    nextReader();
    if (STORY.sentences.every((_, i) => next[i] !== undefined)) completeActivity(STATION, "s3-baca-bergantian");
  };

  const toggleDiscussed = (index: number) => {
    const next = discussed.includes(index) ? discussed.filter((i) => i !== index) : [...discussed, index];
    setDiscussed(next);
    if (STORY.discussionPrompts.every((_, i) => next.includes(i))) completeActivity(STATION, "s3-diskusi");
  };

  const nextSentence = STORY.sentences.findIndex((_, i) => readBy[i] === undefined);

  return (
    <StationShell stationId={STATION}>
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Kiri: bacaan */}
        <article aria-labelledby="judul-cerita" className="flex flex-col gap-3 rounded-popup bg-surface p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-cerita" className="text-h2 font-extrabold">
              {STORY.title}
            </h2>
          </div>
          <div className="grid items-center gap-3 sm:grid-cols-[180px_minmax(0,1fr)]">
            <ImageOrPlaceholder src={STORY.imageSrc} label={STORY.imageLabel} className="h-28 w-full" />
            <StoryAudioPlayer src={STORY.audioSrc} id={`story:${STORY.id}`} title={STORY.title} />
          </div>
          <ol className="flex flex-col gap-2">
            {STORY.sentences.map((sentence, index) => {
              const isRead = readAlready || readBy[index] !== undefined;
              const isNext = !readAlready && index === nextSentence;
              return (
                <li
                  key={sentence}
                  className={cn(
                    "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-card border-2 px-4 py-2.5",
                    isNext ? "border-info bg-skylight" : isRead ? "border-transparent bg-mist/60" : "border-transparent",
                  )}
                >
                  <p className="min-w-0 flex-1 text-[24px] leading-[1.6] tracking-[0.01em]">
                    {splitSentence(sentence, STORY.vocabulary).map((part, partIndex) =>
                      part.vocabulary ? (
                        <VocabularyPopup key={partIndex} item={part.vocabulary} text={part.text} />
                      ) : (
                        <span key={partIndex}>{part.text}</span>
                      ),
                    )}
                  </p>
                  {isRead ? (
                    <span className="inline-flex items-center gap-1 text-[15px] font-bold text-success-dark">
                      <CheckCircle2 size={18} aria-hidden="true" />
                      {readBy[index] ? `Dibaca ${readBy[index]}` : "Sudah dibaca"}
                    </span>
                  ) : (
                    isNext && (
                      <Button variant="secondary" className="min-h-11 text-[16px]" onClick={() => markRead(index)}>
                        Sudah dibaca
                      </Button>
                    )
                  )}
                </li>
              );
            })}
          </ol>
          <p className="text-[16px] text-muted">Klik kata yang diberi garis titik-titik untuk melihat artinya.</p>
        </article>

        {/* Kanan: tugas CIRC */}
        <div className="flex flex-col gap-4">
          <section aria-labelledby="judul-baca-bergantian" className="flex flex-col gap-3 rounded-popup bg-skylight p-6 shadow-card">
            <h2 id="judul-baca-bergantian" className="flex items-center gap-2 text-h3 font-extrabold">
              <Users size={26} aria-hidden="true" className="text-info" /> Baca bergantian
            </h2>
            <ol className="flex list-decimal flex-col gap-1 pl-6 text-[18px]">
              {CIRC_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            {readAlready || nextSentence === -1 ? (
              <p className="flex items-center gap-2 text-[18px] font-bold text-success-dark">
                <BookOpenCheck size={22} aria-hidden="true" /> Semua kalimat sudah dibaca. Hebat!
              </p>
            ) : (
              <ReaderTurn />
            )}
          </section>

          <section aria-labelledby="judul-diskusi" className="flex flex-col gap-3 rounded-popup bg-surface p-6 shadow-card">
            <h2 id="judul-diskusi" className="flex items-center gap-2 text-h3 font-extrabold">
              <MessagesSquare size={26} aria-hidden="true" className="text-info" /> Diskusi kelompok
            </h2>
            <p className="text-[17px] text-muted">Bicarakan bersama. Centang jika sudah didiskusikan.</p>
            <ul className="flex flex-col gap-2">
              {STORY.discussionPrompts.map((prompt, index) => {
                const checked = discussedAlready || discussed.includes(index);
                return (
                  <li key={prompt}>
                    <label
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-card border-2 px-4 py-2.5 text-[18px]",
                        checked ? "border-success/50 bg-mist" : "border-sand hover:border-sky",
                      )}
                    >
                      <input
                        type="checkbox"
                        className="mt-1 size-6 shrink-0 accent-forest"
                        checked={checked}
                        disabled={discussedAlready}
                        onChange={() => toggleDiscussed(index)}
                      />
                      <span className={checked ? "font-bold" : undefined}>{prompt}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-3 rounded-popup bg-surface p-6 shadow-card">
            <div>
              <h2 className="text-h3 font-extrabold">Soal Cerita</h2>
              <p className="text-[17px] text-muted">Jawab pertanyaan tentang isi cerita.</p>
            </div>
            <Button size="lg" onClick={() => setQuizOpen(true)}>
              {done.includes("s3-soal-cerita") ? "Ulangi Soal" : "Buka Soal Cerita"}
            </Button>
          </section>
        </div>
      </div>

      <Modal open={quizOpen} title="Soal Cerita" onClose={() => setQuizOpen(false)} accent="sky" size="lg">
        <ChoiceQuiz
          questions={STORY.questions}
          tone="sky"
          onWrongAnswer={() => recordAttempt(STATION)}
          onComplete={() => completeActivity(STATION, "s3-soal-cerita")}
          onClose={() => setQuizOpen(false)}
          completeMessage="Kalian sudah memahami isi cerita dengan baik!"
        />
      </Modal>
    </StationShell>
  );
}
