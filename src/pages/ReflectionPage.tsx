import { useNavigate } from "react-router";
import { ArrowRight, NotebookPen } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";
import { JOURNAL } from "../data/journey";
import { STATIONS } from "../data/stations";
import { ReflectionForm } from "../features/reflection/ReflectionForm";
import { useSession } from "../hooks/useSession";

export function ReflectionPage() {
  const navigate = useNavigate();
  const { state, setFeeling, saveReflection, completeJourney } = useSession();

  // Sesuai flowchart, jurnal dibuka setelah apresiasi (checkpoint tuntas).
  if (!state.progress?.checkpointPassed) {
    return (
      <AdventureLayout>
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-card">
          <h1 className="text-h2 font-extrabold">Jurnal belum terbuka</h1>
          <p className="text-body">Jurnal refleksi dibuka setelah kelompok tuntas di Puncak Tantangan.</p>
          <ButtonLink to={STATIONS["puncak-tantangan"].path} size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
            Ke Puncak Tantangan
          </ButtonLink>
        </section>
      </AdventureLayout>
    );
  }

  return (
    <AdventureLayout background="lavender">
      <section aria-labelledby="judul-jurnal" className="mx-auto max-w-3xl rounded-popup bg-surface p-6 shadow-card lg:p-8">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h1 id="judul-jurnal" className="flex items-center gap-2 text-h1 font-extrabold">
            <NotebookPen size={34} aria-hidden="true" className="text-[#8f78b8]" /> {JOURNAL.title}
          </h1>
        </div>
        <p className="mb-5 text-[18px] text-muted">{JOURNAL.intro}</p>
        <ReflectionForm
          initial={state.reflection}
          onSave={(values) => {
            setFeeling(values.feeling);
            saveReflection({ note: values.note, practiceAreas: values.practiceAreas, commitment: values.commitment });
            completeJourney();
            navigate(ROUTES.finish);
          }}
        />
      </section>
    </AdventureLayout>
  );
}
