import { useState } from "react";
import { useNavigate } from "react-router";
import { Home, Map, NotebookPen, PartyPopper, UsersRound } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { Button, ButtonLink } from "../components/ui/Button";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { FINISH } from "../data/journey";
import { STATIONS } from "../data/stations";
import { FEELINGS } from "../data/station4";
import { useSession } from "../hooks/useSession";

export function FinishPage() {
  const navigate = useNavigate();
  const { state, resetSession } = useSession();
  const [confirmNew, setConfirmNew] = useState(false);
  const reflection = state.reflection;
  const finished = Boolean(state.progress?.journeyCompletedAt);
  const feeling = FEELINGS.find((option) => option.id === reflection?.feeling);

  if (!finished) {
    return (
      <AdventureLayout>
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-card">
          <h1 className="text-h2 font-extrabold">Petualangan belum selesai</h1>
          <p className="text-body">Lanjutkan petualangan dari peta, ya.</p>
          <ButtonLink to={ROUTES.map} size="lg" icon={<Map size={22} aria-hidden="true" />}>
            Ke Peta
          </ButtonLink>
        </section>
      </AdventureLayout>
    );
  }

  return (
    <AdventureLayout background="forest">
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-popup animate-pop-in">
        <span className="flex size-24 items-center justify-center rounded-full bg-honey animate-star" aria-hidden="true">
          <PartyPopper size={50} />
        </span>
        <h1 className="text-display font-extrabold">{FINISH.title}</h1>
        <p className="text-body">{FINISH.message}</p>

        <dl className="grid w-full gap-3 rounded-card bg-cream p-5 text-left text-[18px] sm:grid-cols-2">
          <div>
            <dt className="font-bold text-muted">Regu</dt>
            <dd className="font-extrabold">{state.activeSession?.groupName}</dd>
          </div>
          <div>
            <dt className="font-bold text-muted">Perasaan</dt>
            <dd className="font-extrabold">{feeling ? `${feeling.emoji} ${feeling.label}` : "-"}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-bold text-muted">Ingin dilatih lagi</dt>
            <dd className="font-extrabold">
              {reflection?.practiceAreas.length
                ? reflection.practiceAreas.map((id) => STATIONS[id].shortTitle).join(", ")
                : "-"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-bold text-muted">Janji latihan</dt>
            <dd className="font-extrabold">{reflection?.commitment || "-"}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <ButtonLink to={ROUTES.reflection} variant="secondary" icon={<NotebookPen size={20} aria-hidden="true" />}>
            Ubah Jurnal
          </ButtonLink>
          <ButtonLink to={ROUTES.map} variant="secondary" icon={<Map size={20} aria-hidden="true" />}>
            Lihat Peta
          </ButtonLink>
          <ButtonLink to={ROUTES.cover} variant="secondary" icon={<Home size={20} aria-hidden="true" />}>
            Halaman Awal
          </ButtonLink>
          <Button onClick={() => setConfirmNew(true)} icon={<UsersRound size={20} aria-hidden="true" />}>
            Kelompok Berikutnya
          </Button>
        </div>
      </section>

      <ConfirmationDialog
        open={confirmNew}
        title="Mulai kelompok berikutnya?"
        message="Data regu ini akan dihapus dari perangkat agar kelompok berikutnya mulai dari awal."
        confirmLabel="Ya, Mulai Baru"
        danger
        onCancel={() => setConfirmNew(false)}
        onConfirm={() => {
          setConfirmNew(false);
          resetSession();
          navigate(ROUTES.group);
        }}
      />
    </AdventureLayout>
  );
}
