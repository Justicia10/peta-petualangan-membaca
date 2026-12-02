import { useState } from "react";
import { BookOpenText, Map, MousePointerClick, Rocket, Users, Volume2 } from "lucide-react";
import { ROUTES } from "../app/routes";
import { GuideBubble } from "../components/guide/GuideBubble";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { ButtonLink } from "../components/ui/Button";
import { GUIDE_TABS, HOW_TO_PLAY, LEARNING_GOALS } from "../data/journey";
import { cn } from "../utils/cn";

const icons = {
  speaker: { Icon: Volume2, bg: "bg-ocean-dark" },
  card: { Icon: MousePointerClick, bg: "bg-orange-dark" },
  map: { Icon: Map, bg: "bg-leaf-dark" },
  mission: { Icon: Rocket, bg: "bg-berry-dark" },
  turn: { Icon: Users, bg: "bg-grape-dark" },
} as const;

type Tab = "howTo" | "goals";

/** L-03: Panduan Penggunaan, CP/TP, & ITP. */
export function GuidePage() {
  const [tab, setTab] = useState<Tab>("howTo");
  return (
    <AdventureLayout>
      <div className="grid min-h-0 flex-1 grid-cols-[270px_minmax(0,1fr)] gap-4">
        <aside className="flex flex-col gap-3">
          <GuideBubble line="panduan" autoPlay layout="stack" />
          <ButtonLink to={ROUTES.map} size="lg" className="mt-auto" icon={<BookOpenText size={22} aria-hidden="true" />}>
            Kembali ke Peta
          </ButtonLink>
        </aside>
        <div className="flex min-h-0 flex-col gap-3">
        <div role="tablist" aria-label="Panduan" className="grid grid-cols-2 gap-3">
          {(Object.keys(GUIDE_TABS) as Tab[]).map((key) => (
            <button
              key={key}
              role="tab"
              id={`tab-${key}`}
              aria-selected={tab === key}
              aria-controls={`panel-${key}`}
              onClick={() => setTab(key)}
              className={cn(
                "min-h-12 rounded-[20px] border-4 px-4 text-[18px] font-black transition-transform",
                tab === key
                  ? "border-surface bg-grape-dark text-white shadow-[0_5px_0_#45289c]"
                  : "border-grape/30 bg-surface text-grape-dark hover:-translate-y-0.5",
              )}
            >
              {GUIDE_TABS[key]}
            </button>
          ))}
        </div>

        <section
          key={tab}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          className="min-h-0 flex-1 overflow-y-auto rounded-[28px] bg-surface p-4 shadow-popup animate-tab-in"
        >
          {tab === "howTo" ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {HOW_TO_PLAY.map((item) => {
                const { Icon, bg } = icons[item.icon as keyof typeof icons];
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
          ) : (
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
        </section>

        </div>
      </div>
    </AdventureLayout>
  );
}
