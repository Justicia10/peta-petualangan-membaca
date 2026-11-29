import { useState } from "react";
import { useNavigate } from "react-router";
import { Play, UsersRound, Volume2 } from "lucide-react";
import { ROUTES } from "../app/routes";
import { SoundToggle } from "../components/audio/SoundToggle";
import { CoverScene } from "../components/illustrations/CoverScene";
import { CompassLogo } from "../components/layout/CompassLogo";
import { StorageNotice } from "../components/layout/StorageNotice";
import { Button } from "../components/ui/Button";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { OPENING_AUDIO } from "../data/assetManifest";
import { OPENING } from "../data/journey";
import { useAudioManager } from "../hooks/useAudio";
import { useSession } from "../hooks/useSession";
import { countCompletedStations } from "../utils/progress";

export function CoverPage() {
  const navigate = useNavigate();
  const audio = useAudioManager();
  const { state, resetSession } = useSession();
  const [confirmNew, setConfirmNew] = useState(false);
  const session = state.activeSession;

  const start = () => {
    // Audio hanya diputar setelah klik (tidak ada autoplay).
    audio.play(OPENING_AUDIO.start, "effect:start", "effect");
    navigate(session ? ROUTES.map : ROUTES.group);
  };

  const startNewGroup = () => {
    resetSession();
    setConfirmNew(false);
    navigate(ROUTES.group);
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <StorageNotice />
      <div className="relative flex flex-1 flex-col">
        <CoverScene className="absolute inset-0 h-full w-full" />
        <div className="absolute right-6 top-5 z-10 flex gap-2">
          {OPENING_AUDIO.greeting && (
            <Button
              variant="secondary"
              onClick={() => audio.play(OPENING_AUDIO.greeting, "opening:greeting")}
              icon={<Volume2 size={20} aria-hidden="true" />}
            >
              Dengar Sapaan
            </Button>
          )}
          <SoundToggle />
        </div>
        <main className="relative z-10 mx-auto flex w-full max-w-[var(--content-width)] flex-1 flex-col items-center px-6 pb-10 pt-10 text-center lg:pt-12">
          <div className="flex flex-col items-center gap-3 rounded-popup bg-surface/90 px-10 py-7 shadow-popup backdrop-blur-sm animate-pop-in">
            <CompassLogo size={64} />
            <h1 className="text-display font-extrabold text-text">{OPENING.title}</h1>
            <p className="text-h3 font-bold text-forest">{OPENING.subtitle}</p>
          </div>

          <div className="mt-auto flex flex-col items-center gap-3 pt-10">
            {session ? (
              <div className="flex flex-col items-center gap-3 rounded-card bg-surface/95 p-5 shadow-card">
                <p className="text-[18px]">
                  Sesi tersimpan: <strong>Regu {session.groupName}</strong> · {countCompletedStations(state.progress)} dari 4
                  pos selesai
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button size="lg" onClick={start} icon={<Play size={22} aria-hidden="true" />}>
                    Lanjutkan Sesi
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => setConfirmNew(true)}
                    icon={<UsersRound size={22} aria-hidden="true" />}
                  >
                    Mulai Kelompok Baru
                  </Button>
                </div>
              </div>
            ) : (
              <Button size="lg" onClick={start} className="min-w-56 text-[24px]" icon={<Play size={26} aria-hidden="true" />}>
                {OPENING.startLabel}
              </Button>
            )}
          </div>
        </main>
      </div>

      <ConfirmationDialog
        open={confirmNew}
        title="Mulai kelompok baru?"
        message={`Progres dan refleksi Regu ${session?.groupName ?? ""} akan dihapus dari perangkat ini. Lanjutkan?`}
        confirmLabel="Ya, Mulai Baru"
        danger
        onCancel={() => setConfirmNew(false)}
        onConfirm={startNewGroup}
      />
    </div>
  );
}
