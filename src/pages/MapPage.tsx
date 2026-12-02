import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Award, BookOpenCheck, Settings2 } from "lucide-react";
import { ROUTES } from "../app/routes";
import { GuideBubble } from "../components/guide/GuideBubble";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { Button, ButtonLink } from "../components/ui/Button";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { Modal } from "../components/ui/Modal";
import { ProgressIndicator } from "../components/ui/ProgressIndicator";
import { STATION_ORDER, STATIONS } from "../data/stations";
import { AdventureMap } from "../features/adventure-map/AdventureMap";
import { useSession } from "../hooks/useSession";
import { countCompletedStations, getRecommendedStation, isPassingScore } from "../utils/progress";

/** L-02: Beranda Peta Petualangan. */
export function MapPage() {
  const navigate = useNavigate();
  const { state, resetSession } = useSession();
  const [sessionOpen, setSessionOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const progress = state.progress;
  const session = state.activeSession;
  const recommendedId = getRecommendedStation(progress);
  const recommended = recommendedId ? STATIONS[recommendedId] : null;
  const passed = isPassingScore(progress?.evaluation.score ?? null);

  return (
    <AdventureLayout showMapButton={false} className="py-4">
      <div className="mb-3 grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <h1 className="text-h1 font-black text-night">
            Halo, <span className="text-orange-dark">{session?.groupName}</span>! 👋
          </h1>
          <GuideBubble line="peta" autoPlay size="md" className="-mt-2 max-w-[760px]" />
        </div>
        <div className="mb-4 flex flex-col items-stretch gap-2">
          <ProgressIndicator value={countCompletedStations(progress)} max={STATION_ORDER.length} label="Jumlah pos selesai" />
          <div className="flex flex-wrap gap-2">
            <ButtonLink to={ROUTES.guide} variant="grape" icon={<BookOpenCheck size={20} aria-hidden="true" />}>
              Panduan & CP/ITP
            </ButtonLink>
            <Button variant="ghost" onClick={() => setSessionOpen(true)} icon={<Settings2 size={20} aria-hidden="true" />}>
              Sesi
            </Button>
          </div>
          {passed ? (
            <ButtonLink to={ROUTES.certificate} size="lg" variant="honey" icon={<Award size={22} aria-hidden="true" />}>
              Lihat Sertifikat
            </ButtonLink>
          ) : (
            recommended && (
              <ButtonLink to={recommended.path} size="lg" variant="mission" icon={<ArrowRight size={22} aria-hidden="true" />}>
                Mulai Petualangan {recommended.number}
              </ButtonLink>
            )
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1040px]">
        <AdventureMap progress={progress} recommended={passed ? null : recommendedId} />
      </div>

      <Modal open={sessionOpen} title="Sesi Petualangan" onClose={() => setSessionOpen(false)}>
        {session && (
          <div className="flex flex-col gap-3 text-[18px]">
            <p>
              <strong>Nama:</strong> {session.groupName}
            </p>
            {session.readingOrder.length > 0 && (
              <div>
                <strong>Urutan membaca:</strong>
                <ol className="list-decimal pl-6">
                  {session.readingOrder.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ol>
              </div>
            )}
            <div className="mt-2 border-t border-border pt-4">
              <Button
                variant="danger"
                onClick={() => {
                  setSessionOpen(false);
                  setConfirmReset(true);
                }}
              >
                Reset / Mulai Baru
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmationDialog
        open={confirmReset}
        title="Hapus sesi ini?"
        message={`Semua progres ${session?.groupName ?? ""} akan dihapus dari perangkat ini dan tidak dapat dikembalikan.`}
        confirmLabel="Ya, Hapus Sesi"
        danger
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          resetSession();
          navigate(ROUTES.cover);
        }}
      />
    </AdventureLayout>
  );
}
