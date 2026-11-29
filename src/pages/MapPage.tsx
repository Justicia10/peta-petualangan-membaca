import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, BookOpenCheck, Compass, Flag, NotebookPen, Settings2, Target } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AudioButton } from "../components/audio/AudioButton";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { Button, ButtonLink } from "../components/ui/Button";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { Modal } from "../components/ui/Modal";
import { ProgressIndicator } from "../components/ui/ProgressIndicator";
import { OPENING_AUDIO } from "../data/assetManifest";
import { GROUP_GUIDE, LEARNING_GOALS, MAP_TEXT } from "../data/journey";
import { STATION_ORDER, STATIONS } from "../data/stations";
import { AdventureMap } from "../features/adventure-map/AdventureMap";
import { useSession } from "../hooks/useSession";
import { countCompletedStations, getRecommendedStation } from "../utils/progress";

type InfoWindow = "guide" | "goals" | "session" | null;

export function MapPage() {
  const navigate = useNavigate();
  const { state, resetSession } = useSession();
  const [info, setInfo] = useState<InfoWindow>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const progress = state.progress;
  const session = state.activeSession;
  const recommendedId = getRecommendedStation(progress);
  const recommended = recommendedId ? STATIONS[recommendedId] : null;
  const completedCount = countCompletedStations(progress);

  let cta: React.ReactNode;
  if (progress?.journeyCompletedAt) {
    cta = (
      <ButtonLink to={ROUTES.finish} size="lg" icon={<Flag size={22} aria-hidden="true" />}>
        Lihat Hasil Petualangan
      </ButtonLink>
    );
  } else if (progress?.checkpointPassed) {
    cta = (
      <ButtonLink to={ROUTES.appreciation} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
        Lanjut ke Apresiasi
      </ButtonLink>
    );
  } else if (recommended) {
    cta = (
      <ButtonLink to={recommended.path} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
        Ayo ke Pos {recommended.number}: {recommended.shortTitle}
      </ButtonLink>
    );
  } else {
    cta = (
      <ButtonLink to={STATIONS["puncak-tantangan"].path} size="lg" icon={<BookOpenCheck size={22} aria-hidden="true" />}>
        Periksa Kesiapan di Pos 4
      </ButtonLink>
    );
  }

  return (
    <AdventureLayout showMapButton={false} className="py-4">
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <h1 className="flex items-center gap-2 text-h1 font-extrabold">
            <Compass size={34} aria-hidden="true" className="text-forest" /> Peta Utama
          </h1>
          <p className="text-[18px]">{MAP_TEXT.instruction}</p>
          <ProgressIndicator
            className="mt-2 max-w-md"
            value={completedCount}
            max={STATION_ORDER.length}
            label="Jumlah pos selesai"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={() => setInfo("guide")} icon={<BookOpenCheck size={20} aria-hidden="true" />}>
            Panduan
          </Button>
          <Button variant="secondary" onClick={() => setInfo("goals")} icon={<Target size={20} aria-hidden="true" />}>
            Tujuan
          </Button>
          <Button variant="ghost" onClick={() => setInfo("session")} icon={<Settings2 size={20} aria-hidden="true" />}>
            Sesi
          </Button>
          {cta}
        </div>
      </div>

      <AdventureMap progress={progress} recommended={progress?.checkpointPassed ? null : recommendedId} />

      <Modal open={info === "guide"} title="Panduan Petualangan" onClose={() => setInfo(null)} accent="sky">
        <div className="flex flex-col gap-3 text-[18px]">
          <AudioButton src={OPENING_AUDIO.mapGuide} id="opening:map-guide" label="Dengar arahan peta" />
          <ol className="flex list-decimal flex-col gap-2 pl-6">
            <li>Mulai dari Pos 1, lalu lanjut ke pos berikutnya. Pos yang disarankan diberi tanda.</li>
            <li>Kalian boleh membuka pos mana saja dari peta, juga pos yang sudah selesai.</li>
            <li>Selesaikan semua misi di setiap pos. Tanda centang muncul jika pos selesai.</li>
            <li>Di Pos 4, periksa kesiapan kalian untuk menuju apresiasi dan jurnal.</li>
          </ol>
          <p className="font-bold">Ingat aturan kerja sama:</p>
          <ul className="flex flex-col gap-1 pl-2">
            {GROUP_GUIDE.rules.map((rule) => (
              <li key={rule}>• {rule}</li>
            ))}
          </ul>
        </div>
      </Modal>

      <Modal open={info === "goals"} title="Tujuan Belajar" onClose={() => setInfo(null)} accent="lavender" size="lg">
        <div className="flex flex-col gap-4 text-[17px]">
          <section>
            <h3 className="text-[19px] font-extrabold">Capaian Pembelajaran (Membaca & Memirsa)</h3>
            <p>{LEARNING_GOALS.cp}</p>
          </section>
          <section>
            <h3 className="text-[19px] font-extrabold">Tujuan Pembelajaran</h3>
            <p>{LEARNING_GOALS.tp}</p>
          </section>
          <section>
            <h3 className="text-[19px] font-extrabold">Tujuan tiap pos</h3>
            <ul className="flex flex-col gap-1.5">
              {STATION_ORDER.map((id) => (
                <li key={id}>
                  <strong>
                    Pos {STATIONS[id].number} – {STATIONS[id].shortTitle}:
                  </strong>{" "}
                  {STATIONS[id].goal}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Modal>

      <Modal open={info === "session"} title="Sesi Kelompok" onClose={() => setInfo(null)}>
        {session && (
          <div className="flex flex-col gap-3 text-[18px]">
            <p>
              <strong>Regu:</strong> {session.groupName}
            </p>
            <p>
              <strong>Ketua:</strong> {session.leader}
            </p>
            <div>
              <strong>Urutan membaca:</strong>
              <ol className="list-decimal pl-6">
                {session.readingOrder.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ol>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 border-t border-border pt-4">
              <ButtonLink to={ROUTES.reflection} variant="secondary" icon={<NotebookPen size={20} aria-hidden="true" />}>
                Jurnal
              </ButtonLink>
              <Button
                variant="danger"
                onClick={() => {
                  setInfo(null);
                  setConfirmReset(true);
                }}
              >
                Reset / Kelompok Baru
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmationDialog
        open={confirmReset}
        title="Hapus sesi kelompok ini?"
        message={`Semua progres dan refleksi Regu ${session?.groupName ?? ""} akan dihapus dari perangkat ini dan tidak dapat dikembalikan.`}
        confirmLabel="Ya, Hapus Sesi"
        danger
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          resetSession();
          navigate(ROUTES.group);
        }}
      />
    </AdventureLayout>
  );
}
