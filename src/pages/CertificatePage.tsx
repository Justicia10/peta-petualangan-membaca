import { useMemo } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { CheckCircle2, Circle, Map, Printer } from "lucide-react";
import { ROUTES } from "../app/routes";
import { GuideBubble } from "../components/guide/GuideBubble";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { MessageScreen } from "../components/layout/MessageScreen";
import { Button, ButtonLink } from "../components/ui/Button";
import { STATION_ORDER, STATIONS } from "../data/stations";
import { CertificateCard } from "../features/certificate/CertificateCard";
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
    const progress = state.progress;
    return (
      <AdventureLayout scene="celebrate">
        <MessageScreen
          title="Sertifikat belum terbuka"
          message="Selesaikan semua pos dan dapatkan skor 70 atau lebih di Puncak Tantangan, ya!"
          actions={
            <>
              <ButtonLink to={STATIONS["puncak-tantangan"].path} size="lg" variant="mission">
                Ke Puncak Tantangan
              </ButtonLink>
              <ButtonLink to={ROUTES.map} size="lg" variant="secondary" icon={<Map size={22} aria-hidden="true" />}>
                Peta
              </ButtonLink>
            </>
          }
        >
          <ul className="grid w-full grid-cols-2 gap-2" aria-label="Langkah menuju sertifikat">
            {STATION_ORDER.map((id) => {
              const done = progress?.stations[id].completed ?? false;
              return (
                <li key={id} className="flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-[16px] font-bold">
                  {done ? (
                    <CheckCircle2 size={20} className="shrink-0 text-success" aria-hidden="true" />
                  ) : (
                    <Circle size={20} className="shrink-0 text-muted" aria-hidden="true" />
                  )}
                  Pos {STATIONS[id].number}
                  <span className="sr-only">{done ? "selesai" : "belum selesai"}</span>
                </li>
              );
            })}
          </ul>
          {score !== null && <p className="text-[16px] font-bold text-muted">Skor terakhir: {score}. Yuk, coba lagi!</p>}
        </MessageScreen>
      </AdventureLayout>
    );
  }

  return (
    <AdventureLayout scene="celebrate">
      <Confetti />
      {/* Versi cetak: di luar panggung yang diskalakan, berukuran tetap A4 lanskap. */}
      {createPortal(
        <div className="print-only" aria-hidden="true">
          <CertificateCard name={name} score={score} date={date} variant="print" className="h-full w-full" />
        </div>,
        document.body,
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 min-[820px]:grid-cols-[minmax(0,1fr)_310px] gap-4">
        <div className="flex min-h-0 flex-col items-center gap-3">
          <p className="no-print animate-pop-in rounded-[22px] bg-leaf-dark px-7 py-2 text-center text-[26px] font-black text-white shadow-[0_5px_0_#1b5e2a]">
            ⭐ SKOR KAMU: <span className="text-[36px] text-sun">{score}</span> — BERHASIL! ⭐
          </p>

          <CertificateCard name={name} score={score} date={date} className="w-full flex-1" />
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
