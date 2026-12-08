import type { ReactNode } from "react";
import { Mascot } from "../illustrations/Mascot";

interface MessageScreenProps {
  title: string;
  message: string;
  /** Tombol aksi utama (dan opsional sekunder). */
  actions: ReactNode;
  /** Konten tambahan, mis. daftar langkah yang belum selesai. */
  children?: ReactNode;
  mood?: "wave" | "cheer";
}

/**
 * Layar pesan satu tujuan (sertifikat terkunci, halaman tidak ditemukan): maskot + judul +
 * pesan singkat + tombol yang jelas, di tengah layar agar anak tidak bingung harus apa.
 */
export function MessageScreen({ title, message, actions, children, mood = "wave" }: MessageScreenProps) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <section className="flex w-full max-w-2xl items-center gap-6 rounded-[28px] bg-surface p-8 shadow-popup animate-bounce-in">
        <Mascot size={140} mood={mood} className="mascot-float hidden shrink-0 sm:block" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
          <h1 className="text-h2 font-black leading-tight">{title}</h1>
          <p className="text-body">{message}</p>
          {children}
          <div className="mt-1 flex flex-wrap gap-3">{actions}</div>
        </div>
      </section>
    </div>
  );
}
