import { Map } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <AdventureLayout>
      <section className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-popup bg-surface p-8 text-center shadow-card">
        <h1 className="text-h2 font-extrabold">Wah, jalannya tidak ditemukan</h1>
        <p className="text-body">Ayo kembali ke peta petualangan.</p>
        <ButtonLink to={ROUTES.map} size="lg" icon={<Map size={22} aria-hidden="true" />}>
          Kembali ke Peta
        </ButtonLink>
      </section>
    </AdventureLayout>
  );
}
