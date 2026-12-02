import { ArrowLeft, BookOpen, Gamepad2, Goal, Target, Type } from "lucide-react";
import { ROUTES } from "../app/routes";
import { Stage } from "../components/layout/Stage";
import { ButtonLink } from "../components/ui/Button";
import { DEVELOPER } from "../data/developer";

const highlightStyle = {
  book: { Icon: BookOpen, tone: "bg-skylight border-ocean/40", iconBg: "bg-ocean-dark" },
  target: { Icon: Target, tone: "bg-lilac border-grape/40", iconBg: "bg-grape-dark" },
  letters: { Icon: Type, tone: "bg-peach border-berry/40", iconBg: "bg-berry-dark" },
} as const;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Halaman "Tentang Pengembang". */
export function DeveloperPage() {
  return (
    <Stage>
      <main className="relative flex h-full flex-col gap-3 px-10 py-5">
        <ButtonLink to={ROUTES.cover} variant="ocean" className="absolute left-8 top-5" icon={<ArrowLeft size={20} aria-hidden="true" />}>
          Kembali ke Beranda
        </ButtonLink>

        <header className="flex flex-col items-center gap-1 text-center">
          <Gamepad2 size={32} aria-hidden="true" className="text-grape-dark" />
          <h1 className="title-candy text-[40px] font-black leading-tight">★ Tentang Pengembang ★</h1>
          <p className="rounded-full bg-surface px-5 py-1.5 text-[17px] font-extrabold shadow-card">
            Kenali lebih dekat kreator di balik Peta Petualangan Membaca!
          </p>
        </header>

        <section className="grid min-h-0 flex-1 grid-cols-[250px_minmax(0,1fr)] items-center gap-8 rounded-[32px] border-4 border-surface/80 bg-surface/80 px-8 py-4 shadow-popup backdrop-blur">
          <div className="mx-auto flex size-56 items-center justify-center rounded-full bg-linear-to-br from-ocean to-grape p-2 shadow-popup">
            {DEVELOPER.photo ? (
              <img src={DEVELOPER.photo} alt={`Foto ${DEVELOPER.name}`} className="size-full rounded-full border-8 border-surface object-cover" />
            ) : (
              <div
                role="img"
                aria-label={`Avatar ${DEVELOPER.name}`}
                className="flex size-full items-center justify-center rounded-full border-8 border-surface bg-linear-to-br from-sun to-orange text-[76px] font-black text-white [text-shadow:0_4px_0_#d9480f]"
              >
                {initials(DEVELOPER.name)}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <p className="w-fit -rotate-2 rounded-card bg-sun px-4 py-1 text-[18px] font-extrabold shadow-[0_4px_0_#d9a400]">
              👋 Halo!
            </p>
            <h2 className="text-[34px] font-black leading-tight text-night">{DEVELOPER.name}</h2>
            <p className="w-fit rounded-full bg-night px-4 py-1.5 text-[16px] font-extrabold text-white">{DEVELOPER.role}</p>
            <p className="rounded-card bg-surface px-4 py-2.5 text-[16px] font-semibold leading-snug shadow-card">
              {DEVELOPER.description}
            </p>
            <ul className="grid grid-cols-3 gap-3">
              {DEVELOPER.highlights.map((item) => {
                const style = highlightStyle[item.icon as keyof typeof highlightStyle];
                return (
                  <li key={item.label} className={`flex items-center gap-3 rounded-card border-[3px] px-3 py-2 ${style.tone}`}>
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-[14px] text-white ${style.iconBg}`}>
                      <style.Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="text-[15px] font-extrabold leading-tight">{item.label}</span>
                  </li>
                );
              })}
            </ul>
            <div className="relative mt-3 rounded-card bg-night px-5 pb-3 pt-6 text-white shadow-card">
              <span className="absolute -top-4 left-6 rounded-full bg-sun px-4 py-1 text-[17px] font-extrabold text-text">
                Tujuan Pengembangan:
              </span>
              <p className="flex items-start gap-3 text-[16px] font-bold leading-snug">
                <Goal size={28} aria-hidden="true" className="mt-0.5 shrink-0 text-sun" />
                {DEVELOPER.purpose}
              </p>
            </div>
          </div>
        </section>
      </main>
    </Stage>
  );
}
