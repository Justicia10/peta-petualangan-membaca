import { Award, Star } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { CERTIFICATE } from "../../data/journey";
import { cn } from "../../utils/cn";

interface CertificateCardProps {
  name: string;
  score: number | null;
  date: string;
  /** "screen" mengikuti ruang di layar; "print" berukuran tetap A4 lanskap. */
  variant?: "screen" | "print";
  className?: string;
}

/** Isi sertifikat "Petualang Membaca Hebat" (dipakai di layar dan saat dicetak). */
export function CertificateCard({ name, score, date, variant = "screen", className }: CertificateCardProps) {
  const print = variant === "print";
  return (
    <section
      aria-label={print ? undefined : "Sertifikat Penghargaan"}
      className={cn("relative rounded-[28px] bg-linear-to-br from-sun via-orange to-berry p-3", !print && "shadow-popup", className)}
    >
      <div
        className={cn(
          "relative flex h-full flex-col items-center justify-center rounded-[20px] border-4 border-dashed border-sun bg-surface text-center",
          print ? "gap-3 px-16 py-10" : "gap-1.5 px-8 py-4",
        )}
      >
        <Star size={print ? 44 : 30} aria-hidden="true" className="absolute left-5 top-5 fill-sun text-sun-dark" />
        <Star size={print ? 44 : 30} aria-hidden="true" className="absolute right-5 top-5 fill-sun text-sun-dark" />
        <Star size={print ? 44 : 30} aria-hidden="true" className={cn("absolute bottom-5 left-5 fill-sun text-sun-dark", !print && "hidden")} />
        <Star size={print ? 44 : 30} aria-hidden="true" className={cn("absolute bottom-5 right-5 fill-sun text-sun-dark", !print && "hidden")} />
        <p className={cn("font-extrabold uppercase tracking-[0.25em] text-grape-dark", print ? "text-[22px]" : "text-[16px]")}>
          {CERTIFICATE.title}
        </p>
        <h1 className={cn("title-candy font-black leading-tight", print ? "text-[64px]" : "text-[50px]")}>{CERTIFICATE.award}</h1>
        <p className={cn("font-semibold text-muted", print ? "text-[22px]" : "text-[17px]")}>{CERTIFICATE.givenTo}</p>
        <p className={cn("border-b-4 border-sun px-6 font-black leading-tight text-night", print ? "text-[56px]" : "text-[44px]")}>
          {name}
        </p>
        <p className={cn("font-semibold", print ? "max-w-[820px] text-[24px]" : "max-w-[640px] text-[19px]")}>{CERTIFICATE.body}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-6">
          <span
            className={cn(
              "flex flex-col items-center justify-center rounded-full border-4 border-sun-dark bg-sun text-text",
              print ? "size-28" : "size-20 shadow-card",
            )}
          >
            <Award size={print ? 40 : 30} aria-hidden="true" />
            <span className={cn("font-black", print ? "text-[14px]" : "text-[11px]")}>LENCANA EMAS</span>
          </span>
          <div className={cn("text-left", print ? "text-[19px]" : "text-[15px]")}>
            <p>
              <strong>Skor akhir:</strong> {score}
            </p>
            <p>
              <strong>Tanggal:</strong> {date}
            </p>
            {siteConfig.owner.displayName && (
              <p>
                <strong>Pengembang:</strong> {siteConfig.owner.displayName}
              </p>
            )}
          </div>
          <p
            className={cn(
              "rotate-[-4deg] rounded-[16px] bg-leaf-dark px-4 py-2 font-black text-white",
              print ? "text-[26px]" : "text-[20px]",
            )}
          >
            {CERTIFICATE.praise}
          </p>
        </div>
      </div>
    </section>
  );
}
