import { ArrowRight, Award, Map, Sparkles } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";
import { APPRECIATION } from "../data/journey";
import { STATIONS } from "../data/stations";
import { useSession } from "../hooks/useSession";

export function AppreciationPage() {
  const { state } = useSession();
  const session = state.activeSession;

  // Apresiasi hanya terbuka setelah checkpoint di akhir Pos 4 dinyatakan tuntas.
  if (!state.progress?.checkpointPassed) {
    return (
      <AdventureLayout>
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-card">
          <h1 className="text-h2 font-extrabold">Apresiasi belum terbuka</h1>
          <p className="text-body">
            Selesaikan misi di semua pos, lalu tekan “Periksa Kesiapan” di Pos 4 – Puncak Tantangan.
          </p>
          <ButtonLink to={STATIONS["puncak-tantangan"].path} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
            Ke Puncak Tantangan
          </ButtonLink>
        </section>
      </AdventureLayout>
    );
  }

  return (
    <AdventureLayout background="lavender">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="flex flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-popup animate-pop-in">
          <span className="flex size-24 items-center justify-center rounded-full bg-honey animate-star" aria-hidden="true">
            <Award size={52} />
          </span>
          <h1 className="text-display font-extrabold">{APPRECIATION.title}</h1>
          <p className="text-h3 font-bold text-forest">Regu {session?.groupName}</p>
          <p className="text-body">{APPRECIATION.message}</p>
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Anggota regu">
            {session?.members.map((name) => (
              <li key={name} className="rounded-full bg-mist px-4 py-1 text-[18px] font-bold">
                ⭐ {name}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="judul-pengayaan" className="flex flex-col gap-4 rounded-popup bg-surface p-8 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="judul-pengayaan" className="flex items-center gap-2 text-h2 font-extrabold">
              <Sparkles size={28} aria-hidden="true" className="text-warning" /> {APPRECIATION.enrichmentTitle}
            </h2>
          </div>
          <p className="text-[18px] text-muted">Misi tambahan untuk berlatih lagi (tidak wajib).</p>
          <ol className="flex flex-col gap-3">
            {APPRECIATION.enrichmentSteps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-card bg-cream p-4 text-[19px]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender font-extrabold" aria-hidden="true">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-auto flex flex-wrap justify-between gap-3 pt-2">
            <ButtonLink to={ROUTES.map} variant="secondary" icon={<Map size={20} aria-hidden="true" />}>
              Kembali ke Peta
            </ButtonLink>
            <ButtonLink to={ROUTES.reflection} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
              Isi Jurnal Refleksi
            </ButtonLink>
          </div>
        </section>
      </div>
    </AdventureLayout>
  );
}
