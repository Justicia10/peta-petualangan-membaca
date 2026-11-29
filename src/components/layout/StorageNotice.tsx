import { AlertTriangle, X } from "lucide-react";
import { useSession } from "../../hooks/useSession";

const loadMessages: Partial<Record<string, string>> = {
  corrupted: "Data sesi sebelumnya rusak sehingga tidak bisa dibuka. Silakan mulai kelompok baru.",
  "unsupported-version": "Data sesi lama berasal dari versi aplikasi lain. Silakan mulai kelompok baru.",
  unavailable:
    "Penyimpanan browser tidak dapat dipakai. Aplikasi tetap bisa digunakan, tetapi progres akan hilang jika halaman dimuat ulang.",
};

/** Pesan ramah untuk guru ketika penyimpanan lokal gagal atau data rusak. */
export function StorageNotice() {
  const { loadStatus, saveFailed, dismissLoadNotice } = useSession();
  const message =
    loadMessages[loadStatus] ??
    (saveFailed
      ? "Progres belum dapat disimpan di perangkat ini. Jangan muat ulang halaman agar progres tidak hilang."
      : null);
  if (!message) return null;
  return (
    <div role="alert" className="border-b border-warning/40 bg-honey/40">
      <div className="mx-auto flex max-w-[var(--content-width)] items-center gap-3 px-6 py-2 text-[16px] lg:px-10">
        <AlertTriangle size={20} aria-hidden="true" className="shrink-0 text-warning" />
        <p className="flex-1 font-semibold">
          <span className="sr-only">Catatan untuk guru: </span>
          {message}
        </p>
        {loadMessages[loadStatus] && (
          <button
            type="button"
            onClick={dismissLoadNotice}
            className="inline-flex min-h-10 items-center gap-1 rounded-button px-2 font-bold hover:bg-honey/60"
          >
            <X size={18} aria-hidden="true" />
            Tutup pesan
          </button>
        )}
      </div>
    </div>
  );
}
