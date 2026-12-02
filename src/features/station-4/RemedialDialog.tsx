import { BookOpenCheck, RotateCcw } from "lucide-react";
import { GuideBubble } from "../../components/guide/GuideBubble";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { REMEDIAL } from "../../data/journey";
import { PASS_SCORE } from "../../data/stations";

interface RemedialDialogProps {
  score: number | null;
  onRetryQuiz: () => void;
  onRetryMaterial: () => void;
  onClose: () => void;
}

/** L-09: Pop-up Remedial (skor < 70) dengan pilihan Ulang Kuis / Ulang Materi. */
export function RemedialDialog({ score, onRetryQuiz, onRetryMaterial, onClose }: RemedialDialogProps) {
  return (
    <Modal
      open={score !== null}
      title="Tetap semangat!"
      onClose={onClose}
      accent="sky"
      footer={
        <>
          <Button variant="ocean" size="lg" onClick={onRetryQuiz} icon={<RotateCcw size={22} aria-hidden="true" />} data-autofocus>
            Ulang Kuis
          </Button>
          <Button variant="mission" size="lg" onClick={onRetryMaterial} icon={<BookOpenCheck size={22} aria-hidden="true" />}>
            Ulang Materi
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="rounded-[22px] bg-skylight px-6 py-3 text-[22px] font-black text-ocean-dark">
          SKOR KAMU: <span className="text-[40px]">{score}</span>
          <span className="block text-[15px] font-bold text-muted">Batas berhasil: {PASS_SCORE}</span>
        </p>
        <p className="text-[19px] font-bold">{REMEDIAL.message}</p>
        <GuideBubble line="remedial" autoPlay mood="cheer" className="w-full text-left" />
      </div>
    </Modal>
  );
}
