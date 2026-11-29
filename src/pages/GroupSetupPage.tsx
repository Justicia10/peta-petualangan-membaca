import { useState } from "react";
import { useNavigate } from "react-router";
import { HeartHandshake, Map } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AudioButton } from "../components/audio/AudioButton";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { OPENING_AUDIO } from "../data/assetManifest";
import { GROUP_GUIDE } from "../data/journey";
import { GroupSetupForm, type GroupFormValues } from "../features/group-setup/GroupSetupForm";
import { useSession } from "../hooks/useSession";

export function GroupSetupPage() {
  const navigate = useNavigate();
  const { state, startSession } = useSession();
  const [pending, setPending] = useState<GroupFormValues | null>(null);
  const existing = state.activeSession;

  const begin = (values: GroupFormValues) => {
    startSession(values);
    navigate(ROUTES.map);
  };

  const handleSubmit = (values: GroupFormValues) => {
    if (existing) setPending(values);
    else begin(values);
  };

  return (
    <AdventureLayout showMapButton={false}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section aria-labelledby="judul-kelompok" className="rounded-popup bg-surface p-6 shadow-card lg:p-8">
          <h1 id="judul-kelompok" className="text-h1 font-extrabold">
            Identitas & Kelompok
          </h1>
          <p className="mb-5 text-body">{GROUP_GUIDE.intro}</p>
          {existing && (
            <div className="mb-5 flex flex-wrap items-center gap-3 rounded-card bg-mist p-4">
              <p className="flex-1 text-[17px]">
                Sudah ada sesi <strong>Regu {existing.groupName}</strong>. Mengisi formulir ini akan memulai kelompok
                baru.
              </p>
              <ButtonLink to={ROUTES.map} variant="secondary" icon={<Map size={20} aria-hidden="true" />}>
                Lanjutkan Sesi
              </ButtonLink>
            </div>
          )}
          <GroupSetupForm onSubmit={handleSubmit} />
        </section>

        <aside aria-labelledby="judul-panduan" className="flex flex-col gap-4">
          <div className="rounded-popup bg-mist p-6 shadow-card">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 id="judul-panduan" className="flex items-center gap-2 text-h3 font-extrabold">
                <HeartHandshake size={28} aria-hidden="true" className="text-forest" />
                Aturan kerja sama
              </h2>
              <AudioButton src={OPENING_AUDIO.groupGuide} id="opening:group-guide" label="Dengar panduan kelompok" />
            </div>
            <ul className="flex flex-col gap-2 text-[18px]">
              {GROUP_GUIDE.rules.map((rule, index) => (
                <li key={rule} className="flex gap-3">
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface text-[15px] font-extrabold"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-popup bg-surface p-6 shadow-card">
            <h2 className="mb-2 text-[20px] font-extrabold">Saran peran (boleh bergantian)</h2>
            <ul className="flex flex-col gap-1.5 text-[17px]">
              {GROUP_GUIDE.roleSuggestions.map((role) => (
                <li key={role}>• {role}</li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] text-muted">
              Catatan guru: cukup nama panggilan. Data hanya disimpan di perangkat ini.
            </p>
          </div>
        </aside>
      </div>

      <ConfirmationDialog
        open={pending !== null}
        title="Ganti dengan kelompok baru?"
        message={`Progres Regu ${existing?.groupName ?? ""} akan dihapus dan diganti dengan Regu ${pending?.groupName ?? ""}.`}
        confirmLabel="Ya, Ganti Kelompok"
        danger
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending) begin(pending);
          setPending(null);
        }}
      />
    </AdventureLayout>
  );
}
