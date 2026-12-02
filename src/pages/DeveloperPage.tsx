import { ArrowLeft, BookOpen, Gamepad2, Goal, Target, Type } from "lucide-react";
import { ROUTES } from "../app/routes";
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
    <div className="adventure-bg min-h-screen">
      <main className="mx-auto flex max-w-[var(--content-width)] flex-col gap-5 px-6 py-6 lg:px-10">
        <div className="flex items-start justify-between gap-4">
          <ButtonLink to={ROUTES.cover} variant="ocean" icon={<ArrowLeft size={20} aria-hidden="true" />}>
            Kembali ke Beranda
          </ButtonLink>
        </div>

        <header className="flex flex-col items-center gap-2 text-center">
          <Gamepad2 size={40} aria-hidden="true" className="text-grape-dark" />
          <h1 className="title-candy text-[52px] font-black leading-tight">★ Tentang Pengembang ★</h1>
          <p className="rounded-full bg-surface px-6 py-2 text-[19px] font-extrabold shadow-card">
            Kenali lebih dekat kreator di balik Peta Petualangan Membaca!
          </p>
        </header>

        <section className="grid items-center gap-8 rounded-[32px] border-4 border-surface/80 bg-surface/80 p-8 shadow-popup backdrop-blur md:grid-cols-[280px_minmax(0,1fr)]">
          <div className="mx-auto flex size-64 items-center justify-center rounded-full bg-linear-to-br from-ocean to-grape p-2 shadow-popup">
            {DEVELOPER.photo ? (
              <img src={DEVELOPER.photo} alt={`Foto ${DEVELOPER.name}`} className="size-full rounded-full border-8 border-surface object-cover" />
            ) : (
              <div
                role="img"
                aria-label={`Avatar ${DEVELOPER.name}`}
                className="flex size-full items-center justify-center rounded-full border-8 border-surface bg-linear-to-br from-sun to-orange text-[84px] font-black text-white [text-shadow:0_4px_0_#d9480f]"
              >
                {initials(DEVELOPER.name)}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <p className="w-fit -rotate-2 rounded-card bg-sun px-4 py-1.5 text-[20px] font-extrabold shadow-[0_4px_0_#d9a400]">
              👋 Halo!
            </p>
            <h2 className="text-[44px] font-black leading-tight text-night">{DEVELOPER.name}</h2>
            <p className="w-fit rounded-full bg-night px-5 py-2 text-[18px] font-extrabold text-white">{DEVELOPER.role}</p>
            <p className="rounded-card bg-surface p-5 text-[19px] font-semibold leading-relaxed shadow-card">
              {DEVELOPER.description}
            </p>
            <ul className="grid gap-3 sm:grid-cols-3">
              {DEVELOPER.highlights.map((item) => {
                const style = highlightStyle[item.icon as keyof typeof highlightStyle];
                return (
                  <li key={item.label} className={`flex items-center gap-3 rounded-card border-[3px] px-3 py-3 ${style.tone}`}>
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-[14px] text-white ${style.iconBg}`}>
                      <style.Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="text-[16px] font-extrabold leading-tight">{item.label}</span>
                  </li>
                );
              })}
            </ul>
            <div className="relative mt-3 rounded-card bg-night p-5 pt-7 text-white shadow-card">
              <span className="absolute -top-4 left-6 rounded-full bg-sun px-4 py-1 text-[17px] font-extrabold text-text">
                Tujuan Pengembangan:
              </span>
              <p className="flex items-start gap-3 text-[18px] font-bold leading-relaxed">
                <Goal size={28} aria-hidden="true" className="mt-0.5 shrink-0 text-sun" />
                {DEVELOPER.purpose}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
