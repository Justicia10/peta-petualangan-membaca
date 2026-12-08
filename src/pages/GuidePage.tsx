import { useId } from "react";
import { useSearchParams } from "react-router";
import {
  ArrowLeft,
  BookOpenText,
  CheckCircle2,
  Heart,
  Map,
  Mic,
  MousePointerClick,
  Music,
  PencilLine,
  Rocket,
  Users,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "../app/routes";
import { GuideBubble } from "../components/guide/GuideBubble";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";
import { ownerInitials, siteConfig } from "../config/siteConfig";
import { ABOUT_MATERIAL, INFO_TABS, LEARNING_GOALS, type InfoIcon } from "../data/journey";
import { useSession } from "../hooks/useSession";
import { cn } from "../utils/cn";

const ICONS: Record<InfoIcon, { Icon: LucideIcon; bg: string }> = {
  speaker: { Icon: Volume2, bg: "bg-ocean-dark" },
  card: { Icon: MousePointerClick, bg: "bg-orange-dark" },
  map: { Icon: Map, bg: "bg-leaf-dark" },
  mission: { Icon: Rocket, bg: "bg-berry-dark" },
  turn: { Icon: Users, bg: "bg-grape-dark" },
  mic: { Icon: Mic, bg: "bg-berry-dark" },
  music: { Icon: Music, bg: "bg-ocean-dark" },
  check: { Icon: CheckCircle2, bg: "bg-leaf-dark" },
  heart: { Icon: Heart, bg: "bg-berry-dark" },
  pencil: { Icon: PencilLine, bg: "bg-orange-dark" },
};

const owner = siteConfig.owner;
const hasProfile = Boolean(owner.displayName);

const TABS: Array<{ id: string; label: string }> = [
  ...INFO_TABS.map((tab) => ({ id: tab.id as string, label: tab.label as string })),
  { id: "tujuan", label: "Tujuan Belajar" },
  ...(hasProfile ? [{ id: "profil", label: "Profil" }] : []),
];

/** Petunjuk & Informasi (CR-02; menggantikan L-03 dan halaman "Tentang Pengembang"). */
export function GuidePage() {
  const [params, setParams] = useSearchParams();
  const { state } = useSession();
  const hasSession = Boolean(state.activeSession);
  const requested = params.get("tab");
  const tab = TABS.some((t) => t.id === requested) ? (requested as string) : TABS[0].id;
  const baseId = useId();
  const infoTab = INFO_TABS.find((t) => t.id === tab);

  return (
    <AdventureLayout scene="info">
      <div className="grid min-h-0 flex-1 grid-cols-1 min-[820px]:grid-cols-[270px_minmax(0,1fr)] gap-4">
        <aside className="flex min-h-0 flex-col gap-3">
          <h1 className="title-candy text-center text-[30px] font-black leading-tight">Petunjuk & Informasi</h1>
          <GuideBubble line="panduan" autoPlay layout="stack" />
          <ButtonLink
            to={hasSession ? ROUTES.map : ROUTES.cover}
            size="lg"
            className="mt-auto"
            icon={hasSession ? <BookOpenText size={22} aria-hidden="true" /> : <ArrowLeft size={22} aria-hidden="true" />}
          >
            {hasSession ? "Kembali ke Peta" : "Kembali ke Beranda"}
          </ButtonLink>
        </aside>

        <div className="flex min-h-0 flex-col gap-3">
          <div role="tablist" aria-label="Petunjuk dan informasi" className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`${baseId}-tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`${baseId}-panel`}
                onClick={() => setParams({ tab: t.id }, { replace: true })}
                className={cn(
                  "min-h-12 flex-1 rounded-[20px] border-4 px-3 text-[17px] font-black transition-transform",
                  tab === t.id
                    ? "border-surface bg-grape-dark text-white shadow-[0_5px_0_#45289c]"
                    : "border-grape/30 bg-surface text-grape-dark hover:-translate-y-0.5",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <section
            key={tab}
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${tab}`}
            className="min-h-0 flex-1 overflow-y-auto rounded-[28px] bg-surface p-4 shadow-popup animate-tab-in"
          >
            {infoTab && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {infoTab.items.map((item) => {
                  const { Icon, bg } = ICONS[item.icon];
                  return (
                    <li key={item.title} className="flex items-start gap-4 rounded-card bg-cream p-4">
                      <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-[18px] text-white", bg)}>
                        <Icon size={30} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[19px] font-extrabold">{item.title}</span>
                        <span className="text-[17px]">{item.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            {tab === "tujuan" && (
              <div className="flex flex-col gap-2 text-[14.5px] leading-[1.38]">
                <section className="rounded-card bg-skylight px-4 py-2.5">
                  <h2 className="text-[17px] font-extrabold text-ocean-dark">Capaian Pembelajaran (Membaca & Memirsa)</h2>
                  <p>{LEARNING_GOALS.cp}</p>
                </section>
                <section className="rounded-card bg-mist px-4 py-2.5">
                  <h2 className="text-[17px] font-extrabold text-leaf-dark">Tujuan Pembelajaran</h2>
                  <p>{LEARNING_GOALS.tp}</p>
                </section>
                <section className="rounded-card bg-lilac px-4 py-2.5">
                  <h2 className="mb-1 text-[17px] font-extrabold text-grape-dark">Indikator Tujuan Pembelajaran</h2>
                  <ol className="flex list-[lower-alpha] flex-col gap-1.5 pl-6">
                    {LEARNING_GOALS.itp.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </section>
              </div>
            )}

            {tab === "profil" && owner.displayName && (
              <div className="grid grid-cols-1 min-[820px]:grid-cols-[220px_minmax(0,1fr)] items-start gap-5">
                <div className="flex flex-col items-center gap-3 rounded-card bg-peach p-5 text-center">
                  {owner.avatar ? (
                    <img
                      src={owner.avatar}
                      alt={`Foto ${owner.displayName}`}
                      className="size-32 rounded-full border-4 border-surface object-cover shadow-card"
                    />
                  ) : (
                    <span
                      className="flex size-32 items-center justify-center rounded-full border-4 border-surface bg-berry text-[44px] font-black text-white shadow-card"
                      aria-hidden="true"
                    >
                      {ownerInitials(owner.displayName)}
                    </span>
                  )}
                  <h2 className="text-[22px] font-black leading-tight">{owner.displayName}</h2>
                  {owner.nim && <p className="text-[16px] font-bold">NIM {owner.nim}</p>}
                  {owner.role && <p className="text-[16px] font-bold text-berry-dark">{owner.role}</p>}
                  {owner.institution && <p className="text-[15px] text-muted">{owner.institution}</p>}
                </div>
                <div className="flex flex-col gap-3">
                  {owner.bio && (
                    <section className="rounded-card bg-cream px-4 py-3">
                      <h3 className="text-[18px] font-extrabold text-orange-dark">Tentang Pengembang</h3>
                      <p className="text-[17px]">{owner.bio}</p>
                    </section>
                  )}
                  <section className="rounded-card bg-skylight px-4 py-3">
                    <h3 className="text-[18px] font-extrabold text-ocean-dark">Tentang Bahan Ajar</h3>
                    <p className="text-[16px]">
                      <strong>{siteConfig.siteTitle}</strong> dikembangkan oleh {owner.displayName}.
                    </p>
                    <ul className="mt-1 flex list-disc flex-col gap-1 pl-6 text-[16px]">
                      {ABOUT_MATERIAL.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </AdventureLayout>
  );
}
