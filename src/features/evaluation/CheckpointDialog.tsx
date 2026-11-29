import { ArrowRight, CircleDashed } from "lucide-react";
import { Link } from "react-router";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { CHECKPOINT_TEXT } from "../../data/journey";
import type { PendingActivity } from "../../utils/progress";

interface CheckpointDialogProps {
  open: boolean;
  pending: PendingActivity[];
  onClose: () => void;
}

/** Pop-up penyemangat: menampilkan aktivitas wajib yang belum selesai beserta tautannya. */
export function CheckpointDialog({ open, pending, onClose }: CheckpointDialogProps) {
  return (
    <Modal
      open={open}
      title={CHECKPOINT_TEXT.notReadyTitle}
      onClose={onClose}
      accent="honey"
      footer={
        <Button variant="secondary" onClick={onClose} data-autofocus>
          Oke, Kami Lanjutkan
        </Button>
      }
    >
      <p className="mb-4 text-body">{CHECKPOINT_TEXT.notReadyMessage}</p>
      <p className="mb-2 text-[18px] font-extrabold">Misi yang belum selesai:</p>
      <ul className="flex flex-col gap-2">
        {pending.map(({ station, activity }) => (
          <li key={activity.id}>
            <Link
              to={station.path}
              onClick={onClose}
              className="flex items-center gap-3 rounded-card border-2 border-sand bg-surface px-4 py-3 hover:border-info"
            >
              <CircleDashed size={22} aria-hidden="true" className="shrink-0 text-muted" />
              <span className="flex-1">
                <span className="block text-[15px] font-bold text-muted">
                  Pos {station.number} – {station.shortTitle}
                </span>
                <span className="text-[18px] font-bold">{activity.todoHint}</span>
              </span>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
