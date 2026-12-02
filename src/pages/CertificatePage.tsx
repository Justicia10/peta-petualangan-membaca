import { useMemo } from "react";
import { useNavigate } from "react-router";
import { Award, Map, Printer, Star } from "lucide-react";
import { ROUTES } from "../app/routes";
import { GuideBubble } from "../components/guide/GuideBubble";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { Button, ButtonLink } from "../components/ui/Button";
import { DEVELOPER } from "../data/developer";
import { CERTIFICATE } from "../data/journey";
import { STATIONS } from "../data/stations";
import { useSession } from "../hooks/useSession";
import { isPassingScore } from "../utils/progress";

const CONFETTI_COLORS = ["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#845ef7", "#f06595", "#ff922b"];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        delay: `${(index % 9) * 0.12}s`,
        color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
        rotate: `${(index * 47) % 360}deg`,
      })),
    [],
  );
  return (
    <div aria-hidden="true" className="no-print">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={{ left: piece.left, animationDelay: piece.delay, background: piece.color, rotate: piece.rotate }}
        />
      ))}
    </div>
  );
}

/** L-08: Layar Apresiasi & Sertifikat (skor ≥ 70). */
export function CertificatePage() {
  const navigate = useNavigate();
  const { state, completeJourney } = useSession();
  const score = state.progress?.evaluation.score ?? null;
  const name = state.activeSession?.groupName ?? "";
  const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  if (!isPassingScore(score)) {
    return (
      <AdventureLayout>
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-[28px] bg-surface p-8 text-center shadow-card">
          <h1 className="text-h2 font-black">Sertifikat belum terbuka</h1>
          <p className="text-body">Selesaikan Puncak Tantangan dan dapatkan skor 70 atau lebih, ya!</p>
          <ButtonLink to={STATIONS["puncak-tantangan"].path} size="lg" variant="mission">
            Ke Puncak Tantangan
          </ButtonLink>
        </section>
      </AdventureLayout>
    );
  }

  return (
    <AdventureLayout>
      <Confetti />
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_310px] gap-4">
        <div className="flex min-h-0 flex-col items-center gap-3">
          <p className="no-print animate-pop-in rounded-[22px] bg-leaf-dark px-7 py-2 text-center text-[26px] font-black text-white shadow-[0_5px_0_#1b5e2a]">
            ⭐ SKOR KAMU: <span className="text-[36px] text-sun">{score}</span> — BERHASIL! ⭐
          </p>

          <section
            aria-label="Sertifikat Penghargaan"
            className="print-area relative w-full flex-1 rounded-[28px] bg-linear-to-br from-sun via-orange to-berry p-3 shadow-popup"
          >
            <div className="relative flex h-full flex-col items-center justify-center gap-1.5 rounded-[20px] border-4 border-dashed border-sun bg-surface px-8 py-4 text-center">
              <Star size={30} aria-hidden="true" className="absolute left-5 top-5 fill-sun text-sun-dark" />
              <Star size={30} aria-hidden="true" className="absolute right-5 top-5 fill-sun text-sun-dark" />
              <p className="text-[16px] font-extrabold uppercase tracking-[0.25em] text-grape-dark">{CERTIFICATE.title}</p>
              <h1 className="title-candy text-[50px] font-black leading-tight">{CERTIFICATE.award}</h1>
              <p className="text-[17px] font-semibold text-muted">{CERTIFICATE.givenTo}</p>
              <p className="border-b-4 border-sun px-6 text-[44px] font-black leading-tight text-night">{name}</p>
              <p className="max-w-[640px] text-[19px] font-semibold">{CERTIFICATE.body}</p>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-6">
                <span className="flex size-20 flex-col items-center justify-center rounded-full border-4 border-sun-dark bg-sun text-text shadow-card">
                  <Award size={30} aria-hidden="true" />
                  <span className="text-[11px] font-black">LENCANA EMAS</span>
                </span>
                <div className="text-left text-[15px]">
                  <p>
                    <strong>Skor akhir:</strong> {score}
                  </p>
                  <p>
                    <strong>Tanggal:</strong> {date}
                  </p>
                  <p>
                    <strong>Pengembang:</strong> {DEVELOPER.name}
                  </p>
                </div>
                <p className="rotate-[-4deg] rounded-[16px] bg-leaf-dark px-4 py-2 text-[20px] font-black text-white">{CERTIFICATE.praise}</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="no-print flex min-h-0 flex-col gap-3">
          <GuideBubble line="berhasil" autoPlay mood="cheer" layout="stack" />
          <div className="mt-auto flex flex-col gap-2">
            <Button variant="ocean" size="lg" onClick={() => window.print()} icon={<Printer size={22} aria-hidden="true" />}>
              Cetak Sertifikat
            </Button>
            <Button
              size="lg"
              onClick={() => {
                completeJourney();
                navigate(ROUTES.cover);
              }}
            >
              Selesai
            </Button>
            <ButtonLink to={ROUTES.map} variant="secondary" icon={<Map size={20} aria-hidden="true" />}>
              Kembali ke Peta
            </ButtonLink>
          </div>
        </aside>
      </div>
    </AdventureLayout>
  );
}
