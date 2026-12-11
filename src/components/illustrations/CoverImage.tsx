import { COVER_IMAGE } from "../../data/assetManifest";
import { CoverScene } from "./CoverScene";

/**
 * Latar halaman depan: gambar "Visualisasi Peta Konsep" dari klien. Lapisan terang tipis di
 * atasnya menjaga judul dan kartu tetap mudah dibaca. Jika gambar tidak ada, kembali ke
 * ilustrasi SVG bawaan.
 */
export function CoverImage() {
  if (!COVER_IMAGE) return <CoverScene className="h-full w-full" />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-sky">
      <img src={COVER_IMAGE} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,254,250,0.55)_0%,rgba(255,254,250,0.25)_55%,rgba(255,254,250,0)_100%)]" />
    </div>
  );
}
